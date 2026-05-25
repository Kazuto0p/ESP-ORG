"use client";

import React from "react";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
  const {
    isCartOpen,
    setIsCartOpen,
    cartItems,
    updateQuantity,
    removeFromCart,
    cartTotal,
    clearCart,
  } = useCart();

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    alert("WARFARE SYSTEM SYNCING... CHECKOUT SIMULATED!");
    clearCart();
    setIsCartOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-body-md">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
        {/* Drawer Panel */}
        <div className="w-screen max-w-md transform bg-[#131313] border-l border-[#3a4a49]/40 p-6 flex flex-col shadow-2xl relative">
          <div className="flex items-center justify-between border-b border-[#3a4a49]/40 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary-fixed-dim" data-icon="shopping_cart">
                shopping_cart
              </span>
              <h2 className="text-xl font-headline-md text-white uppercase tracking-wider">YOUR SELECTIONS</h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors material-symbols-outlined"
            >
              close
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-1">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <span className="material-symbols-outlined text-5xl text-[#3a4a49]" data-icon="shopping_bag">
                  shopping_bag
                </span>
                <p className="text-on-surface-variant font-label-caps text-label-caps tracking-widest">
                  YOUR COMPARTMENT IS EMPTY
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="border border-[#00fbfb] text-[#00fbfb] font-label-caps text-label-caps px-6 py-2 hover:bg-[#00fbfb] hover:text-black transition-all corner-cut"
                >
                  RETURN TO SHOP
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-3 bg-[#201f1f]/50 border border-[#3a4a49]/20 relative overflow-hidden group hover:border-[#00fbfb]/30 transition-all duration-300"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover bg-surface-container grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-label-caps text-label-caps text-white uppercase tracking-wide">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-on-surface-variant hover:text-red-400 transition-colors material-symbols-outlined text-[18px]"
                        >
                          delete
                        </button>
                      </div>
                      <p className="text-primary-fixed-dim font-label-caps text-[12px] mt-1">
                        ${item.price.toFixed(2)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-[#3a4a49]/40 bg-[#131313]">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-1 text-on-surface-variant hover:text-white transition-colors"
                        >
                          -
                        </button>
                        <span className="px-3 text-[14px] text-white font-mono">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-1 text-on-surface-variant hover:text-white transition-colors"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-white font-mono text-[14px]">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Checkout Block */}
          {cartItems.length > 0 && (
            <div className="border-t border-[#3a4a49]/40 pt-4 mt-6 space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-on-surface-variant text-[14px]">
                  <span>SUBTOTAL</span>
                  <span className="font-mono text-white">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-on-surface-variant text-[14px]">
                  <span>SHIPPING</span>
                  <span className="text-primary-fixed-dim font-label-caps text-[11px] tracking-widest">
                    FREE INTRASAT DELIVERY
                  </span>
                </div>
                <div className="flex justify-between text-white font-headline-md text-lg font-bold border-t border-[#3a4a49]/20 pt-2">
                  <span>TOTAL DUE</span>
                  <span className="font-mono text-primary-fixed-dim">${cartTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full bg-[#00fbfb] text-black font-label-caps text-label-caps font-bold py-3 active:scale-95 transition-all tracking-widest shadow-[0_0_15px_rgba(0,251,251,0.2)] hover:shadow-[0_0_25px_rgba(0,251,251,0.4)]"
              >
                PROCEED TO CHECKOUT
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
