-- =====================================================================
-- Breedwise 01: Schema (tables, constraints, indexes, functions)
-- =====================================================================

-- Keeps updated_at current whenever a row changes
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------
-- profiles: one row per login account. role decides who is an admin.
-- ---------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text,
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Automatically create a profile (always role = 'user') for every new login
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Returns true only if the current logged-in user has role = 'admin'.
-- Used by every security policy below.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = 'admin'
  );
$$;

-- ---------------------------------------------------------------------
-- breeds: one row per dog or cat breed
-- ---------------------------------------------------------------------
create table public.breeds (
  id uuid primary key default gen_random_uuid(),

  animal_type text not null check (animal_type in ('dog', 'cat')),
  name text not null check (char_length(name) between 2 and 100),
  slug text not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),

  short_description text not null
    check (char_length(short_description) between 10 and 300),
  full_description text,
  origin text,
  history text,

  size text not null check (size in ('small', 'medium', 'large')),
  height_min_cm numeric(5,1) check (height_min_cm > 0),
  height_max_cm numeric(5,1) check (height_max_cm > 0),
  weight_min_kg numeric(5,1) check (weight_min_kg > 0),
  weight_max_kg numeric(5,1) check (weight_max_kg > 0),
  lifespan_min_years smallint check (lifespan_min_years > 0),
  lifespan_max_years smallint check (lifespan_max_years > 0),

  temperament text[] not null default '{}',

  energy_level text not null
    check (energy_level in ('low', 'moderate', 'high')),
  grooming_needs text not null
    check (grooming_needs in ('low', 'moderate', 'high')),
  exercise_requirements text,
  trainability text
    check (trainability in ('low', 'moderate', 'high')),
  coat_type text not null
    check (coat_type in ('short', 'medium', 'long', 'curly', 'wire', 'hairless')),
  shedding_level text
    check (shedding_level in ('low', 'moderate', 'high')),
  apartment_suitability text
    check (apartment_suitability in ('low', 'moderate', 'high')),
  family_friendliness text
    check (family_friendliness in ('low', 'moderate', 'high')),

  health_info text,
  faqs jsonb not null default '[]'::jsonb
    check (jsonb_typeof(faqs) = 'array'),

  is_featured boolean not null default false,
  is_published boolean not null default false,
  popularity integer not null default 0 check (popularity >= 0),

  -- true only for development sample rows, so they are easy to remove later
  is_sample boolean not null default false,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint breeds_type_slug_unique unique (animal_type, slug),
  constraint breeds_height_range
    check (height_min_cm is null or height_max_cm is null or height_max_cm >= height_min_cm),
  constraint breeds_weight_range
    check (weight_min_kg is null or weight_max_kg is null or weight_max_kg >= weight_min_kg),
  constraint breeds_lifespan_range
    check (lifespan_min_years is null or lifespan_max_years is null or lifespan_max_years >= lifespan_min_years)
);

create trigger breeds_set_updated_at
  before update on public.breeds
  for each row execute function public.set_updated_at();

create index breeds_type_published_name_idx
  on public.breeds (animal_type, is_published, name);
create index breeds_featured_idx
  on public.breeds (animal_type) where is_featured and is_published;
create index breeds_popularity_idx on public.breeds (popularity desc);
create index breeds_created_at_idx on public.breeds (created_at desc);
create index breeds_temperament_idx on public.breeds using gin (temperament);

-- ---------------------------------------------------------------------
-- breed_images: gallery images for each breed (files live in Storage)
-- ---------------------------------------------------------------------
create table public.breed_images (
  id uuid primary key default gen_random_uuid(),
  breed_id uuid not null references public.breeds (id) on delete cascade,
  storage_path text not null unique,
  image_url text not null,
  alt_text text,
  is_primary boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index breed_images_breed_idx on public.breed_images (breed_id, sort_order);
-- At most one main image per breed
create unique index breed_images_one_primary_idx
  on public.breed_images (breed_id) where is_primary;

-- ---------------------------------------------------------------------
-- contact_messages: submissions from the Contact page
-- ---------------------------------------------------------------------
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 100),
  email text not null
    check (char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  subject text not null check (char_length(btrim(subject)) between 1 and 150),
  message text not null check (char_length(btrim(message)) between 10 and 5000),
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index contact_messages_created_idx
  on public.contact_messages (created_at desc);

-- ---------------------------------------------------------------------
-- Popularity counter: lets public pages add +1 view to a PUBLISHED breed
-- without being allowed to edit breed rows directly.
-- ---------------------------------------------------------------------
create or replace function public.increment_breed_views(p_breed_id uuid)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.breeds
  set popularity = popularity + 1
  where id = p_breed_id
    and is_published = true;
$$;

grant execute on function public.increment_breed_views(uuid) to anon, authenticated;