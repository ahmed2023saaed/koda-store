import Hero from "../components/Hero";
import CategorySection from "../components/CategorySection";
import FeaturedProducts from "../components/FeaturedProducts";
import HowItWorks from "../components/HowItWorks";
import Newsletter from "../components/Newsletter";
import useHomeProducts from "../hooks/useHomeProducts";

export default function HomePage() {
  const { data: products = [], isLoading, isError } = useHomeProducts();

  return (
    <div className="animate-fade-in">
      <Hero />
      <CategorySection products={products} isLoading={isLoading} />
      <FeaturedProducts products={products} isLoading={isLoading} isError={isError} />
      <HowItWorks />
      <Newsletter />
    </div>
  );
}