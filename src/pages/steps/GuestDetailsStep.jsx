import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function GuestDetailsStep({ onNext }) {
  return (
    <div className="bg-white p-5 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl shadow-sm">

      <h2 className="text-xl sm:text-2xl font-serif font-medium mb-6 sm:mb-8">
        Guest Details
      </h2>

      <div className="space-y-5 sm:space-y-6">

        <div className="space-y-2">
          <Label>Full Name</Label>
          <Input placeholder="Enter your full name" />
        </div>

        <div className="space-y-2">
          <Label>Email Address</Label>
          <Input type="email" placeholder="you@example.com" />
        </div>

        <div className="space-y-2">
          <Label>Phone Number</Label>
          <Input type="tel" placeholder="+91 9XXXXXXXXX" />
        </div>

        <div className="space-y-2">
          <Label>Address (Optional)</Label>
          <Textarea
            placeholder="Enter your address"
            className="min-h-22.5"
          />
        </div>

        <div className="space-y-2">
          <Label>Special Requests (Optional)</Label>
          <Textarea
            placeholder="Any preferences or requests?"
            className="min-h-22.5"
          />
        </div>

      </div>

      <div className="mt-8 sm:mt-10">
        <Button
          size="lg"
          onClick={onNext}
          className="w-full sm:w-auto rounded-full px-6 py-5"
        >
          Continue to Payment
        </Button>
      </div>

    </div>
  );
}
