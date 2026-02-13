import { supabase } from "../lib/supabase";

export default function RoleSelect() {
  const saveRole = async (role: string) => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) return;

    await supabase.from("profiles").insert({
      id: data.user.id,
      role,
    });

    alert(`${role} role saved`);
  };

  return (
    <div className="h-screen flex justify-center items-center gap-6">
      <button className="btn" onClick={() => saveRole("publisher")}>
        Publisher
      </button>
      <button className="btn" onClick={() => saveRole("advertiser")}>
        Advertiser
      </button>
    </div>
  );
}
