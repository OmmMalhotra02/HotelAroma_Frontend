import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Wifi,
  Tv,
  BedDouble,
  Bath,
  Wind,
} from "lucide-react";
import room1 from "../assets/room/room_1.jpeg"
import room2 from "../assets/room/room_3.jpeg"
import wadrobe from "../assets/room/wadrobe1.jpeg"
import bathroom from "../assets/room/bathroom_1.jpeg"
import shower from "../assets/room/shower.jpeg"

/* -------- Simple Auto Carousel -------- */

function RoomCarousel({ images }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative w-full h-64 sm:h-80 md:h-105 overflow-hidden rounded-t-2xl">
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt="Room"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}

export function RoomsSection() {
  const rooms = [
    {
      name: "Superior Room",
      description:
        "Spacious interiors with elegant design, perfect for business and family stays.",
      images: [room1, room2, bathroom, shower, wadrobe],
    },
  ];

  return (
    <section className="py-14 sm:py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-medium text-gray-900">
            Our Rooms
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mt-3 sm:mt-4 max-w-2xl mx-auto">
            Designed for comfort, crafted for relaxation.
          </p>
        </div>

        <div className="space-y-10 sm:space-y-16">
          {rooms.map((room, index) => (
            <Card
              key={index}
              className="border-0 shadow-md rounded-2xl overflow-hidden"
            >
              <CardContent className="p-0">

                <RoomCarousel images={room.images} />

                <div className="p-6 sm:p-8">

                  <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3 sm:mb-4">
                    {room.name}
                  </h3>

                  <p className="text-sm sm:text-base text-gray-600 mb-6 max-w-3xl">
                    {room.description}
                  </p>

                  <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-4 sm:gap-6 text-gray-700 mb-8 text-sm">
                    <div className="flex items-center gap-2">
                      <Wind size={18} />
                      Air Conditioning
                    </div>

                    <div className="flex items-center gap-2">
                      <Wifi size={18} />
                      Free Wi-Fi
                    </div>

                    <div className="flex items-center gap-2">
                      <Tv size={18} />
                      Smart TV
                    </div>

                    <div className="flex items-center gap-2">
                      <BedDouble size={18} />
                      Comfortable Bedding
                    </div>

                    <div className="flex items-center gap-2">
                      <Bath size={18} />
                      Attached Bathroom
                    </div>
                  </div>

                  <Button className="w-full sm:w-auto rounded-full px-6 py-5 text-sm">
                    Book This Room
                  </Button>

                </div>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
}

