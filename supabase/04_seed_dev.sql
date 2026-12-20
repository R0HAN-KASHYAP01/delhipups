-- =====================================================================
-- Breedwise 04: DEVELOPMENT SEED DATA (not production content)
-- Remove later with:  delete from public.breeds where is_sample = true;
-- =====================================================================

insert into public.breeds (
  animal_type, name, slug, short_description, full_description, origin, history,
  size, height_min_cm, height_max_cm, weight_min_kg, weight_max_kg,
  lifespan_min_years, lifespan_max_years, temperament,
  energy_level, grooming_needs, exercise_requirements, trainability,
  coat_type, shedding_level, apartment_suitability, family_friendliness,
  health_info, faqs, is_featured, is_published, popularity, is_sample
) values
(
  'dog', 'Labrador Retriever', 'labrador-retriever',
  'Friendly, outgoing and eager to please, the Labrador is one of the most popular family dogs in the world.',
  'Labradors are sturdy, athletic dogs known for their gentle nature and love of people. They thrive on activity, enjoy water, and are quick learners, which is why they are so often seen as guide dogs and family companions.',
  'Newfoundland, Canada',
  'The breed developed from working water dogs in Newfoundland that helped fishermen retrieve nets and fish. British breeders refined the type during the 1800s.',
  'large', 55.0, 62.0, 25.0, 36.0, 10, 12,
  array['friendly', 'outgoing', 'gentle', 'active'],
  'high', 'moderate', 'At least 60 minutes of active exercise every day, including play and swimming if possible.', 'high',
  'short', 'high', 'moderate', 'high',
  'Common concerns include hip and elbow dysplasia, obesity, ear infections and some inherited eye conditions. Regular vet checks and weight control help.',
  '[{"question":"Are Labradors good with children?","answer":"Yes. They are patient and playful, but their size and energy mean young children should be supervised."},{"question":"Do Labradors shed a lot?","answer":"Yes. They have a dense double coat and shed year-round, with heavier shedding in spring and autumn."}]'::jsonb,
  true, true, 120, true
),
(
  'dog', 'French Bulldog', 'french-bulldog',
  'A small, affectionate companion with bat-like ears, a playful personality and modest exercise needs.',
  'French Bulldogs are compact, muscular dogs that adapt well to city life. They bond closely with their families and are known for their comic, clownish behaviour.',
  'France (with English roots)',
  'Small bulldog-type dogs from England were taken to France by lace workers in the 1800s, where they became fashionable companions in Paris.',
  'small', 28.0, 33.0, 8.0, 14.0, 10, 12,
  array['playful', 'adaptable', 'affectionate', 'alert'],
  'low', 'low', 'Short daily walks and indoor play. Avoid intense exercise in hot weather.', 'moderate',
  'short', 'moderate', 'high', 'high',
  'Flat-faced dogs can have breathing difficulties and struggle in heat. Skin-fold infections and spinal problems are also seen. Choose health-tested lines and keep the dog cool.',
  '[{"question":"Are French Bulldogs good for apartments?","answer":"Yes. They are small, fairly quiet and content with short walks."},{"question":"Can they handle hot weather?","answer":"Not well. Their short muzzles make it hard to cool down, so avoid heat and strenuous exercise."}]'::jsonb,
  true, true, 95, true
),
(
  'cat', 'Maine Coon', 'maine-coon',
  'A large, gentle and sociable cat with a shaggy coat, tufted ears and a dog-like personality.',
  'Maine Coons are among the largest domestic cat breeds. They are intelligent, easygoing and enjoy being near their people, often following them from room to room.',
  'Maine, United States',
  'One of the oldest natural breeds in North America, shaped over generations by the cold climate of Maine, which gave it a thick, water-resistant coat.',
  'large', 25.0, 41.0, 4.5, 8.0, 12, 15,
  array['gentle', 'sociable', 'playful', 'intelligent'],
  'moderate', 'high', 'Daily interactive play and climbing opportunities such as sturdy cat trees.', 'high',
  'long', 'moderate', 'moderate', 'high',
  'Watch for hypertrophic cardiomyopathy (a heart condition) and hip dysplasia. Regular vet check-ups and heart screening are recommended.',
  '[{"question":"How often should a Maine Coon be brushed?","answer":"A few times a week, and daily during heavy shedding, to prevent mats."},{"question":"Are Maine Coons good with other pets?","answer":"Usually yes. They are sociable and tend to get along with cats and dog-friendly households."}]'::jsonb,
  true, true, 110, true
),
(
  'cat', 'Siamese', 'siamese',
  'An elegant, vocal and highly social cat with striking blue eyes and pointed coloring.',
  'Siamese cats are slender, athletic and very communicative. They form strong bonds, dislike being alone for long periods, and enjoy puzzle toys and interactive play.',
  'Thailand (formerly Siam)',
  'Known in Siam for centuries, the Siamese arrived in Europe and America in the late 1800s and quickly became a show-ring favorite.',
  'medium', 20.0, 25.0, 3.0, 5.5, 12, 15,
  array['vocal', 'social', 'intelligent', 'affectionate'],
  'high', 'low', 'Plenty of daily play, climbing and mental challenges. They get bored easily.', 'high',
  'short', 'low', 'high', 'high',
  'Can be prone to dental disease, respiratory issues and some inherited eye conditions. Routine vet care and dental hygiene are important.',
  '[{"question":"Are Siamese cats noisy?","answer":"Yes, they are known for their loud, expressive voices and like to chat with their owners."},{"question":"Do Siamese cats need a lot of grooming?","answer":"No. Their short coat needs only a weekly brush."}]'::jsonb,
  false, true, 80, true
)
on conflict (animal_type, slug) do nothing;