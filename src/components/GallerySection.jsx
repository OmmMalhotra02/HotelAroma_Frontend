import { useState, useEffect } from "react";
import { X } from "lucide-react";

import room1 from "../assets/room/room_1.jpeg";
import room2 from "../assets/room/room_3.jpeg";
import wadrobe from "../assets/room/wadrobe1.jpeg";
import bathroom from "../assets/room/bathroom_1.jpeg";
import waitingArea from "../assets/waiting_area.jpeg";
import lobby from "../assets/new_lobby.jpeg";
import reception_updated from "../assets/new_reception.jpeg";

export function GallerySection() {
  const images = [
    { src: room2, category: "Rooms" },
    { src: wadrobe, category: "Rooms" },
    { src: bathroom, category: "Bathroom" },
    { src: lobby, category: "Corridor" },
    { src: reception_updated, category: "Reception" },
    { src: waitingArea, category: "Exterior" },
  ];

  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [selectedImage]);

  return (
    <section className="py-14 sm:py-16 md:py-24 bg-neutral-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-medium text-gray-900">
            Gallery
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mt-3 sm:mt-4 max-w-2xl mx-auto">
            A glimpse into the comfort and elegance of Aroma Inn.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-xl sm:rounded-2xl cursor-pointer group"
              onClick={() => setSelectedImage(image.src)}
            >
              <img
                src={image.src}
                alt={image.category}
                className="w-full h-56 sm:h-64 md:h-72 object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-all duration-300" />
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 px-4 animate-fadeIn">

          <button
            className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white bg-white/10 backdrop-blur-sm p-2 rounded-full hover:bg-white/20 transition"
            onClick={() => setSelectedImage(null)}
          >
            <X size={24} />
          </button>

          <img
            src={selectedImage}
            alt="Preview"
            className="max-h-[85vh] max-w-[95vw] sm:max-w-[90vw] object-contain rounded-lg sm:rounded-xl"
          />
        </div>
      )}
    </section>
  );
}
