import { Search, ChevronDown, Truck, Paintbrush, Construction, Mail } from "lucide-react";
import { useState } from "react";

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState("");

  const faqCategories = [
    {
      title: "Ordering & Delivery",
      icon: <Truck className="text-primary" size={20} />,
      questions: [
        {
          q: "How long does delivery take?",
          a: "Delivery typically takes 2-4 business days within the local area. For orders outside our standard zone, it may take up to 7 business days depending on your location and the weight of the items."
        },
        {
          q: "What are the delivery charges?",
          a: "We offer free delivery for orders over $500. For orders below this amount, a flat rate of $25 is applied for local deliveries. Bulk orders (over 500kg) may require special quotation."
        },
        {
          q: "Can I track my order status?",
          a: "Yes! Once your order is dispatched, you will receive an SMS and email with a tracking link. You can also view your order history and status by logging into your account dashboard."
        }
      ]
    },
    {
      title: "Products & Brands",
      icon: <Paintbrush className="text-primary" size={20} />,
      questions: [
        {
          q: "Which paint brands do you stock?",
          a: "We are authorized dealers for Asian Paints, Berger, Nerolac, and Dulux. We stock a complete range of interior, exterior, and specialized industrial coatings."
        },
        {
          q: "Do you offer custom color mixing?",
          a: "Absolutely! Our in-store computerized tinting machines can match any color sample you bring. We can mix over 10,000 shades instantly while you wait."
        },
        {
          q: "Are your hardware tools covered by warranty?",
          a: "All power tools come with a standard 1-year manufacturer warranty. Hand tools are covered against manufacturing defects. Please keep your original invoice."
        }
      ]
    },
    {
      title: "Services",
      icon: <Construction className="text-primary" size={20} />,
      questions: [
        {
          q: "Do you provide professional painting services?",
          a: "Yes, we have a network of certified professional painters. We offer end-to-end painting solutions including wall inspection, site preparation, and cleanup."
        },
        {
          q: "Can someone help with site measurement?",
          a: "We offer free site visits for material estimation within city limits. Our technicians will measure your space and provide a detailed quote."
        }
      ]
    }
  ];

  return (
    <div className="flex flex-col items-center px-6 md:px-20 lg:px-40 py-12">
      <div className="max-w-[960px] w-full">
        <div className="flex flex-col gap-4 mb-10 text-center md:text-left">
          <h1 className="text-slate-900 text-4xl md:text-5xl font-black leading-tight tracking-tight">How can we help you?</h1>
          <p className="text-slate-600 text-lg font-normal max-w-2xl">Search our knowledge base for answers regarding our premium paints, hardware tools, and delivery services.</p>
        </div>

        <div className="w-full mb-12">
          <div className="relative flex flex-col w-full group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
              <Search size={24} />
            </div>
            <input 
              className="form-input block w-full pl-12 pr-4 py-4 rounded-xl border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-primary focus:border-primary placeholder:text-slate-400 text-base" 
              placeholder="Search for questions, keywords, or topics..." 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {faqCategories.map((category, catIndex) => (
          <section key={catIndex} className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-primary/10 p-2 rounded-lg">
                {category.icon}
              </div>
              <h2 className="text-slate-900 text-2xl font-bold">{category.title}</h2>
            </div>
            <div className="space-y-3">
              {category.questions.map((item, qIndex) => (
                <details key={qIndex} className="group bg-white rounded-xl border border-slate-200 overflow-hidden">
                  <summary className="flex cursor-pointer items-center justify-between p-5 text-slate-900 font-semibold list-none">
                    <span>{item.q}</span>
                    <ChevronDown className="transition-transform duration-300 group-open:rotate-180" size={20} />
                  </summary>
                  <div className="px-5 pb-5 text-slate-600 text-sm leading-relaxed">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}

        {/* Contact CTA */}
        <div className="mt-16 bg-primary/10 border border-primary/20 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-slate-900 text-xl font-bold mb-2">Still have questions?</h3>
            <p className="text-slate-600">Our support team is available Mon-Sat, 9:00 AM - 7:00 PM.</p>
          </div>
          <button className="px-6 py-3 bg-primary text-white font-bold rounded-xl hover:bg-opacity-90 transition-all flex items-center gap-2">
            <Mail size={20} />
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
}
