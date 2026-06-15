/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: "Classic" | "Spicy" | "Sweet" | "Specialty";
  price: number;
  rating: number;
  reviewCount: number;
  image: string;
  features: string[];
  ingredients: string[];
  spiciness: 0 | 1 | 2 | 3; // 0 = None, 3 = Double Fire
  isBestSeller?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: "Classic 350g" | "Family 600g" | "Chef Selection 1kg";
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
}

export type ViewTab = "home" | "products" | "about" | "contact" | "cart" | "checkout";
