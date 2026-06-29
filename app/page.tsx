"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryNav from "@/components/CategoryNav";
import CategorySection from "@/components/CategorySection";
import Footer from "@/components/Footer";
import OrderReminder from "@/components/OrderReminder";
import { categories as fallbackCategories } from "@/lib/products";
import { Category } from "@/lib/types";

export default function Home() {
  const [categories, setCategories] = useState<Category[]>(fallbackCategories);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch("/api/products");
        if (!res.ok) return; // se queda con el fallback hardcodeado
        const data = await res.json();
        if (!cancelled && Array.isArray(data.categories) && data.categories.length > 0) {
          setCategories(data.categories);
        }
      } catch {
        // sin conexión a la API o a la base de datos: el sitio sigue
        // funcionando con el catálogo hardcodeado, nunca se queda en blanco
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="flex-1">
      <Navbar />
      <Hero />
      <CategoryNav categories={categories} />

      {categories.map((category) => (
        <CategorySection key={category.id} category={category} />
      ))}

      <Footer />
      <OrderReminder />
    </main>
  );
}
