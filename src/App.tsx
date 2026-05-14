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

  const visibleCats = cats.filter((cat) =>
    items.some((item) => item.category_id === cat.id)
  );

  return (
    <>
      <div className="app-background" aria-hidden="true"></div>
  
      <main className="menu-page">
      <header className="menu-hero">
        <p className="menu-eyebrow">Cocktail bar</p>
        <h1 className="menu-title">Havana</h1>
        <p className="menu-subtitle">Online cenovnik</p>
      </header>

      <nav className="category-nav" aria-label="Navigacija kategorija">
        {visibleCats.map((cat) => (
          <a className="category-nav-link" href={`#${cat.slug}`} key={cat.id}>
          {cat.name_sr}
          </a>
        ))}
      </nav>
  
      {error && <p style={{ color: "red" }}>{error}</p>}
  
      {cats.map((cat) => {
        const categoryItems = items.filter(
          (item) => item.category_id === cat.id
        );
  
        if (categoryItems.length === 0) {
          return null;
        }
  
      return (
        <section className="category-section" id={cat.slug} key={cat.id}>
         <h2 className="category-title">{cat.name_sr}</h2>
  
         <div className="items-grid">
          {categoryItems.map((item) => (
          <div className="item-card" key={item.id}>
          {item.image_url && (
          <img
            className="item-icon"
            src={item.image_url}
            alt=""
            aria-hidden="true"
        />
        )}
        
          <div className="item-content">
            <div className="item-header">
              <h3>{item.name}</h3>
        
              <span className="item-price">
                <span className="item-price-main">{item.price} RSD</span>
                {item.unit && <span className="item-unit">{item.unit}</span>}
              </span>
            </div>
        
            {item.description && (
              <p className="item-description">{item.description}</p>
            )}
          </div>
        </div>
        ))}
         </div>
        </section>
        );
      })}
    </main>
    </>
  );
}



