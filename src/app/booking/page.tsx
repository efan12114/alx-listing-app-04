import BookingForm from "@/components/booking/BookingForm";

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-8">
      <BookingForm />
    </div>
  );
}

import BookingForm from "@/components/booking/BookingForm";
import OrderSummary from "@/components/booking/OrderSummary";
import CancellationPolicy from "@/components/booking/CancellationPolicy";

export default function BookingPage() {
  const bookingDetails = {
    propertyName: "Villa Arrecife Beach House",
    price: 2500,
    bookingFee: 65,
    totalNights: 3,
    startDate: "24 August 2024",
  };

import BookingForm from "@/components/booking/BookingForm";
import OrderSummary from "@/components/booking/OrderSummary";
import CancellationPolicy from "@/components/booking/CancellationPolicy";

export default function BookingPage() {
  const bookingDetails = {
    propertyName: "Villa Arrecife Beach House",
    price: 2500,
    bookingFee: 65,
    totalNights: 3,
    startDate: "24 August 2024",
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 lg:grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <BookingForm />
          <CancellationPolicy />
        <div className="lg:col-span-1 space-y-6">
  <OrderSummary bookingDetails={bookingDetails} />

  {/* Secure Payment Info */}
  { <div className="bg-white p-6 shadow-md rounded-lg">
    <div className="flex items-center justify-between mb-4">
      <h3 className="font-semibold text-gray-800">Secure Payment</h3>
      <div className="flex space-x-2">
        <div className="w-10 h-6 bg-blue-500 rounded"></div>
        <div className="w-10 h-6 bg-yellow-500 rounded"></div>
        <div className="w-10 h-6 bg-red-500 rounded"></div>
        <div className="w-10 h-6 bg-blue-300 rounded"></div>
      </div>
    </div>
    <p className="text-sm text-gray-600">
      Your payment information is encrypted and

  
}

{/* Footer */}
<div className="mt-12 pt-8 border-t border-gray-200">
  <div className="flex flex-col md:flex-row justify-between items-center">
    <div className="text-sm text-gray-600 mb-4 md:mb-0">
      © 2024 Villa Booking App. All rights reserved.
    </div>
    <div className="flex space-x-6">
      <a href="#" className="text-sm text-gray-600 hover:text-green-600">Privacy Policy</a>
      <a href="#" className="text-sm text-gray-600 hover:text-green-600">Terms of Service</a>
      <a href="#" className="text-sm text-gray-600 hover:text-green-600">Cookie Policy</a>
      <a href="#" className="text-sm text-gray-600 hover:text-green-600">Help Center</a>
    </div>
  </div>
</div>
