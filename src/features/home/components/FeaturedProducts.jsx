import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

import { ROUTES } from "../../../config/routes";
import ProductCard from "../../../components/common/ProductCard";

const FEATURED_COUNT = 8;

export default function FeaturedProducts({ products, isLoading, isError }) {
  const featured = products.slice(0, FEATURED_COUNT);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 md:text-3xl dark:text-slate-200">
            Featured Products
          </h2>
          <p className="mt-1 text-slate-500 dark:text-slate-400">
            Handpicked just for you
          </p>
        </div>

        <Link
          to={ROUTES.PRODUCTS}
          className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700"
        >
          View All <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {isError && (
        <p className="py-16 text-center text-red-500">Failed to load products</p>
      )}

      {isLoading && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-96 animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800"
            />
          ))}
        </div>
      )}

      {!isLoading && featured.length > 0 && (
        <>
        
          <div className="hidden grid-cols-2 gap-6 md:grid lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

          <div className="md:hidden">
            <Swiper
              modules={[Autoplay, Pagination]}
              spaceBetween={16}
              slidesPerView={1.3}
              pagination={{ clickable: true }}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
                stopOnLastSlide: true,
              }}
            >
              {featured.map((product) => (
                <SwiperSlide key={product._id} className="h-auto!">
                  <ProductCard product={product} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </>
      )}
    </section>
  );
}