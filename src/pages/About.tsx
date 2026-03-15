import { motion } from "motion/react";
import { Rocket, ShieldCheck, Users, Truck } from "lucide-react";

export default function About() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="px-6 lg:px-40 py-8">
        <div 
          className="relative bg-cover bg-center flex flex-col justify-end overflow-hidden rounded-xl min-h-[400px] shadow-2xl hero-gradient"
        >
          <div className="flex flex-col p-8 md:p-12 relative z-10">
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-2">Established 2002</span>
            <h1 className="text-white tracking-tight text-4xl md:text-6xl font-black leading-tight max-w-2xl">
              Trusted Industry Partners Since 2002
            </h1>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="px-6 lg:px-40 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6">
            <h2 className="text-slate-900 text-4xl font-black leading-tight tracking-tight">Our Story</h2>
            <p className="text-primary text-lg font-semibold italic">Building foundations and coloring dreams for over two decades.</p>
            <div className="space-y-4 text-slate-600 text-base leading-relaxed">
              <p>
                Founded in 2002, Harihar Hardware & Paints began with a simple vision: to provide the local community with the highest quality building materials and expert advice. What started as a modest neighborhood shop has evolved into a cornerstone of the regional construction industry.
              </p>
              <p>
                For over 20 years, we have stood by our commitment to reliability. We understand that every nail, every beam, and every drop of paint contributes to someone's dream home or a business's new beginning.
              </p>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden shadow-xl aspect-video lg:aspect-square bg-slate-200">
            <img 
              alt="Founder working" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMtWpsf0pR0k2rTdxxcZbq5EHq2yrTyaQZQfQynhWpRDfK_6KUki3MQyNqhub9sLhcx9U8SFrbOlt9wrtwdMPaYWnnIyqMGH69qMXZsI_QlfyUvKgIEwofCVLotxZGI-6euHHRZGprssrt97BxBhMDYRbRxJJaPCyLYMoFIlxxNRu9q2ArDf5aptSxN_yFdB6MMepPy3gHeXC7f3K7rK5bzke4mLPMA3j8Z7ya2Y6VNIN3S5fiqQ7nSTR6Kw4YkcVZHFsZnMV57Q"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="bg-primary/5 px-6 lg:px-40 py-20">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-6">
          <div className="bg-primary/20 p-4 rounded-full inline-flex items-center justify-center">
            <Rocket className="text-primary" size={40} />
          </div>
          <h2 className="text-slate-900 text-4xl font-black">Our Mission</h2>
          <p className="text-xl text-slate-700 leading-relaxed">
            "To empower builders, homeowners, and contractors with premium materials and unparalleled expertise, ensuring every construction project is built on a foundation of quality and integrity."
          </p>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="px-6 lg:px-40 py-20">
        <div className="flex flex-col gap-12">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-slate-900 text-4xl font-black mb-4">Why Choose Us?</h2>
            <p className="text-slate-600">Two decades of experience has taught us exactly what our clients need for success.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <ShieldCheck className="text-primary mb-4" size={40} />
              <h3 className="text-xl font-bold mb-3">Premium Quality</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                We stock only certified products from industry leaders. From heavy-duty hardware to designer paints, quality is never compromised.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <Users className="text-primary mb-4" size={40} />
              <h3 className="text-xl font-bold mb-3">Expert Advice</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Our team consists of veterans with decades of experience who can help you choose the right materials for any specific environment.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <Truck className="text-primary mb-4" size={40} />
              <h3 className="text-xl font-bold mb-3">On-Time Delivery</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Construction delays are costly. Our logistics network ensures your materials arrive exactly when you need them.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="px-6 lg:px-40 py-12 border-t border-slate-200">
        <div className="flex flex-col gap-8 opacity-60 grayscale hover:grayscale-0 transition-all">
          <p className="text-center font-bold text-slate-500 uppercase tracking-widest text-xs">Partnering with Industry Giants</p>
          <div className="flex flex-wrap justify-center gap-12 items-center">
            <span className="text-2xl font-black text-slate-400">BRITISH PAINTS</span>
            <span className="text-2xl font-black text-slate-400">ASIAN PAINTS</span>
            <span className="text-2xl font-black text-slate-400">TATA STEEL</span>
            <span className="text-2xl font-black text-slate-400">ULTRATECH</span>
            <span className="text-2xl font-black text-slate-400">BERGER</span>
          </div>
        </div>
      </section>
    </div>
  );
}
