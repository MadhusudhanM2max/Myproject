import { supabase } from "../lib/supabase"
import { useNavigate } from "react-router-dom"

export default function RoleSelect() {
  const navigate = useNavigate()

  const saveRole = async (role: "advertiser" | "publisher") => {
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      alert("User not logged in")
      return
    }

    const { error } = await supabase.from("profiles").insert({
      user_id: user.id,
      role,
    })

    if (error) {
      alert(error.message)
    } else {
      navigate("/dashboard")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow w-full max-w-md text-center">
        <h2 className="text-2xl font-bold text-indigo-600">
          Select Your Role
        </h2>

        <div className="mt-6 space-y-4">
          <button
            onClick={() => saveRole("advertiser")}
            className="w-full p-3 border rounded-lg hover:bg-indigo-50"
          >
            Advertiser
          </button>

          <button
            onClick={() => saveRole("publisher")}
            className="w-full p-3 border rounded-lg hover:bg-indigo-50"
          >
            Publisher
          </button>
        </div>
      </div>
    </div>
  )
}

