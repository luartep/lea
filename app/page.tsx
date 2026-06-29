import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryNav from "@/components/CategoryNav";
import CategorySection from "@/components/CategorySection";
import Footer from "@/components/Footer";
import { categories } from "@/lib/products";

export default function Home() {
  return (
    <main className="flex-1">
      <Navbar />
      <Hero />
      <CategoryNav />

      {categories.map((category) => (
        <CategorySection key={category.id} category={category} />
      ))}

      <Footer />
    </main>
  );
}
