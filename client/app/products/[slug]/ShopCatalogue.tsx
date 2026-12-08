
"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/api";
import ProductCard from "@/app/components/products/ProductCard";

interface ShopCatalogProps {
  products: Product[];
}

export default function ShopCatalog({ products }: ShopCatalogProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [size, setSize] = useState("all");
  const [condition, setCondition] = useState("all");
  const [sort, setSort] = useState("newest");

  // Generate filter options from available products
  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category).filter(Boolean))].sort(),
    [products]
  );

  const sizes = useMemo(
    () => [...new Set(products.map((p) => p.size).filter(Boolean))].sort(),
    [products]
  );

  const conditions = useMemo(
    () => [...new Set(products.map((p) => p.condition).filter(Boolean))].sort(),
    [products]
  );

  // Search, filter and sort products
  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const searchTerm = search.toLowerCase().trim();

      const matchesSearch =
        !searchTerm ||
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm);

      const matchesCategory =
        category === "all" || product.category === category;

      const matchesSize =
        size === "all" || product.size === size;

      const matchesCondition =
        condition === "all" || product.condition === condition;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesSize &&
        matchesCondition
      );
    });

    // Sorting
    result = [...result].sort((a, b) => {
      switch (sort) {
        case "price-low":
          return a.priceFils - b.priceFils;

        case "price-high":
          return b.priceFils - a.priceFils;

        case "newest":
        default:
          return (
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
          );
      }
    });

    return result;
  }, [products, search, category, size, condition, sort]);

  function resetFilters() {
    setSearch("");
    setCategory("all");
    setSize("all");
    setCondition("all");
    setSort("newest");
  }

  const hasActiveFilters =
    search !== "" ||
    category !== "all" ||
    size !== "all" ||
    condition !== "all" ||
    sort !== "newest";

  return (
    <section>
      {/* SEARCH AND FILTERS */}
      <div className="mb-8 space-y-5">

        {/* SEARCH */}
        <div className="w-full">
          <input
            type="search"
            placeholder="Search vintage clothing..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border-b border-gray-300 bg-transparent px-2 py-4 text-sm outline-none transition-colors focus:border-black"
          />
        </div>

        {/* FILTER CONTROLS */}
        <div className="flex flex-wrap items-center gap-3">

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-gray-300 bg-white px-4 py-3 text-xs uppercase tracking-wider outline-none"
          >
            <option value="all">All Categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className="border border-gray-300 bg-white px-4 py-3 text-xs uppercase tracking-wider outline-none"
          >
            <option value="all">All Sizes</option>
            {sizes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            className="border border-gray-300 bg-white px-4 py-3 text-xs uppercase tracking-wider outline-none"
          >
            <option value="all">All Conditions</option>
            {conditions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <div className="ml-auto">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="border border-gray-300 bg-white px-4 py-3 text-xs uppercase tracking-wider outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>

        </div>
      </div>

      {/* PRODUCT COUNT */}
      <div className="mb-6 flex items-center justify-between border-b border-gray-200 pb-4">
        <p className="text-sm">
          Showing {filteredProducts.length} of {products.length} Products
        </p>

        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="text-xs uppercase tracking-wider underline underline-offset-4 hover:text-gray-500"
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* PRODUCT GRID */}
      {filteredProducts.length === 0 ? (
        <div className="py-24 text-center">
          <h2 className="text-xl font-semibold uppercase">
            No Products Found
          </h2>

          <p className="mt-3 text-sm text-gray-500">
            Try changing your search or filters.
          </p>

          <button
            onClick={resetFilters}
            className="mt-6 border border-black px-6 py-3 text-xs uppercase tracking-wider transition-colors hover:bg-black hover:text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
            />
          ))}
        </div>
      )}
    </section>
  );
}
