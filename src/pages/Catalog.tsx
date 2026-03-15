import { Search, Filter, Grid, List, Star, ShoppingCart, ChevronLeft, ChevronRight, Wrench, Paintbrush, Zap, Droplets } from "lucide-react";
import { useState } from "react";

export default function Catalog() {
  const [priceRange, setPriceRange] = useState(25000);

  const categories = [
    { name: "All Products", icon: <Grid size={18} />, active: true },
    { name: "Tools", icon: <Wrench size={18} /> },
    { name: "Paints", icon: <Paintbrush size={18} /> },
    { name: "Electrical", icon: <Zap size={18} /> },
    { name: "Plumbing", icon: <Droplets size={18} /> },
  ];

  const products = [
    {
      id: 1,
      name: "Heavy Duty Drill GSB 18V-55",
      price: "₹14,999",
      rating: 4.8,
      reviews: 120,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAn0goP4JVtbiOTKH2ghs34cQkZxXHkm96doBmOh2t9vAfkAro2UrbNPw2G8c8WfuflNSx_adkE2W9s2f2ybiaRpn6cbX0or5ICW5YklvtcRqs03WyNR7I_TKyJitKFTkbn2T38taJQrpNHGqODPQRGWJattJjkW3EdCWIOh2oMtjAcmkTcGAzZ07o2lclod8nT-xZ3kGJnyjXUDkRgPs8W7RZ78vvqBHjZVn2bjuqMne6dQE8DfQeuKHBRVYPfF85H0JQbzEr7pQ",
      tag: "Bestseller",
      desc: "Professional performance with brushless motor for industrial masonry and steel."
    },
    {
      id: 2,
      name: "WeatherShield Ultimate 20L",
      price: "₹8,450",
      rating: 4.9,
      reviews: 340,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8aY26Tcg9-VOUBoujBgdXA8F0nEEuXQi9nDnx-ntS3UHTATRcRwGXZDPVh-XlqKuNjqWS2VvQG4vf5gnSq8wYPvV998RvHSgsvZQ9Kdb_KwtAOrPMwsy5PZFIO0G1nOVYKA-LLq7OZYhJQjSKXW4RzOmEv-38zeLIw_ZGSIyJG2uIQllG-DMDga0XcKyvHWn-YUaMNEmC3wmLXYHDtBcqGkPm_9XwQ_IDIAXC3opTk7v3yqKfGl85quAm9hirFWitVEj9wTgALQ",
      tag: "20% OFF",
      desc: "Advanced protection against extreme humidity and UV rays. Perfect for exteriors."
    },
    {
      id: 3,
      name: "Industrial Grade Copper Cable",
      price: "₹3,299",
      rating: 4.7,
      reviews: 85,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBH9rKcoJmfjaPI2AgeLAEnUi2uKiAax2k1Pfa4PESd03PP__akeUsYnjaGxJMo6ykiKhYnXlYM_fVQIt_V2mefChd3XRkAPymenxkupSK-Fg9KTSnGeWXb7r43zcZI2ERNpxjsS_DRw6AvgsqIP_Deat3G3Sg7wqcZXeZkhpWoEy0bff7sD3JyLB0c3ODWU7B8RHT6QSYXRtQmn48b0_llGl5_YuHtmh9jVuBQ1u83guab2cfK_5vjT-GKqy9mt3G38KFyfU0KCA",
      desc: "Low-smoke fire retardant high-performance wiring for complex industrial circuits."
    },
    {
      id: 4,
      name: "Stainless Steel Valve Set",
      price: "₹5,400",
      rating: 4.6,
      reviews: 210,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuASzqrb5MK7DKjPqacR7peHjYo7ggGqU1urE-LpA_BiYEbDyYGcHI6tFvcQYJ6ZyBplcfN3q5tBv5nzInrnJybZ79J_my6RUmC-FcFgwiF468LlLsAZzk0dztQ5yjKyPDhpkYrjlz9OvYWddgSmyJDOND5F_IfhThIsHpTno5NBH6bgNpvwHicVl8E1wyPGmRbBW72o-mTlcfSq56tZZVg_RpOvrRy6scKBfRC9uhroHTbaspyKidJXCnL7dpSVF3HTgPwiXf5mmg",
      desc: "Precision engineered valves for high-pressure water systems and chemicals."
    },
    {
      id: 5,
      name: "Precision Digital Caliper",
      price: "₹2,850",
      rating: 4.9,
      reviews: 45,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtPL_0MyZZe4r7epm887o2onYh3xkKQJm3xe-NH-X2IHDiAhJ0pRVq-wpStevzrwDJf4MyINyzugsDD3JvKjyVFWu3l0iuDfMKi1clLASWzKahCsn6iPzK23QG2ZvW9-WoansSTrlAFKGbIZPjdsiPxSCrnXgTU0jj9eEUa3M9oi07rfly2qvrxP0I9FeZYCKOVTPnAYJ8v04jQNEuoJgVBIhXC-0LdVjgGfVL67e_cWCuCQSVkqqF5SitMnVs-LFqa_b-Vc6Nng",
      desc: "High accuracy measurement tool for engineering and industrial design."
    },
    {
      id: 6,
      name: "Professional Spray Gun",
      price: "₹12,200",
      rating: 4.5,
      reviews: 12,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBxMLoQ6lyMdszp1bxFq6EPyIqV6SLmjmbtt9YZiORJ_b-oFdmLZj9J2WJc_Mu81Y2urvpdku_uyoWuW90hYRBuL8fkc8xeAC3fkO-o9DtyNMOL_Po4WTcRmJThBzimqzeFUBemMEJAfx5XNRjX2iwFMP_uDE2gsiEG2K835H88DLQ1maNfXiZAwsojs9Stqe4czLkpnU5CxXn3RMZvRsYDYv0xjacmffs6ryvJrzr7olIwGOd0Sj6Y6UI7miW1mXGKPUoALr8jog",
      desc: "Gravity feed spray gun for uniform finish on large surface areas."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="sticky top-28 space-y-8">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Categories</h3>
              <div className="space-y-1">
                {categories.map((cat, i) => (
                  <button 
                    key={i} 
                    className={`flex items-center gap-3 w-full px-3 py-2 rounded-lg transition-colors ${
                      cat.active ? "bg-primary/10 text-primary font-medium" : "hover:bg-slate-100 text-slate-600"
                    }`}
                  >
                    {cat.icon}
                    <span className="text-sm">{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Brands</h3>
              <div className="space-y-2 px-3">
                {["Bosch Industrial", "Asian Paints", "DeWalt Tools", "Havells"].map((brand, i) => (
                  <label key={i} className="flex items-center gap-2 cursor-pointer group">
                    <input className="rounded border-slate-300 text-primary focus:ring-primary h-4 w-4" type="checkbox" />
                    <span className="text-sm group-hover:text-primary transition-colors">{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Price Range</h3>
              <div className="px-3">
                <input 
                  className="w-full accent-primary h-1.5 bg-slate-200 rounded-lg cursor-pointer" 
                  type="range" 
                  min="0" 
                  max="50000" 
                  value={priceRange}
                  onChange={(e) => setPriceRange(parseInt(e.target.value))}
                />
                <div className="flex justify-between mt-2 text-xs font-medium">
                  <span>₹0</span>
                  <span>₹{priceRange.toLocaleString()}+</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight">Industrial Catalog</h2>
              <p className="text-slate-500 mt-1">Showing 1,240 heavy-duty products</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium">
                <Filter size={18} className="text-slate-500" />
                Sort: Featured
              </button>
              <div className="flex border border-slate-200 rounded-xl overflow-hidden bg-white">
                <button className="p-2 bg-slate-100">
                  <Grid size={18} />
                </button>
                <button className="p-2 hover:bg-slate-100">
                  <List size={18} />
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product.id} className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-primary transition-all shadow-sm hover:shadow-xl">
                <div className="aspect-square bg-slate-100 overflow-hidden relative">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {product.tag && (
                    <div className="absolute top-3 left-3 bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded">
                      {product.tag}
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-1 mb-2">
                    <Star size={14} className="text-amber-400 fill-current" />
                    <span className="text-xs font-bold">{product.rating}</span>
                    <span className="text-xs text-slate-400">({product.reviews} reviews)</span>
                  </div>
                  <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">{product.name}</h3>
                  <p className="text-slate-500 text-sm line-clamp-2 mb-4">{product.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-extrabold text-primary">{product.price}</span>
                    <button className="p-2 rounded-xl bg-slate-100 hover:bg-primary hover:text-white transition-colors">
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                  <button className="w-full mt-4 py-2 text-sm font-bold border-2 border-primary/20 group-hover:border-primary/50 rounded-xl hover:bg-primary/10 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-12 flex justify-center">
            <nav className="flex items-center gap-2">
              <button className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-primary/10 transition-colors">
                <ChevronLeft size={20} />
              </button>
              <button className="w-10 h-10 rounded-xl bg-primary text-white font-bold">1</button>
              <button className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-primary/10 transition-colors font-medium">2</button>
              <button className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-primary/10 transition-colors font-medium">3</button>
              <span className="px-2 text-slate-400">...</span>
              <button className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-primary/10 transition-colors font-medium">15</button>
              <button className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-primary/10 transition-colors">
                <ChevronRight size={20} />
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}
