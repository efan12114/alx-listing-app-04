import { FC } from 'react';

interface BookingDetails {
  propertyName: string;
  price: number;
  bookingFee: number;
  totalNights: number;
  startDate: string;
}

interface OrderSummaryProps {
  bookingDetails: BookingDetails;
}

const OrderSummary: FC<OrderSummaryProps> = ({ bookingDetails }) => {
  const grandTotal = bookingDetails.price * bookingDetails.totalNights + bookingDetails.bookingFee;

  return (
    <div className="bg-white p-6 shadow-md rounded-lg">
      <h2 className="text-xl font-semibold mb-6">Order Summary</h2>
      <p className="text-gray-700 mb-2">{bookingDetails.propertyName}</p>
      <p className="text-gray-600 mb-2">
        {bookingDetails.startDate} • {bookingDetails.totalNights} night{bookingDetails.totalNights > 1 ? 's' : ''}
      </p>
      <div className="border-t border-gray-200 pt-4">
        <div className="flex justify-between mb-2">
          <span>Price</span>
          <span>${bookingDetails.price * bookingDetails.totalNights}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span>Booking Fee</span>
          <span>${bookingDetails.bookingFee}</span>
        </div>
        <div className="flex justify-between font-semibold pt-2 border-t border-gray-200">
          <span>Grand Total</span>
          <span>${grandTotal}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;


