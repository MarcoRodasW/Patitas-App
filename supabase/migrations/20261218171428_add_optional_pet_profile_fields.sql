alter table public.pets
  add column species text check (char_length(btrim(species)) between 1 and 40),
  add column weight_kg numeric(7, 3) check (weight_kg > 0 and weight_kg < 10000),
  add column age_months smallint check (age_months is null or (age_months between 0 and 11 and age = 0));

comment on column public.pets.age_months is 'Age in months for pets under one year. Null when unknown or age is given in years.';
