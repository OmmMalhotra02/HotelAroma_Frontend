import { Card, CardContent } from "@/components/ui/card";
import {
  BedDouble,
  MapPin,
  Sparkles,
  Bell,
  Car,
  ShieldCheck,
} from "lucide-react";

export function WhyAromaSection() {
  const features = [
    {
      icon: BedDouble,
      title: "Premium Spacious Rooms",
      description:
        "Thoughtfully designed interiors with modern comfort and elegant finishes.",
    },
    {
      icon: MapPin,
      title: "Central Moradabad Location",
      description:
        "Conveniently located with easy access to markets and transport hubs.",
    },
    {
      icon: Sparkles,
      title: "Spotless Hygiene",
      description:
        "Daily housekeeping and high cleanliness standards for a worry-free stay.",
    },
    {
      icon: Bell,
      title: "Attentive Service",
      description:
        "Prompt and courteous assistance whenever you need it.",
    },
    {
      icon: Car,
      title: "Easy Accessibility",
      description:
        "Smooth connectivity for business travelers and families alike.",
    },
    {
      icon: ShieldCheck,
      title: "Safe & Secure Stay",
      description:
        "Secure premises ensuring comfort and peace of mind.",
    },
  ];

  return (
    <section className="py-14 sm:py-16 md:py-20 bg-neutral-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-medium text-gray-900">
            Why Choose Aroma Inn
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mt-3 sm:mt-4 max-w-2xl mx-auto">
            A thoughtfully crafted stay experience in the heart of Moradabad.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mt-10 sm:mt-12">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <Card
                key={index}
                className="
                  rounded-xl sm:rounded-2xl 
                  shadow-sm 
                  hover:shadow-lg 
                  transition-all duration-300 
                  border-0 
                  bg-white
                  hover:-translate-y-1
                "
              >
                <CardContent className="p-5 sm:p-6">

                  <div className="mb-4 text-[#ad8b3a]">
                    <Icon size={26} className="sm:w-7 sm:h-7" />
                  </div>

                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>

                </CardContent>
              </Card>
            );
          })}

        </div>
      </div>
    </section>
  );
}
