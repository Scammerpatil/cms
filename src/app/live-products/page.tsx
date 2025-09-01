"use client";
import Navbar from "@/components/Navbar";
import { Product } from "@/types/Product";
import axios, { AxiosResponse } from "axios";
import { useEffect, useState } from "react";

const SkeletonLoader = () => (
  <div className="animate-pulse space-y-4">
    <div className="h-6 skeleton rounded w-3/4"></div>
    <div className="h-8 skeleton rounded w-full"></div>
    <div className="h-4 skeleton rounded w-5/6"></div>
  </div>
);

export default function ViewLiveProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchLiveProducts = async () => {
    try {
      const response: AxiosResponse<Product[]> = await axios.get(
        "/api/products/get-live-products"
      );
      setProducts(response.data);
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching live products:", error);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveProducts();
  }, []);

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />
      <h1 className="font-bold text-3xl text-center uppercase w-full bg-base-300/60 py-6">
        ⭐ View Live Product ⭐
      </h1>

      <div className="px-4 md:px-20 lg:px-40 py-8 space-y-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading
          ? Array(6)
              .fill(null)
              .map((_, index) => (
                <div
                  key={index}
                  className="border-b border-base-content bg-base-300 p-6 rounded-lg shadow-lg"
                >
                  <SkeletonLoader />
                </div>
              ))
          : products.map((product) => (
              <div
                key={product.product_id}
                className="border-b border-base-content bg-base-300 p-6 rounded-lg shadow-lg transition-all hover:shadow-xl hover:scale-105 transform duration-300"
              >
                <h3 className="font-bold text-lg text-primary">
                  {product.product_id}
                </h3>
                <h2 className="font-bold text-xl text-base-content mt-2">
                  {product.product_name}
                </h2>
                <p className="text-sm text-base-content/60 mt-2">
                  {product.product_desc}
                </p>
              </div>
            ))}
      </div>
    </div>
  );
}
