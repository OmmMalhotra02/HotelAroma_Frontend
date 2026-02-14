import { MapPin, Train, Store, Car } from "lucide-react";

export function LocationSection() {
  return (
    <section className="py-14 sm:py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">

          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-medium text-gray-900 mb-4 sm:mb-6 leading-snug">
              Prime Location in Moradabad
            </h2>

            <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8 max-w-md">
              Conveniently situated for both business and leisure travelers,
              with seamless access to the city's key areas.
            </p>

            <div className="space-y-4 sm:space-y-5 text-sm sm:text-base text-gray-700">

              <div className="flex items-center gap-3">
                <Train size={20} className="shrink-0" />
                <span>Near Railway Station</span>
              </div>

              <div className="flex items-center gap-3">
                <Store size={20} className="shrink-0" />
                <span>Close to Main Market</span>
              </div>

              <div className="flex items-center gap-3">
                <Car size={20} className="shrink-0" />
                <span>Easy Cab & Transport Access</span>
              </div>

            </div>

            <div className="mt-6 sm:mt-8 flex items-start gap-3 text-sm sm:text-base text-gray-600 leading-relaxed">
              <MapPin size={20} className="mt-1 shrink-0" />
              <p>
                Hotel Aroma Inn, C1 Archana Raj Plaza, Delhi Road,
                Moradabad, Uttar Pradesh, India
              </p>
            </div>
          </div>

          <div className="rounded-xl sm:rounded-2xl overflow-hidden shadow-md">
            <iframe
              title="Hotel Location"
              src="https://www.google.com/maps/embed?pb=YOUR_GOOGLE_MAP_EMBED_LINK"
              allowFullScreen
              loading="lazy"
              className="w-full h-64 sm:h-80 md:h-87.5 border-0"
            ></iframe>
          </div>

        </div>

      </div>
    </section>
  );
}
