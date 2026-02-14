import { Button } from "@/components/ui/button";

export function BookingCTA() {
  return (
    <section className="py-14 sm:py-16 md:py-20 bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-medium mb-4 sm:mb-6 leading-snug">
          Ready for a comfortable stay in Moradabad?
        </h2>

        <p className="text-sm sm:text-base text-gray-300 mb-8 sm:mb-10 max-w-2xl mx-auto">
          Experience thoughtfully designed rooms and attentive service 
          at Hotel Aroma Inn.
        </p>

        <Button
          size="lg"
          className="w-full sm:w-auto rounded-full px-6 sm:px-8 py-5 sm:py-6 text-sm font-medium bg-white text-gray-900 hover:bg-gray-200 transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          Check Availability
        </Button>

      </div>
    </section>
  );
}
