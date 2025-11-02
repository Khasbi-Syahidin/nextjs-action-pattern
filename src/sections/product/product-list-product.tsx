"use client";

import { useGetProducts } from "@/actions/products";
import { ProductCard } from "./product-card";
import { ProductListError } from "./product-list-error";
import { ProductListNotFound } from "./product-list-not-found";
import { ProductListSkeleton } from "./product-list-skeleton";

export function ProductList() {

  const { products, productsLoading, productsError, productsEmpty } = useGetProducts();

  return (
    <section className="w-full">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">
          Products List
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products?.map((product: ProductItem) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {productsLoading && <ProductListSkeleton />}

        {productsError && <ProductListError />}

        {productsEmpty && <ProductListNotFound />}

      </div>
    </section>
  )
}  