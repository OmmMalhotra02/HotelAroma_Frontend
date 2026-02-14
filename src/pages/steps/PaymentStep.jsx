import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

export function PaymentStep() {
  return (
    <div className="bg-white p-5 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl shadow-sm">

      <h2 className="text-xl sm:text-2xl font-serif font-medium mb-6 sm:mb-8">
        Payment Method
      </h2>

      <RadioGroup defaultValue="razorpay" className="space-y-4 sm:space-y-6">

        <div className="flex items-center space-x-3 border p-4 sm:p-5 rounded-xl hover:shadow-sm transition">
          <RadioGroupItem value="razorpay" id="r1" />
          <Label htmlFor="r1" className="cursor-pointer text-sm sm:text-base">
            Pay Online (UPI / Card / Net Banking)
          </Label>
        </div>

        <div className="flex items-center space-x-3 border p-4 sm:p-5 rounded-xl hover:shadow-sm transition">
          <RadioGroupItem value="hotel" id="r2" />
          <Label htmlFor="r2" className="cursor-pointer text-sm sm:text-base">
            Pay at Hotel (Cash / Card)
          </Label>
        </div>

      </RadioGroup>

      <div className="mt-6 sm:mt-8 text-xs sm:text-sm text-gray-500">
        By proceeding, you agree to the hotel’s booking and cancellation policy.
      </div>

      <div className="mt-6 sm:mt-10">
        <Button
          size="lg"
          className="w-full sm:w-auto rounded-full px-6 py-5"
        >
          Confirm Booking
        </Button>
      </div>

    </div>
  );
}
