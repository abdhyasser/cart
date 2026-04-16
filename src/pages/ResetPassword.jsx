import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { resetPassword } from "../api/authApi.jsx";

export default function ResetPassword() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ resetCode: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    setFormData({
      ...formData,
      resetCode: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await resetPassword(formData);
      navigate("/resetnewPassword", {
        state: { resetCode: formData.resetCode },
      });
    } catch {
      setError("Invalid reset code or something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 pt-20">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">

        <h2 className="text-2xl font-bold text-center mb-2">
          Reset Password
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          Enter the reset code sent to your email
        </p>

        {error && (
          <div className="mb-4 text-red-600 bg-red-100 p-2 rounded text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="resetCode"
            placeholder="Enter reset code"
            value={formData.resetCode}
            onChange={handleChange}
            className="input text-center tracking-widest text-lg"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400"
          >
            {loading ? "Verifying..." : "Confirm Code"}
          </button>
        </form>

      </div>
    </div>
  );
}
