/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Order } from "./types";

// Base initial products list from PRD
export const INITIAL_PRODUCTS: Product[] = [
  {
    kode: "AM",
    nama: "Americano",
    hargaJual: 8000,
    hpp: 6300,
    stok: 30,
    deleted: false,
  },
  {
    kode: "GT",
    nama: "Green Tea",
    hargaJual: 11000,
    hpp: 7700,
    stok: 20,
    deleted: false,
  },
  {
    kode: "PSC",
    nama: "Palm Sugar",
    hargaJual: 11000,
    hpp: 8050,
    stok: 80,
    deleted: false,
  },
  {
    kode: "UC",
    nama: "Uno Coffee",
    hargaJual: 13000,
    hpp: 9600,
    stok: 60,
    deleted: false,
  },
  {
    kode: "CC",
    nama: "Caramel",
    hargaJual: 13000,
    hpp: 9100,
    stok: 40,
    deleted: false,
  },
  {
    kode: "BSC",
    nama: "Butterscotch",
    hargaJual: 15000,
    hpp: 10700,
    stok: 50,
    deleted: false,
  },
];

// Prepopulated historic transaction records cleared for fresh dynamic calculation
export const INTIAL_ORDERS: Order[] = [];

// Helper to initialize and retrieve products from localStorage
export function getStoredProducts(): Product[] {
  const stored = localStorage.getItem("unocoffee_products");
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      // fallback
    }
  }
  localStorage.setItem("unocoffee_products", JSON.stringify(INITIAL_PRODUCTS));
  return INITIAL_PRODUCTS;
}

// Helper to save products
export function saveStoredProducts(products: Product[]): void {
  localStorage.setItem("unocoffee_products", JSON.stringify(products));
}

// Helper to initialize and retrieve orders from localStorage
export function getStoredOrders(): Order[] {
  const stored = localStorage.getItem("unocoffee_orders");
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      // fallback
    }
  }
  localStorage.setItem("unocoffee_orders", JSON.stringify(INTIAL_ORDERS));
  return INTIAL_ORDERS;
}

// Helper to save orders
export function saveStoredOrders(orders: Order[]): void {
  localStorage.setItem("unocoffee_orders", JSON.stringify(orders));
}

// Helper to perform formatting to rupiah (Rp)
export function formatRupiah(val: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(val);
}
