import { useState } from "react";
import { supabase } from "../lib/supabase";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const register = async () => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });
    if (error) alert(error.message);
    else {
      alert("Registered successfully");
      navigate("/");
    }
  };

  return (
    <div className="h-screen flex justify-center items-center">
      <div className="w-96 p-6 shadow bg-white rounded">
        <h2 className="text-2xl font-bold mb-4">Register</h2>

        <input className="input" placeholder="Email"
          onChange={(e) => setEmail(e.target.value)} />

        <input className="input mt-2" type="password" placeholder="Password"
          onChange={(e) => setPassword(e.target.value)} />

        <button className="btn mt-4 w-full" onClick={register}>
          Register
        </button>
      </div>
    </div>
  );
}
