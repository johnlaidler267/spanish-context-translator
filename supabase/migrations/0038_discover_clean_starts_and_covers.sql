-- =============================================================================
-- Migration: 0038_discover_clean_starts_and_covers
-- Description: Discover books open at the real first line of the book, their
--   previews show that line, and the published books get illustrated covers
--   that match the LexaLens Originals.
--
-- Why: several Project Gutenberg imports kept the Gutenberg licence header
-- ("The Project Gutenberg eBook of ...") at the top of body_text, so the reader
-- and the Discover preview opened on English legal boilerplate, followed by
-- title pages, a translator's essay or a contents list. Others had a clean
-- body_text but a preview cut from the raw file, so the card still showed the
-- licence. The Gutenberg licence footer (~18k chars) also sat at the end of
-- six books. Covers were a mix of Amazon images and embedded EPUB scans; they
-- now point at small SVGs shipped in public/covers/, like 0032 did for the
-- Originals.
--
-- Every cut is anchored on a marker found in the text (never a fixed offset)
-- and guarded so re-running this is a no-op once the marker is gone.
-- updated_at moves on changed rows (trigger), which invalidates any saved
-- page layout for them, so a reader mid-book re-lays out on next open.
-- =============================================================================

-- 1. Start at the real first text ---------------------------------------------

-- La Divina Comedia: skip the licence, title page and De Sanctis's essay; the
-- import lost Canto I's drop cap ("la mitad" -> "A la mitad").
update public.discover_items
set body_text = replace(
  substr(body_text, strpos(body_text, E'INFIERNO\n\nCANTO PRIMERO')),
  E'CANTO PRIMERO\n\nla mitad del viaje',
  E'CANTO PRIMERO\n\nA la mitad del viaje')
where id = 'f58397af-37a7-47a2-8e5d-9caf5811dae3'
  and body_text like 'The Project Gutenberg%'
  and strpos(body_text, E'INFIERNO\n\nCANTO PRIMERO') > 0;

-- La Odisea: skip the licence, title page and the translator's foreword.
update public.discover_items
set body_text = substr(body_text, strpos(body_text, 'CANTO PRIMERO'))
where id = 'faf7fabe-fcd5-4f4f-836e-83c4385fe10e'
  and body_text like 'The Project Gutenberg%'
  and strpos(body_text, 'CANTO PRIMERO') > 0;

-- Novelas Cortas: skip the licence, the editor's English preface and contents.
update public.discover_items
set body_text = replace(
  substr(body_text, strpos(body_text, 'LA BUENAVENTURA(p1)')),
  'LA BUENAVENTURA(p1)', 'LA BUENAVENTURA')
where id = '25ebbe73-95ad-42a7-af32-5badffcf3d3b'
  and body_text like 'The Project Gutenberg%'
  and strpos(body_text, 'LA BUENAVENTURA(p1)') > 0;

-- 2. Drop back matter that isn't the book --------------------------------------

-- The Gutenberg licence footer.
update public.discover_items
set body_text = rtrim(substr(body_text, 1, strpos(body_text, '*** END OF THE PROJECT GUTENBERG') - 1), E' \n\r\t')
where type = 'book'
  and strpos(body_text, '*** END OF THE PROJECT GUTENBERG') > 0;

-- La Divina Comedia: page-numbered contents list after the notes.
update public.discover_items
set body_text = rtrim(substr(body_text, 1, strpos(body_text, E'\n\nINDICE\n\nPág.') - 1), E' \n\r\t')
where id = 'f58397af-37a7-47a2-8e5d-9caf5811dae3'
  and strpos(body_text, E'\n\nINDICE\n\nPág.') > 0;

-- La Odisea: ~265k chars of name index and transcriber's notes after "FIN".
update public.discover_items
set body_text = substr(body_text, 1, strpos(body_text, E'Méntor.\n\nFIN') + length(E'Méntor.\n\nFIN') - 1)
where id = 'faf7fabe-fcd5-4f4f-836e-83c4385fe10e'
  and strpos(body_text, E'Méntor.\n\nFIN') > 0
  and length(body_text) > strpos(body_text, E'Méntor.\n\nFIN') + length(E'Méntor.\n\nFIN');

