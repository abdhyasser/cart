import {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { resetNewPassword } from '../api/authApi.jsx';

export default function ResetnewPassword() {
    const navigate=useNavigate()
     const [formData, setFormData] = useState({
        email: "",
        newPassword: "",
      });
    
      const [loading, setLoading] = useState(false);
      const [error, setError] = useState("");
       const [success, setSuccess] = useState("");
       function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e){
    e.preventDefault();
    setLoading(true)
    setError("")
    setSuccess("")
    try {
    await resetNewPassword(formData);
      navigate("/login")
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-green-100 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Reset Password
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          Enter your email and new password
        </p>

        {error && (
          <div className="mb-4 text-red-700 bg-red-100 border border-red-300 p-3 rounded-lg text-center">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-4 text-green-700 bg-green-100 border border-green-300 p-3 rounded-lg text-center">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />

          <input
            type="password"
            name="newPassword"
            placeholder="New Password"
            value={formData.newPassword}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition disabled:bg-gray-400"
          >
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </form>
      </div>
    </div>
  );
}
