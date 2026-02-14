import { Button } from "@/components/ui/button";

export function SelectRoomStep({ onNext }) {
  const rooms = [
    {
      name: "Deluxe Room",
      description:
        "Spacious modern room with AC, Wi-Fi, Smart TV and attached bathroom.",
      price: "₹ 3,500 / night",
    },
    {
      name: "Premium Executive Room",
      description:
        "Enhanced comfort with refined furnishings and extra space.",
      price: "₹ 4,200 / night",
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">

      {rooms.map((room, index) => (
        <div
          key={index}
          className="bg-white p-5 sm:p-6 rounded-xl sm:rounded-2xl shadow-sm hover:shadow-md transition-all duration-300"
        >
          <h2 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-4">
            {room.name}
          </h2>

          <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">
            {room.description}
          </p>

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-0">
            <span className="text-lg sm:text-xl font-medium text-gray-900">
              {room.price}
            </span>

            <Button
              onClick={onNext}
              className="w-full sm:w-auto rounded-full px-6 py-4"
            >
              Select
            </Button>
          </div>
        </div>
      ))}

    </div>
  );
}
