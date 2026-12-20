-- =====================================================================
-- Breedwise 03: Storage bucket for breed images
-- =====================================================================

-- Public bucket (anyone can VIEW images by URL), max 5 MB, images only
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'breed-images',
  'breed-images',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Only admins can upload, replace, list, or delete files in this bucket
create policy "Admins can upload breed images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'breed-images' and (select public.is_admin()));

create policy "Admins can view breed image files"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'breed-images' and (select public.is_admin()));

create policy "Admins can update breed images files"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'breed-images' and (select public.is_admin()))
  with check (bucket_id = 'breed-images' and (select public.is_admin()));

create policy "Admins can delete breed image files"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'breed-images' and (select public.is_admin()));