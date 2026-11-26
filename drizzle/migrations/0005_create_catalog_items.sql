CREATE TABLE public.catalog_items (
  id text PRIMARY KEY,
  icon text NOT NULL DEFAULT 'Sparkles',
  name text NOT NULL,
  category text NOT NULL DEFAULT 'web' CHECK (category IN ('web', 'ia', 'consultoria')),
  description text NOT NULL DEFAULT '',
  deliverables text[] NOT NULL DEFAULT '{}',
  regular_price integer NOT NULL DEFAULT 0 CHECK (regular_price >= 0),
  promo_price integer NOT NULL DEFAULT 0 CHECK (promo_price >= 0),
  from_price boolean NOT NULL DEFAULT false,
  promo_active boolean NOT NULL DEFAULT false,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.catalog_items TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.catalog_items TO authenticated;
GRANT ALL ON public.catalog_items TO service_role;

ALTER TABLE public.catalog_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view catalog items"
ON public.catalog_items FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Admins can insert catalog items"
ON public.catalog_items FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE POLICY "Admins can update catalog items"
ON public.catalog_items FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role))
WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE POLICY "Admins can delete catalog items"
ON public.catalog_items FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE TRIGGER set_catalog_items_updated_at
BEFORE UPDATE ON public.catalog_items
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();