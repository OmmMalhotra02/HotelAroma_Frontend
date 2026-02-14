import { Wifi, Zap, Car, Bell, Sparkles } from "lucide-react";

export function AmenitiesSection() {
  const amenities = [
    { icon: Wifi, label: "Free Wi-Fi" },
    { icon: Zap, label: "Power Backup" },
    { icon: Car, label: "Parking Assistance" },
    { icon: Bell, label: "Room Service" },
    { icon: Sparkles, label: "Daily Housekeeping" },
  ];

  return (
    <section className="py-14 sm:py-16 md:py-20 bg-neutral-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-10 sm:mb-12 md:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-medium text-gray-900">
            Essential Amenities
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mt-3 sm:mt-4 max-w-xl mx-auto px-2">
            Everything you need for a comfortable and seamless stay.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-y-8 sm:gap-y-10 gap-x-6 sm:gap-x-8 text-center">
          {amenities.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center justify-center space-y-2 sm:space-y-3"
              >
                <div className="bg-white rounded-full p-3 sm:p-4 shadow-sm transition hover:shadow-md">
                  <Icon
                    size={20}
                    className="text-gray-800 sm:w-6 sm:h-6"
                  />
                </div>

                <span className="text-xs sm:text-sm text-gray-700 font-medium">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
