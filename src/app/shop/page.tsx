"use client";

import React, { useState } from "react";
import { useCart } from "@/context/CartContext";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  badge: string | null;
  stock: string;
  available: boolean;
  popularity: number;
  dateAdded: string;
}

const PRODUCTS: Product[] = [
  {
    id: "elite-pro-jersey",
    name: "Elite Pro Jersey",
    price: 79.99,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBQJrwk6VUgslTpmDUpYQwVEkAHBL-oiDLRmPUPBHauoSzyvE7uLeFfja6iCHeUQlWtXl6TBuh_jVPP2KDBFZ4vQXhODJxTMMNlJ__ZrBb0ylHISRXw_iIG299_aKjuKkythyVM_LwpCi4JR5XFqddvsEjtac6goHaYNubKEZoZyeuBOE2YBv-K62E2hrEpIaTy-cQKqRYeEy1_ZV7SjNUr66TwNyFlQTx6uoQaOYMOt503jt_o3Kf4XCpI0oQPAK7KHR2Np70Gd_Gd",
    badge: "ELITE EXCLUSIVE",
    stock: "IN STOCK",
    available: true,
    popularity: 95,
    dateAdded: "2026-05-20",
  },
  {
    id: "nexus-tech-hoodie",
    name: "Nexus Tech Hoodie",
    price: 110.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDuGzkIQFuT7vD1QOyCcF6HxE46uqpLshYgu2r49fw--o8y0Ai71E-rg0ibsZytTQLWTAr59EzObD6SD8kCfKk5yPzrxn18oTu0ezmncpOjlKbNy88plrC6dZe_lXjCGovPpOYR9PXCSYLF4gd65GLmF_yIzeHoZ2jU5st0U2OeJT3PPQZ-u98fByMwm4CceNsX1wUzkmBECYQrrb5lHYlmxl8LlMtIl8Mzbc-NqK9sixPhCVDkaG2ZFl-luV4wuBiaUDEGy7ycEvnI",
    badge: null,
    stock: "LIMITED EDITION",
    available: true,
    popularity: 90,
    dateAdded: "2026-05-18",
  },
  {
    id: "cyber-stealth-mousepad",
    name: "Cyber Stealth Mousepad",
    price: 45.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBmXeJSd3OqELHbBjCOQ2653avivOazdxcMP4eqnO6VkBgHVoQVj_0lZV3176LW2A9Ppvdz9poJm4lccBEFr-h75TaEN7GpCyHczLYM7bzmsxHBJ5vlig0tNlwc1yPZ31Hciw-1COXc3eHO_KENRUj7P99iVhgydHHtcK_EMQHMrJr8besJEQDq51vSG7CjCbSA-wVLz54_PWPeZlywMSeagPmmYq1Yz69Lm-AlO8pP1RLBe9_LDFZHaz1HW0rIGzaJje6mFdK3yb0f",
    badge: null,
    stock: "IN STOCK",
    available: true,
    popularity: 85,
    dateAdded: "2026-05-15",
  },
  {
    id: "elite-performance-joggers",
    name: "Elite Performance Joggers",
    price: 85.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBIJVtxqz1GdklbIB_AhWapnchguFHfVFtLRkgXcHPivG5XNodQTIeaVVLuQ-jKzqc7nFR1IUpTHUzNb4-SDfWilIym6AKxDlRo8euv8LCPBneOD_DKIT8vGJGJeRMkvUsMOvaAj4M3vlaDvBUhZSfGf-GZ07yr7kOs1l9RK0zjXRA40NEG52mBBJ1IeuzXThhs93V9ppDEClJxskbSRJBZoX2SeymvnMMinE2mYxQ_h63Vh3CZuCeqFAUN03z7Kozyshxyvz5P5mhK",
    badge: "SOLD OUT",
    stock: "OUT OF STOCK",
    available: false,
    popularity: 70,
    dateAdded: "2026-05-10",
  },
  {
    id: "apex-stealth-kicks",
    name: "Apex Stealth Kicks",
    price: 145.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBolIgQrIv7mNCTXGBtNxVpS-yL2A9KqgaQfbzO8P-24GdzmOoSKzaOPX6iJ85_Uqg9Ged4_3i2EdHJXrhK2fdkOPBUJGCTTpL5m3T_RZb5IjLZKD-I_czRlts207epd9PuQC69vydfmpU-GNEustfxwBSAoJpk4Z12eYAfGZQZs8DSyi1IdUhIdBRC9Prs8lakWuRr5hUVqtYIwms6yUAx367Zi_yGWTxvYJBfNQM5tRgTU7NVWBod5C8DlMaTAR45TWWhxWAoKLh8",
    badge: null,
    stock: "IN STOCK",
    available: true,
    popularity: 88,
    dateAdded: "2026-05-19",
  },
  {
    id: "elite-surround-headset",
    name: "Elite Surround Headset",
    price: 199.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCg9Q5r3m6eGs0H1vOrkHmNRuuQSnCIIKcBSWA8mKFpoI-nW3Bkj5m_9hjsN9Vf-agHxC16yrLpcHva9smT4OjPAyjXFlVDkqoZPjGTvMm_KmhjSOe7MSnAk7rZ4JyXjURw7cy7hKWXiwI_b3dio9Ywwo2MQKO5OxFyOHsLupXss6MC9enlcTE5EqGl4etqdPHPb7hOZCfNNZ937CtbCstSf2VqSGcaVSxolAHy2RSXnA6D6G0nOUvoQ3c-0Ney5XxiD693sFWdRaoL",
    badge: null,
    stock: "BEST SELLER",
    available: true,
    popularity: 98,
    dateAdded: "2026-05-21",
  },
  {
    id: "elite-team-snapback",
    name: "Elite Team Snapback",
    price: 35.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAp7Q6frZevzI5DSUNtpxl-bfiS3suHZAIxJEMyKnH8ggbLcOa6me3yj-eT3n7L2eIv-XsNYJCQsaWPvIV7yJxbcNXf3hJbt3OcI6G0Qj6mD0PGp_ShAJA6iSC-841g-i37KfsczBEdyclXZB4d5hyQ2KZPlTMh-uQ9t2ATnmltjAlzyyx8jw4e-Q_GofY5UQNh_-WEihiaisAM_jwpORqDI3PtZJVBsH4LHCrGZvHiZPunD5vkgsluuajvlgp3VV-Wz-RU7Y7v-0aL",
    badge: null,
    stock: "IN STOCK",
    available: true,
    popularity: 75,
    dateAdded: "2026-05-12",
  },
  {
    id: "nexus-command-pack",
    name: "Nexus Command Pack",
    price: 160.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC3OoqU7q-4avyDS4pV3Dz1Iyon4SNG5PS1jKmgmVFHoj-eZa6quYHKkIQTnBWml-Y6QrCY0PIysgtHRTi0NVnYGLhV9WyG_PBMyOwA1bMmZJkpsG0yn4Jpez1EAQMDuQn1ciyRYhisv3qWxt4xBmG8SrfhEb9HXiCIWX5pPWiR6lTcbCLZ4hyHE_-VBnafjPtHGHHms6siHOLoq-lphKp6EVfYcKZe8ICK05A3dR7KVLkn5PLAPNeyUaat4ahV6Oj7xRVQMhM95h6x",
    badge: null,
    stock: "NEW RELEASE",
    available: true,
    popularity: 92,
    dateAdded: "2026-05-21",
  },
];

