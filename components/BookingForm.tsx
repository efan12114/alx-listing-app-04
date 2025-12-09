const BookingForm = () => {
  return (
    <div className="bg-white p-6 shadow-md rounded-lg">
      <h2 className="text-xl font-semibold mb-4">Contact Detail</h2>
      <form>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 mb-1">First Name</label>
            <input 
              type="text" 
              placeholder="Enter your first name" 
              className="border border-gray-300 p-3 w-full rounded-md"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-1">Last Name</label>
            <input 
              type="text" 
              placeholder="Enter your last name" 
              className="border border-gray-300 p-3 w-full rounded-md"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-gray-700 mb-1">Email</label>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="border border-gray-300 p-3 w-full rounded-md"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-1">Phone Number</label>
            <input 
              type="text" 
              placeholder="Enter your phone number" 
              className="border border-gray-300 p-3 w-full rounded-md"
            />
          </div>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;

{/* Payment Information */}
<h2 className="text-xl font-semibold mt-8 mb-4">Pay with</h2>
<div className="mt-2">
  <label className="block text-gray-700 mb-1">Card Number</label>
  <input
    type="text"
    placeholder="1234 5678 9012 3456"
    className="border border-gray-300 p-3 w-full rounded-md"
  />
</div>

<div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
  <div>
    <label className="block text-gray-700 mb-1">Expiration Date</label>
    <input
      type="text"
      placeholder="MM/YY"
      className="border border-gray-300 p-3 w-full rounded-md"
    />
  </div>
  <div>
    <label className="block text-gray-700 mb-1">CVV</label>
    <input
      type="text"
      placeholder="123"
      className="border border-gray-300 p-3 w-full rounded-md"
    />
  </div>
</div>

{/* Billing Address */}
<h2 className="text-xl font-semibold mt-8 mb-4">Billing Address</h2>
<div className="mt-2">
  <label className="block text-gray-700 mb-1">Street Address</label>
  <input
    type="text"
    placeholder="Enter street address"
    className="border border-gray-300 p-3 w-full rounded-md"
  />
</div>

<div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
  <div>
    <label className="block text-gray-700 mb-1">City</label>
    <input
      type="text"
      placeholder="Enter city"
      className="border border-gray-300 p-3 w-full rounded-md"
    />
  </div>
  <div>
    <label className="block text-gray-700 mb-1">State</label>
    <input
      type="text"
      placeholder="Enter state"
      className="border border-gray-300 p-3 w-full rounded-md"
    />
  </div>
</div>

<div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
  <div>
    <label className="block text-gray-700 mb-1">Zip Code</label>
    <input
      type="text"
      placeholder="Enter zip code"
      className="border border-gray-300 p-3 w-full rounded-md"
    />
  </div>
  <div>
    <label className="block text-gray-700 mb-1">Country</label>
    <select className="border border-gray-300 p-3 w-full rounded-md">
      <option value="">Select country</option>
      <option value="US">United States</option>
      <option value="UK">United Kingdom</option>
      <option value="CA">Canada</option>
      <option value="AU">Australia</option>
      <option value="DE">Germany</option>
    </select>
  </div>
</div>

<button
  type="submit"
  className="mt-8 bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-md w-full font-semibold text-lg transition duration-300"
>
  Confirm & Pay
</button>
