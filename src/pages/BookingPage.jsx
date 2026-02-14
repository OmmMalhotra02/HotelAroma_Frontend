import { useState } from "react";
import { SelectRoomStep } from "./steps/SelectRoomStep";
import { GuestDetailsStep } from "./steps/GuestDetailsStep";
import { PaymentStep } from "./steps/PaymentStep";

export function BookingPage() {
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-screen bg-neutral-50">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">

        <div className="text-center mb-8 sm:mb-10">
          <h1 className="text-3xl sm:text-4xl font-serif font-medium text-gray-900">
            Plan Your Stay
          </h1>
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8 mb-10 sm:mb-12">
          {[1, 2, 3].map((num) => (
            <div
              key={num}
              className={`flex items-center gap-2 ${step === num ? "text-black" : "text-gray-400"}`}
            >
              <div
                className={`w-8 h-8 flex items-center justify-center rounded-full border ${step === num
                  ? "bg-black text-white border-black"
                  : "border-gray-300"
                }`}
              >
                {num}
              </div>
              <span className="text-xs sm:text-sm">
                {num === 1 && "Select Room"}
                {num === 2 && "Guest Details"}
                {num === 3 && "Payment"}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10">

          <div className="lg:col-span-2 space-y-6 sm:space-y-8">
            {step === 1 && <SelectRoomStep onNext={() => setStep(2)} />}
            {step === 2 && <GuestDetailsStep onNext={() => setStep(3)} />}
            {step === 3 && <PaymentStep />}
          </div>

          <div className="bg-white p-5 sm:p-6 rounded-xl sm:rounded-2xl shadow-sm lg:h-fit sticky top-6 lg:top-24">
            <h3 className="text-lg font-semibold mb-4">Your Stay</h3>

            <div className="text-sm text-gray-600 space-y-2">
              <p>Room: Not selected</p>
              <p>Check-in: --</p>
              <p>Check-out: --</p>
              <p>Guests: 1 Adult</p>
            </div>

            <div className="border-t mt-4 pt-4">
              <p className="flex justify-between text-sm font-medium text-gray-900">
                <span>Total Amount</span>
                <span>₹ 0.00</span>
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