type SortOption = "NEWEST ARRIVALS" | "PRICE: HIGH TO LOW" | "PRICE: LOW TO HIGH" | "MOST POPULAR";

export default function ShopPage() {
  const { addToCart } = useCart();
  const [sortBy, setSortBy] = useState<SortOption>("NEWEST ARRIVALS");
  const [addedItems, setAddedItems] = useState<{ [id: string]: boolean }>({});
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleAddToCart = (product: Product) => {
    if (!product.available) return;

    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });

    setAddedItems((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const sortedProducts = [...PRODUCTS].sort((a, b) => {
    switch (sortBy) {
      case "PRICE: HIGH TO LOW":
        return b.price - a.price;
      case "PRICE: LOW TO HIGH":
        return a.price - b.price;
      case "MOST POPULAR":
        return b.popularity - a.popularity;
      case "NEWEST ARRIVALS":
      default:
        return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
    }
  });

  return (
    <div className="bg-[#0A0A0A] text-[#e5e2e1] min-h-screen py-12">
      {/* Page Header */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#3a4a49]/30 pb-6 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="h-1.5 w-1.5 bg-[#00fbfb] rounded-full animate-pulse"></span>
              <span className="font-label-caps text-label-caps text-[#00fbfb] tracking-widest">
                QUARTERMASTER SUPPLY
              </span>
            </div>
            <h1 className="font-headline-lg text-4xl md:text-5xl font-bold text-white tracking-tight">
              ARMORY <span className="text-[#00dddd]">DROPS</span>
            </h1>
          </div>
          
          {/* Sorting */}
          <div className="flex items-center gap-3 bg-[#131313] border border-[#3a4a49]/40 px-4 py-2 self-start md:self-auto">
            <span className="font-label-caps text-label-caps text-[#b9cac9] text-[11px] whitespace-nowrap">
              SORT BY:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-transparent border-none font-label-caps text-label-caps text-white text-[12px] focus:ring-0 focus:outline-none cursor-pointer pr-8"
            >
              <option value="NEWEST ARRIVALS" className="bg-[#131313] text-white">NEWEST ARRIVALS</option>
              <option value="PRICE: HIGH TO LOW" className="bg-[#131313] text-white">PRICE: HIGH TO LOW</option>
              <option value="PRICE: LOW TO HIGH" className="bg-[#131313] text-white">PRICE: LOW TO HIGH</option>
              <option value="MOST POPULAR" className="bg-[#131313] text-white">MOST POPULAR</option>
            </select>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {sortedProducts.map((product) => {
            const isAdded = addedItems[product.id];
            return (
              <div
                key={product.id}
                className="group relative bg-[#201f1f] border-t border-[#c6c6c6] hover:border-[#00fbfb] transition-all duration-500 overflow-hidden flex flex-col justify-between"
              >
                {/* Product Image Container */}
                <div className="aspect-[4/5] relative overflow-hidden bg-[#1a1a1a]">
                  <img
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    src={product.image}
                    alt={product.name}
                  />
                  {/* Glowing Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  
                  {/* Badges */}
                  {product.badge && (
                    <div className="absolute top-4 right-4">
                      <span className={`font-label-caps text-[10px] px-2 py-1 ${
                        product.badge === "SOLD OUT" 
                          ? "bg-[#93000a] text-[#ffdad6]" 
                          : "bg-[#00fbfb] text-black font-bold"
                      }`}>
                        {product.badge}
                      </span>
                    </div>
                  )}
                </div>

                {/* Details Container */}
                <div className={`p-6 flex-grow flex flex-col justify-between ${!product.available ? "opacity-60" : ""}`}>
                  <div>
                    <h3 className="font-headline-md text-[20px] text-white mb-2 group-hover:text-[#00fbfb] transition-colors duration-300 font-semibold">
                      {product.name}
                    </h3>
                    <div className="flex justify-between items-center mb-6">
                      <span className="font-label-caps text-label-caps text-[#00dddd] text-lg font-bold">
                        ${product.price.toFixed(2)}
                      </span>
                      <span className={`font-label-caps text-[10px] ${
                        product.stock === "OUT OF STOCK"
                          ? "text-[#ffdad6]"
                          : product.stock === "LIMITED EDITION"
                          ? "text-[#00fbfb]"
                          : "text-[#b9cac9]"
                      }`}>
                        {product.stock}
                      </span>
                    </div>
                  </div>

                  {/* Add To Cart Button */}
                  {product.available ? (
                    <button
                      onClick={() => handleAddToCart(product)}
                      className={`w-full py-3 bg-transparent border border-[#c6c6c6] text-[#c6c6c6] font-label-caps text-label-caps hover:bg-[#00fbfb] hover:text-black hover:border-[#00fbfb] hover:shadow-[0_0_15px_rgba(0,251,251,0.5)] active:scale-95 transition-all duration-300 font-bold cursor-pointer ${
                        isAdded ? "bg-[#00fbfb]! text-black! border-[#00fbfb]! shadow-[0_0_15px_rgba(0,251,251,0.5)]" : ""
                      }`}
                    >
                      {isAdded ? "ADDED!" : "ADD TO CART"}
                    </button>
                  ) : (
                    <button
                      disabled
                      className="w-full py-3 bg-transparent border border-[#3a4a49] text-[#3a4a49] font-label-caps text-label-caps cursor-not-allowed font-bold"
                    >
                      OUT OF STOCK
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="mt-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="bg-[#353534] p-8 md:p-16 flex flex-col items-center text-center border-y border-[#3a4a49]/30 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2 border-[#00dddd] opacity-20"></div>
          <div className="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-[#00dddd] opacity-20"></div>
          
          <h2 className="font-headline-lg text-2xl md:text-4xl font-bold text-white mb-4">
            DON'T MISS THE <span className="text-[#00dddd]">NEXT DROP</span>
          </h2>
          <p className="font-body-lg text-body-lg text-[#b9cac9] max-w-xl mb-10 text-[15px] md:text-[18px]">
            Join our elite mailing list to get early access to limited edition drops, exclusive discount codes, and community news.
          </p>

          {subscribed ? (
            <div className="text-[#00fbfb] font-label-caps text-label-caps tracking-widest py-4 border border-[#00fbfb]/30 px-8 bg-[#00fbfb]/5">
              SYNC SUCCESSFUL. WELCOME TO THE NETWORK.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row w-full max-w-md gap-4">
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-[#201f1f] border border-[#3a4a49] text-white px-6 py-4 font-label-caps text-label-caps text-[13px] focus:outline-none focus:border-[#00fbfb] transition-colors"
                placeholder="ENTER YOUR EMAIL"
              />
              <button
                type="submit"
                className="bg-[#00fbfb] text-black px-8 py-4 font-label-caps text-label-caps text-[13px] font-bold hover:brightness-110 active:scale-95 transition-all duration-300 corner-cut"
              >
                SUBSCRIBE
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
