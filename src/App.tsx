/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { LoggedInUser, Product, Order } from "./types";
import { getStoredProducts, getStoredOrders } from "./data";
import Login from "./components/Login";
import KasirView from "./components/KasirView";
import OwnerView from "./components/OwnerView";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [user, setUser] = useState<LoggedInUser | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  // Initialize data on component mount
  useEffect(() => {
    const listProducts = getStoredProducts();
    const listOrders = getStoredOrders();
    setProducts(listProducts);
    setOrders(listOrders);

    // Retrieve active session if page refreshed
    const storedUser = localStorage.getItem("unocoffee_session");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        // fallback
      }
    }
    setLoading(false);
  }, []);

  const handleLoginSuccess = (loggedIn: LoggedInUser) => {
    setUser(loggedIn);
    localStorage.setItem("unocoffee_session", JSON.stringify(loggedIn));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("unocoffee_session");
  };

  const handleProductsUpdate = (updatedProducts: Product[]) => {
    setProducts(updatedProducts);
  };

  const handleOrdersUpdate = (updatedOrders: Order[]) => {
    setOrders(updatedOrders);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex flex-col items-center justify-center font-sans">
        <div className="w-12 h-12 border-4 border-[#704214] border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xs font-mono font-bold text-[#8C7A6B] uppercase tracking-wider mt-4">
          Menyiapkan Unocoffee Express POS...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      <AnimatePresence mode="wait">
        {!user ? (
          <motion.div
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Login onLoginSuccess={handleLoginSuccess} />
          </motion.div>
        ) : user.role === "owner" ? (
          <motion.div
            key="owner"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <OwnerView
              products={products}
              orders={orders}
              onProductsUpdate={handleProductsUpdate}
              onOrdersUpdate={handleOrdersUpdate}
              onLogout={handleLogout}
            />
          </motion.div>
        ) : (
          <motion.div
            key="kasir"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <KasirView
              products={products}
              orders={orders}
              onProductsUpdate={handleProductsUpdate}
              onOrdersUpdate={handleOrdersUpdate}
              onLogout={handleLogout}
              currentCashierName={user.username}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
