import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from "lucide-react";

export default function Contact() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <div className="px-6 md:px-20 py-12 md:py-20 bg-gradient-to-br from-primary/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-slate-900 text-4xl md:text-6xl font-black leading-tight tracking-tight mb-4">
            Contact <span className="text-primary">Us</span>
          </h1>
          <p className="text-slate-600 text-lg md:text-xl max-w-2xl leading-relaxed">
            Have a question about our products or need a custom paint mix? We're here to help you build and beautify your space.
          </p>
        </div>
      </div>

      <div className="px-6 md:px-20 py-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form Side */}
          <div className="flex flex-col gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Mail className="text-primary" size={24} />
                Send us a Message
              </h2>
              <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700">Full Name</label>
                    <input 
                      className="rounded-lg border-slate-200 bg-slate-50 focus:ring-primary focus:border-primary p-3" 
                      placeholder="John Doe" 
                      type="text"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700">Email Address</label>
                    <input 
                      className="rounded-lg border-slate-200 bg-slate-50 focus:ring-primary focus:border-primary p-3" 
                      placeholder="john@example.com" 
                      type="email"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-slate-700">Subject</label>
                  <input 
                    className="rounded-lg border-slate-200 bg-slate-50 focus:ring-primary focus:border-primary p-3" 
                    placeholder="Inquiry about exterior paints" 
                    type="text"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-slate-700">Message</label>
                  <textarea 
                    className="rounded-lg border-slate-200 bg-slate-50 focus:ring-primary focus:border-primary p-3" 
                    placeholder="How can we help you today?" 
                    rows={4}
                  ></textarea>
                </div>
                <button className="bg-primary text-white font-bold py-4 rounded-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
                  <Send size={18} />
                  Send Email Request
                </button>
              </form>
            </div>
            
            <div className="flex flex-col gap-4">
              <p className="font-bold text-slate-700">Prefer instant messaging?</p>
              <a 
                href="#" 
                className="flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-lg transition-all shadow-lg shadow-green-600/20"
              >
                <MessageSquare size={24} />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Company Details & Map Side */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-6">
              <h2 className="text-2xl font-bold">Contact Details</h2>
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Our Showroom</h3>
                  <p className="text-slate-600">12, Business Plaza, Opp. City Center,<br/>CG Road, Ahmedabad, Gujarat 380009</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Call Us</h3>
                  <p className="text-slate-600 font-medium">+91 79 1234 5678</p>
                  <p className="text-slate-600 font-medium">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Business Hours</h3>
                  <p className="text-slate-600">Mon - Sat: 9:00 AM - 8:00 PM</p>
                  <p className="text-slate-600">Sun: 10:00 AM - 1:00 PM</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-80 rounded-xl overflow-hidden border border-slate-200 shadow-sm relative group">
              <img 
                alt="Map location" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAMds5ZrqKJwlOM1M8CXtquZU8CHLgOLkzU-pqp_1D1SNsIHZCYhqvSgEsS4r4LcIn_GYo8LMpfVVR4YbF451oflIXXymMRdZ23rvqRHcqF3AaIcpJHUu9UfkzJJDzW3qKBDwDjocV8xxdxYyvdmSqxfeUCaFvqvG_AZSqaDe2VHfeObhS9jqPKEUpOB4ugf_DIcdgruSLnMUn3qqYCocZfcqQpcTliTks3yk1B1Hedp3blPE-dnCIgmRfLloBKxBXh5rjZZZy-g"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors pointer-events-none"></div>
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm p-4 rounded-lg shadow-lg border border-white/20">
                <p className="text-xs font-bold uppercase tracking-wider text-primary mb-1">Find us here</p>
                <p className="text-sm font-medium">Ahmedabad, Gujarat, India</p>
                <a href="https://maps.google.com" target="_blank" className="text-xs text-primary underline mt-1 inline-block">Open in Google Maps</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
