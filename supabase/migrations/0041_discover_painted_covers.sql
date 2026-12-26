-- New covers for four Discover classics: a public-domain painting over a block of
-- colour with a large title, replacing flat illustrations that looked crude next to
-- real book covers. Files ship in public/covers/, so deploy the site before running this.
--
-- Art (all public domain):
--   Platero y yo         Walter Hunt, "Head study of a donkey" (Wikimedia Commons)
--   Cuentos de la selva  Henri Rousseau, "The Equatorial Jungle", 1909 (National Gallery of Art)
--   El Capitán Veneno    Théodore Géricault, "Un carabinier", c. 1814 (Louvre, via Commons)
--   Novelas Cortas       Francisco Goya, "Señora Sabasa García", c. 1806/1811 (National Gallery of Art)
--
-- Matches on the old path, so it is safe to re-run and leaves any hand-changed cover alone.
UPDATE public.discover_items AS d
SET cover_image = v.new_cover
FROM (VALUES
  ('/covers/platero-y-yo.svg', '/covers/platero-y-yo.jpg'),
  ('/covers/cuentos-de-la-selva.svg', '/covers/cuentos-de-la-selva.jpg'),
  ('/covers/el-capitan-veneno.svg', '/covers/el-capitan-veneno.jpg'),
  ('/covers/novelas-cortas.svg', '/covers/novelas-cortas.jpg')
) AS v(old_cover, new_cover)
WHERE d.cover_image = v.old_cover;
