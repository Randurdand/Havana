import { useEffect, useState } from "react";
import { supabase } from "./library/supabaseClient";



type Category = {
  id: string;
  slug: string;
  name_sr: string;
  parent_id: string | null;
  sort_order: number;
};
type Item = {
  id: string;
  category_id: string;
  name: string;
  price: number;
  unit: string | null;
  description: string | null;
  sort_order: number;
  is_available: boolean;
  image_url: string | null;
};


export default function App() {
  const [items, setItems] = useState<Item[]>([]);
  const [cats, setCats] = useState<Category[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase
        .from("categories")
        .select("id, slug, name_sr, parent_id, sort_order")
        .eq("is_active", true)
        .order("sort_order", { ascending: true });

      if (error) setError(error.message);
      else setCats(data ?? []);

      const { data: itemsData, error: itemsError } = await supabase
        .from("items")
        .select("id, category_id, name, price, unit, description, sort_order, is_available, image_url")
        .eq("is_available", true)
        .order("sort_order", { ascending: true });

      if (itemsError) setError(itemsError.message);

      else setItems(itemsData ?? []);

    })();
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h1>Cenovnik test</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <pre>{JSON.stringify({ catsCount: cats.length, itemsCount: items.length }, null, 2)}</pre>
    </div>
  );
}



