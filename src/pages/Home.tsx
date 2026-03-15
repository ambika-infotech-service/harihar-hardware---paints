import { motion } from "motion/react";
import { ArrowRight, Star, ShieldCheck, Users, Truck, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  const features = [
    {
      icon: <ShieldCheck className="text-primary" size={32} />,
      title: "Premium Quality",
      description: "We stock only certified products from industry leaders. Quality is never compromised."
    },
    {
      icon: <Users className="text-primary" size={32} />,
      title: "Expert Advice",
      description: "Our team consists of veterans with decades of experience to help you choose right."
    },
    {
      icon: <Truck className="text-primary" size={32} />,
      title: "On-Time Delivery",
      description: "Our logistics network ensures your materials arrive exactly when you need them."
    }
  ];

  const categories = [
    {
      title: "Hardware Tools",
      description: "Professional grade power tools, hand tools, and fasteners.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_UcZOrfN9uNsIyqwyBIS5E5iYg0kdVKbM2Y1apnPe39F-vT5exe7z190PVFIywrGAbVc0H0Y94S8KVzxr-_xgkx11Tt9tO8ILxS5qeKOTUqhLfxNl4b5-Z2msWasmS674bNuWB-0LgWtFOWboixtpuTHylmEinMCxjJfMkaL7yhuslx8FuyvkmMY5k_WMJwy9bbmz1Gv_j3qa5gbvGmOfTVS0iGuWTecZVU84eQbl7EzRQpljNcwtm_mEAqFIQo0I7bSuLeIUBg"
    },
    {
      title: "Decorative Paints",
      description: "Vibrant color collections, primers, and textures from Asian Paints.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAovm-ZP3gIngzM0_dgX4aT_6cxP1eiVQaNv9ooMCMfvEeSMysJK7r1edYO5faKHnkmWa7TXpcqLmOQ4zBnmHD4d1opigkv7aPSV8Kq9XEmWF8YKQ8giurSsPWZuGMXCH3rwDH8MVR078gSzwVg4b9_2OURkfjQYujhUPzH-hm8QA3Pk7aqnTlWZsepv8RBM9FSvgfZzhVRG072PwuL7E3Cj7jLwiQs9XZaIYe0fFpY1KPnII-1Y-PYKC6ZE8m4WzfRZLyFYEpmyQ"
    },
    {
      title: "Plumbing & Pipes",
      description: "UPVC, CPVC, and SWR pipes with leak-proof fittings.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA5eYtTtzqsdgt5KElKdl6pDuU_nGRl9R0uUJoE9yW5XfP9JIDl9e4UQs9TozYi415DzwyM3rhGqNyH2K6sRuB7y9FrrtkZ7_dGNWv9OVn6n0TH-2r6SDNI7zgC1rAhk3J_Gf8LtTlTolPpRooSBmx2KAQBLoQaDHAsCkUvAY6syE32lIQvxsSruBYrjSA6WlPoi0hSakcPAcaTQGIOmR0p0sSsZGYk70DRAEVGgt1IW-Z0saFmypo06XTKl3QRKyxtx0qhBpky2w"
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="px-6 lg:px-40 py-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative bg-cover bg-center flex flex-col justify-end overflow-hidden rounded-xl min-h-[500px] shadow-2xl hero-gradient"
        >
          <div className="flex flex-col p-8 md:p-12 relative z-10">
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-2">Established 2002</span>
            <h1 className="text-white tracking-tight text-4xl md:text-6xl font-black leading-tight max-w-2xl">
              Trusted Industry Partners Since 2002
            </h1>
            <p className="text-slate-300 text-lg mt-4 max-w-xl">
              Supplying top-quality tools, industrial fittings, and decorative paints to contractors and homeowners.
            </p>
            <div className="flex gap-4 mt-8">
              <Link to="/products" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-bold transition-all flex items-center gap-2">
                Browse Products <ArrowRight size={20} />
              </Link>
              <Link to="/contact" className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-xl font-bold transition-all">
                Contact Us
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="px-6 lg:px-40 py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-slate-900 text-4xl font-black mb-4">Why Choose Us?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Two decades of experience has taught us exactly what our clients need for success.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -5 }}
                className="bg-slate-50 p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="px-6 lg:px-40 py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">What We Supply</h2>
            <div className="w-24 h-1.5 bg-primary mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((cat, index) => (
              <div key={index} className="group relative overflow-hidden rounded-3xl bg-white shadow-lg border border-white">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={cat.image} 
                    alt={cat.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{cat.title}</h3>
                  <p className="text-slate-500 mb-6">{cat.description}</p>
                  <Link to="/products" className="text-primary font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
                    Explore Items <ArrowRight size={20} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-40">
          <h2 className="text-4xl font-extrabold text-center mb-16">What Our Clients Say</h2>
          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700">
              <div className="flex text-amber-400 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
              </div>
              <p className="italic text-slate-300 mb-6">
                "Harihar Hardware has been our reliable partner for over a decade. Their stock availability for industrial fittings is unmatched."
              </p>
              <div>
                <p className="font-bold text-lg">Mr. Rajesh Patel</p>
                <p className="text-primary text-sm">Industrial Contractor</p>
              </div>
            </div>
            <div className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700">
              <div className="flex text-amber-400 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
              </div>
              <p className="italic text-slate-300 mb-6">
                "I visited for home painting supplies. The team helped me choose the perfect shade and even recommended the best primer."
              </p>
              <div>
                <p className="font-bold text-lg">Mrs. Anjali Sharma</p>
                <p className="text-primary text-sm">Homeowner</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact CTA */}
      <section className="py-12 bg-primary">
        <div className="max-w-7xl mx-auto px-6 lg:px-40 flex flex-col md:flex-row items-center justify-between gap-8 text-white">
          <div>
            <h2 className="text-3xl font-bold mb-2">Need a custom quote?</h2>
            <p className="text-orange-100">Send us your requirements and we'll get back to you within 2 hours.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href="#" className="bg-white text-primary px-8 py-3 rounded-full font-bold shadow-lg hover:bg-orange-50 transition-colors flex items-center gap-2">
              <MessageSquare size={20} /> WhatsApp Us
            </a>
            <Link to="/contact" className="border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white/10 transition-colors">
              Email Request
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
