import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { cashOrder, checkoutSession ,} from './../api/orders/orders';
export default function Checkout() {
   const { id: cartId } = useParams()

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    details: "",
    phone: "",
    city: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  function handleChange(e) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function validate() {
    const { details, phone, city } = formData;
    if (!details.trim() || !phone.trim() || !city.trim()) {
      setError("Please fill in all fields.");
      return false;
    }
    if (!/^[0-9+]{10,15}$/.test(phone.trim())) {
      setError("Please enter a valid phone number.");
      return false;
    }
    setError(null);
    return true;
  }

  async function handleCashOrder() {
    if (!validate()) return;
    try {
      setLoading(true);
      await cashOrder(cartId, formData);
      navigate("/allorders");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  async function handleOnlinePayment() {
  if (!validate()) return;
  try {
    setLoading(true);
    const response = await checkoutSession(cartId, formData);
    console.log("Full response:", response); // شوف الـ structure

    const url = response?.data?.session?.url || response?.session?.url;
    if (url) {
      window.location.href = url;
    } else {
      setError("Could not get payment URL.");
    }
  } catch (err) {
    console.error(err);
    setError(err.response?.data?.message || "Something went wrong.");
  } finally {
    setLoading(false);
  }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Shipping Details
        </h2>

        {error && (
          <div className="mb-4 bg-red-50 text-red-600 text-sm px-4 py-3 rounded-md border border-red-200">
            {error}
          </div>
        )}

        <div className="mb-4">
          <label
            className="block text-gray-700 font-semibold mb-1"
            htmlFor="details"
          >
            Address
          </label>
          <input
            type="text"
            id="details"
            name="details"
            value={formData.details}
            onChange={handleChange}
            placeholder="Enter your address"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="mb-4">
          <label
            className="block text-gray-700 font-semibold mb-1"
            htmlFor="phone"
          >
            Phone
          </label>
          <input
            type="text"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="mb-6">
          <label
            className="block text-gray-700 font-semibold mb-1"
            htmlFor="city"
          >
            City
          </label>
          <input
            type="text"
            id="city"
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="Enter your city"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="flex gap-4">
          <button
            onClick={handleCashOrder}
            disabled={loading}
            className="flex-1 bg-green-500 hover:bg-green-600 disabled:opacity-50 text-white font-bold py-2 px-4 rounded transition-colors"
          >
            {loading ? "Processing..." : "Cash"}
          </button>
          <button
            onClick={handleOnlinePayment}
            disabled={loading}
            className="flex-1 bg-blue-500 hover:bg-blue-600 disabled:opacity-50 text-white font-bold py-2 px-4 rounded transition-colors"
          >
            {loading ? "Processing..." : "Order"}
          </button>
        </div>
      </div>
    </div>
  );
}