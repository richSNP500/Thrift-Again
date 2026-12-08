const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  priceFils: number;
  category: string;
  size: string;
  condition: "new" | "like-new" | "good" | "fair";
  images: string[];
  stock: number;
  isAvailable: boolean;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductResponse {
  success: boolean;
  count: number;
  total: number;
  page: number;
  pages: number;
  products: Product[];
}

export interface SingleProductResponse {
  success: boolean;
  product: Product;
}

export interface ApiHealth {
  success: boolean;
  message: string;
  database: string;
  environment?: string;
}

export interface ProductFilters {
  search?: string;
  category?: string;
  condition?: string;
  sort?: string;
  page?: number;
  limit?: number;
}

// Check backend connection
export async function getApiHealth(): Promise<ApiHealth> {
  const response = await fetch(`${API_URL}/api/health`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Backend connection failed");
  }

  return response.json() as Promise<ApiHealth>;
}

// Retrieve products

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(
    `${API_URL}/api/products`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(
      `Failed to fetch products: ${response.status}`
    );
  }

  const data = await response.json();

  if (!Array.isArray(data.products)) {
    throw new Error("Invalid products response from backend");
  }

  return data.products;
}

// Retrieve one product by ID or slug
export async function getProduct(
  identifier: string
): Promise<Product> {
  const response = await fetch(
    `${API_URL}/api/products/${encodeURIComponent(identifier)}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to retrieve product");
  }

  const data =
    (await response.json()) as SingleProductResponse;

  return data.product;
}

export function formatPrice(priceFils: number): string {
  return new Intl.NumberFormat("en-AE", {
    style: "currency",
    currency: "AED",
  }).format(priceFils / 100);
}

export async function getProductBySlug(
  slug: string
): Promise<Product | null> {
  const products = await getProducts();

  return products.find((product) => product.slug === slug) ?? null;
}
