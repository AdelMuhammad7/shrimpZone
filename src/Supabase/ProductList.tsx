import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";
import Card from "../component/Home/Card";

import type { Product } from "./Product"; // المسار حسب هيكل المشروع


// Enhanced Loader Component
const ProductLoader = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-6">
      {/* Animated Shrimp Loader */}
      <div className="relative">
        <div className="w-16 h-16 sm:w-20 sm:h-20 relative">
          {/* Shrimp emoji with pulse animation */}
          <div className="text-4xl sm:text-5xl animate-bounce">🦐</div>
          
          {/* Loading ring */}
          <div className="absolute inset-0 border-4 border-orange-200 border-t-orange-600 rounded-full animate-spin"></div>
        </div>
      </div>
      
      {/* Loading text with dots animation */}
      <div className="text-center">
        <h3 className="text-lg sm:text-xl font-semibold text-blue-900 mb-2">
          Loading Delicious Products
        </h3>
        <div className="flex items-center justify-center space-x-1">
          <span className="text-gray-600">Please wait</span>
          <div className="flex space-x-1">
            <div className="w-1.5 h-1.5 bg-orange-600 rounded-full animate-pulse delay-0"></div>
            <div className="w-1.5 h-1.5 bg-orange-600 rounded-full animate-pulse delay-75"></div>
            <div className="w-1.5 h-1.5 bg-orange-600 rounded-full animate-pulse delay-150"></div>
          </div>
        </div>
      </div>
      
      {/* Progress bar simulation */}
      <div className="w-48 sm:w-64 bg-gray-200 rounded-full h-2 overflow-hidden">
        <div className="h-full bg-gradient-to-r from-orange-400 to-orange-600 rounded-full animate-pulse"></div>
      </div>
    </div>
  );
};

// Error State Component
const ErrorState = ({ onRetry }: { onRetry: () => void }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4 text-center px-4">
      <div className="text-6xl">😞</div>
      <h3 className="text-xl font-semibold text-gray-800">
        Oops! Something went wrong
      </h3>
      <p className="text-gray-600 max-w-md">
        We couldn't load the products right now. Please try again.
      </p>
      <button
        onClick={onRetry}
        className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-lg transition-colors duration-200 font-medium"
      >
        Try Again
      </button>
    </div>
  );
};

// Empty State Component
const EmptyState = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4 text-center px-4">
      <div className="text-6xl">🍽️</div>
      <h3 className="text-xl font-semibold text-gray-800">
        No Products Available
      </h3>
      <p className="text-gray-600 max-w-md">
        We're currently updating our menu. Please check back soon for delicious shrimp dishes!
      </p>
    </div>
  );
};

function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      
      const { data, error } = await supabase
        .from("products")
        .select("*");

      if (error) {
        throw new Error(error.message);
      }

      setProducts(data as Product[] || []);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unexpected error occurred";
      console.error("خطأ في جلب المنتجات:", errorMessage);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect((): void => {
    fetchProducts();
  }, []);

  // Loading State
  if (loading) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ProductLoader />
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ErrorState onRetry={fetchProducts} />
      </div>
    );
  }

  // Empty State
  if (products.length === 0) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <EmptyState />
      </div>
    );
  }

  // Success State - Products Grid
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 my-6 sm:my-8">
      {/* Section Header */}
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-900 mb-2">
          Our Delicious Menu
        </h2>
        <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
          Discover our fresh selection of premium shrimp dishes, carefully prepared with the finest ingredients
        </p>
        <div className="w-20 h-1 bg-orange-600 mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
        {products.map((product: Product) => (
          <div
            key={product.id}
            className="transform hover:scale-105 transition-transform duration-300 ease-in-out"
          >
            <Card product={product} />
          </div>
        ))}
      </div>

      {/* Products Count */}
      <div className="text-center mt-8 sm:mt-12">
        <p className="text-gray-500 text-sm sm:text-base">
          Showing {products.length} delicious {products.length === 1 ? 'dish' : 'dishes'}
        </p>
      </div>
    </div>
  );
}

export default ProductList;