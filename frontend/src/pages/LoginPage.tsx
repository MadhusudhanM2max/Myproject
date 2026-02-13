import { useState } from "react";
import { supabase } from "../lib/supabase";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const login = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      alert("Login failed: " + error.message);
      return;
    }

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
      
      {/* Card Animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md px-6"
      >
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          
          {/* Header */}
          <h1 className="text-3xl font-bold text-gray-800 text-center">
            Welcome Back 👋
          </h1>

          <p className="text-gray-500 text-center mt-2 mb-8">
            Login to your AdsTex dashboard
          </p>

          {/* Email */}
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="
              w-full
              px-4
              py-3
              mb-4
              rounded-lg
              border
              border-gray-300
              focus:border-purple-500
              focus:ring-2
              focus:ring-purple-200
              outline-none
              transition
            "
          />

          {/* Password */}
          <div className="relative mb-6">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="
                w-full
                px-4
                py-3
                rounded-lg
                border
                border-gray-300
                focus:border-purple-500
                focus:ring-2
                focus:ring-purple-200
                outline-none
                transition
              "
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {/* Button */}
          <button
            onClick={login}
            disabled={loading}
            className="
              w-full
              py-3
              rounded-lg
              font-semibold
              text-white
              bg-gradient-to-r
              from-purple-600
              to-indigo-600
              hover:from-purple-700
              hover:to-indigo-700
              transition
              shadow-lg
              disabled:opacity-70
            "
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
