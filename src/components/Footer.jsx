import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300 pt-12 sm:pt-14 md:pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 sm:gap-12">

          <div>
            <h3 className="text-lg sm:text-xl font-serif text-white mb-4">
              Hotel Aroma Inn
            </h3>

            <div className="flex items-start gap-3 text-sm leading-relaxed mb-4">
              <MapPin size={18} className="mt-1 shrink-0" />
              <p>
                Hotel Aroma Inn, C1 Archana Raj Plaza, Delhi Road,
                Moradabad, Uttar Pradesh, India
              </p>
            </div>

            <a
              href="https://url-shortener.me/CNPI"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-400 hover:text-white transition inline-block"
            >
              View on Google Maps
            </a>
          </div>

          <div>
            <h3 className="text-white font-medium mb-4">
              Contact
            </h3>

            <div className="space-y-4 text-sm">

              <a
                href="tel:+917454839109"
                className="flex items-center gap-3 hover:text-white transition"
              >
                <Phone size={18} className="shrink-0" />
                +91 7454839109
              </a>

              <a
                href="mailto:hotelaromainn@gmail.com"
                className="flex items-center gap-3 hover:text-white transition break-all"
              >
                <Mail size={18} className="shrink-0" />
                hotelaromainn@gmail.com
              </a>

              <a
                href="https://wa.me/917454839109"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-white transition"
              >
                <MessageCircle size={18} className="shrink-0" />
                Chat on WhatsApp
              </a>

            </div>
          </div>

          <div>
            <h3 className="text-white font-medium mb-4">
              Policies
            </h3>

            <div className="space-y-3 text-sm">
              <a href="#" className="block hover:text-white transition">
                Privacy Policy
              </a>

              <a href="#" className="block hover:text-white transition">
                Terms & Conditions
              </a>

              <a href="#" className="block hover:text-white transition">
                Cancellation Policy
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-800 mt-10 sm:mt-12 pt-6 text-center text-xs sm:text-sm text-gray-500">
          © {new Date().getFullYear()} Hotel Aroma Inn. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
