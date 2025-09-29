import { Button } from "@/components/ui/button";
import Link from "next/link";
import SplitText from "@/components/ui/split-text";
import { BackgroundBeamsWithCollision } from "@/components/ui/shadcn-io/background-beams-with-collision";
import CategorySlider from "@/components/categorySlider/page";

export default function Home() {
  return (
    <>


      {/* Hero Section with Background */}


      <div className="flex flex-col items-center justify-center min-h-screen ">
        <div className="text-center space-y-8 max-w-4xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight text-black">
            <SplitText text="Welcome to TregoMart" />
          </h1>

          <p className="mt-6 max-w-3xl text-gray-600 text-base sm:text-lg md:text-xl">
            Discover the latest technology, fashion, and lifestyle products. Quality
            guaranteed with fast shipping and excellent customer service.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
            <Link href="/products">
              <Button className="h-11 px-6 text-base bg-black text-white hover:bg-gray-800">
                Shop Now
              </Button>
            </Link>
            <Link href="/categories">
              <Button variant="outline" className="h-11 px-6 text-base border-black text-black hover:bg-gray-50">
                Browse Categories
              </Button>
            </Link>
          </div>
        </div>
      </div>



      {/* Category Slider Section - Outside Background */}
      <div className="w-full py-16 ">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Shop by Category
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our wide range of product categories and discover amazing deals
            </p>
          </div>
          <CategorySlider />
        </div>
      </div>
    </>
  );
}