-- Arsène Lupin: contents list after "FIN".
update public.discover_items
set body_text = substr(body_text, 1, strpos(body_text, E'FIN\n\nTABLE DES MATIÈRES') + 2)
where id = '2e03bc67-c333-48a8-b8f3-0db5f1fca36b'
  and strpos(body_text, E'FIN\n\nTABLE DES MATIÈRES') > 0;

-- Maniac: the ebook's copyright colophon after the acknowledgements.
update public.discover_items
set body_text = substr(body_text, 1, strpos(body_text, E'\n\nEdición en formato digital') - 1)
where id = '017f5316-5c11-4540-b3c5-0ef6f445ca73'
  and strpos(body_text, E'\n\nEdición en formato digital') > 0;

-- 3. Previews, word counts and reading time follow the text -------------------

update public.discover_items d
set preview = left(d.body_text, 800),
    word_count = w.wc,
    estimated_time = case
      when ceil(w.wc / 200.0) >= 60 then ceil(ceil(w.wc / 200.0) / 60)::int || ' hours'
      else greatest(1, ceil(w.wc / 200.0))::int || ' min'
    end
from (
  select id, coalesce(array_length(regexp_split_to_array(trim(body_text), '\s+'), 1), 0) as wc
  from public.discover_items
  where type = 'book'
) w
where d.id = w.id
  and d.type = 'book'
  and (left(d.body_text, 800) <> d.preview or d.word_count <> w.wc);

-- 4. Illustrated covers ------------------------------------------------------

update public.discover_items d
set cover_image = v.cover
from (values
  ('fddfafad-25c2-45c0-97ad-9ecd45f765ee'::uuid, '/covers/elementary-spanish-reader.svg'),
  ('06023507-ff62-4a1c-9ed0-456ae2d58460'::uuid, '/covers/antes-de-ser-libres.svg'),
  ('2e03bc67-c333-48a8-b8f3-0db5f1fca36b'::uuid, '/covers/arsene-lupin.svg'),
  ('39c04872-1e6f-411e-8f75-55134b7f2e60'::uuid, '/covers/crimen-y-castigo.svg'),
  ('d473a361-1ee8-40f7-b6e6-f99d8ae535de'::uuid, '/covers/el-tiempo-entre-costuras.svg'),
  ('b99aedbe-cfc5-437d-88ff-1cea5fcdb41a'::uuid, '/covers/flor-de-mayo.svg'),
  ('f58397af-37a7-47a2-8e5d-9caf5811dae3'::uuid, '/covers/la-divina-comedia.svg'),
  ('faf7fabe-fcd5-4f4f-836e-83c4385fe10e'::uuid, '/covers/la-odisea.svg'),
  ('017f5316-5c11-4540-b3c5-0ef6f445ca73'::uuid, '/covers/maniac.svg'),
  ('a384fdf5-50ef-4902-8ebe-79f609b07a0f'::uuid, '/covers/noces.svg'),
  ('25ebbe73-95ad-42a7-af32-5badffcf3d3b'::uuid, '/covers/novelas-cortas.svg'),
  ('512bf561-1090-45c9-ba25-249b21003bec'::uuid, '/covers/recuerdos-de-mi-vida.svg')
) as v(id, cover)
where d.id = v.id
  and d.cover_image is distinct from v.cover;

-- 5. Hide Novelas Cortas -----------------------------------------------------
-- Its import lost most narrative paragraphs (mostly dialogue lines survive).
-- Private keeps it out of everyone's Discover except curators until it is
-- re-imported.
update public.discover_items
set is_private = true
where id = '25ebbe73-95ad-42a7-af32-5badffcf3d3b'
  and is_private = false;
