ALTER TABLE public.profiles
  DROP CONSTRAINT IF EXISTS profiles_preferred_language_check;

ALTER TABLE public.profiles
  ADD CONSTRAINT profiles_preferred_language_check
  CHECK (
    preferred_language = ANY (
      ARRAY[
        'en','bn','ar','zh','hi','es','fr','pt','ru','ur',
        'id','de','ja','ko','tr','vi','fa','sw','th','it'
      ]::text[]
    )
  ) NOT VALID;

ALTER TABLE public.profiles
  VALIDATE CONSTRAINT profiles_preferred_language_check;
