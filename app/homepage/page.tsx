import ProductCards from "@/components/ProductCards";
import Navbar from "@/components/Navebar";
import Footer from "@/components/footer";
import HeroSlider from "@/components/HeroSlider";
 
export default function home() {
  return (
    <div className="flex flex-col items-center justify-center w-full">
     
      <Navbar />
      <HeroSlider />
      <ProductCards />
      <Footer />
    </div>
  );
}
