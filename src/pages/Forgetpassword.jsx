import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { confirmEmail } from "../api/authApi.jsx";

export default function ForgetPassword() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handlingchange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await confirmEmail(formData);
      navigate("/resetpassword", {
        state: { email: formData.email },
      });

    } catch {
      setError("Email not found or something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Confirm Email
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          Enter your email to receive a reset code
        </p>

        {error && (
          <div className="mb-4 text-sm text-red-700 bg-red-100 p-3 rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            name="email"
            onChange={handlingchange}
            value={formData.email}
            placeholder="example@email.com"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition disabled:bg-gray-400"
          >
            {loading ? "Sending..." : "Confirm Email"}
          </button>
        </form>
      </div>
    </div>
  );
}
