-- =====================================================================
-- Breedwise 02: Row Level Security and permissions
-- =====================================================================

alter table public.profiles enable row level security;
alter table public.breeds enable row level security;
alter table public.breed_images enable row level security;
alter table public.contact_messages enable row level security;

-- Start from zero permissions, then grant only what is needed
revoke all on public.profiles from anon, authenticated;
revoke all on public.breeds from anon, authenticated;
revoke all on public.breed_images from anon, authenticated;
revoke all on public.contact_messages from anon, authenticated;

grant select on public.profiles to authenticated;
grant select on public.breeds to anon, authenticated;
grant insert, update, delete on public.breeds to authenticated;
grant select on public.breed_images to anon, authenticated;
grant insert, update, delete on public.breed_images to authenticated;
grant insert on public.contact_messages to anon, authenticated;
grant select, update, delete on public.contact_messages to authenticated;

-- ---------------------------------------------------------------------
-- profiles: users can read only their own row. Nobody can change roles
-- from the website. (No insert/update/delete policies exist on purpose.)
-- ---------------------------------------------------------------------
create policy "Users can read their own profile"
  on public.profiles for select
  to authenticated
  using (id = (select auth.uid()));

create policy "Admins can read all profiles"
  on public.profiles for select
  to authenticated
  using ((select public.is_admin()));

-- ---------------------------------------------------------------------
-- breeds
-- ---------------------------------------------------------------------
create policy "Public can view published breeds"
  on public.breeds for select
  to anon, authenticated
  using (is_published = true);

create policy "Admins can view all breeds"
  on public.breeds for select
  to authenticated
  using ((select public.is_admin()));

create policy "Admins can insert breeds"
  on public.breeds for insert
  to authenticated
  with check ((select public.is_admin()));

create policy "Admins can update breeds"
  on public.breeds for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

create policy "Admins can delete breeds"
  on public.breeds for delete
  to authenticated
  using ((select public.is_admin()));

-- ---------------------------------------------------------------------
-- breed_images
-- ---------------------------------------------------------------------
create policy "Public can view images of published breeds"
  on public.breed_images for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.breeds b
      where b.id = breed_images.breed_id
        and b.is_published = true
    )
  );

create policy "Admins can view all breed images"
  on public.breed_images for select
  to authenticated
  using ((select public.is_admin()));

create policy "Admins can insert breed images"
  on public.breed_images for insert
  to authenticated
  with check ((select public.is_admin()));

create policy "Admins can update breed images"
  on public.breed_images for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

create policy "Admins can delete breed images"
  on public.breed_images for delete
  to authenticated
  using ((select public.is_admin()));

-- ---------------------------------------------------------------------
-- contact_messages: anyone can SEND one; only admins can read or manage
-- ---------------------------------------------------------------------
create policy "Anyone can send a contact message"
  on public.contact_messages for insert
  to anon, authenticated
  with check (is_read = false);

create policy "Admins can read contact messages"
  on public.contact_messages for select
  to authenticated
  using ((select public.is_admin()));

create policy "Admins can update contact messages"
  on public.contact_messages for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

create policy "Admins can delete contact messages"
  on public.contact_messages for delete
  to authenticated
  using ((select public.is_admin()));