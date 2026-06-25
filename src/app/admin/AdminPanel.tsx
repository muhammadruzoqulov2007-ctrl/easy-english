"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Crown, Users, Shield } from "lucide-react";

interface UserRecord {
  id: string;
  email: string;
  name: string;
  is_premium: boolean;
  created_at: string;
}

export default function AdminPanel({ users: initialUsers }: { users: UserRecord[] }) {
  const [users, setUsers] = useState(initialUsers);
  const [loading, setLoading] = useState<string | null>(null);
  const supabase = createClient();

  const togglePremium = async (userId: string, current: boolean) => {
    setLoading(userId);
    const { error } = await supabase
      .from("users")
      .update({ is_premium: !current })
      .eq("id", userId);

    if (!error) {
      setUsers(users.map(u => u.id === userId ? { ...u, is_premium: !current } : u));
    }
    setLoading(null);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
          <Shield className="w-5 h-5 text-indigo-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
          <p className="text-gray-500 text-sm">Foydalanuvchilarni boshqarish</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white border border-gray-100 rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <Users className="w-8 h-8 text-indigo-500" />
            <div>
              <div className="text-3xl font-bold text-gray-900">{users.length}</div>
              <div className="text-sm text-gray-500">Jami foydalanuvchilar</div>
            </div>
          </div>
        </div>
        <div className="bg-white border border-gray-100 rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <Crown className="w-8 h-8 text-orange-500" />
            <div>
              <div className="text-3xl font-bold text-gray-900">{users.filter(u => u.is_premium).length}</div>
              <div className="text-sm text-gray-500">Premium foydalanuvchilar</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Foydalanuvchi</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Sana</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Status</th>
              <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">Amal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4">
                  <div className="font-medium text-gray-900">{user.name || "—"}</div>
                  <div className="text-sm text-gray-500">{user.email}</div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {new Date(user.created_at).toLocaleDateString("uz-UZ")}
                </td>
                <td className="px-6 py-4">
                  {user.is_premium ? (
                    <span className="inline-flex items-center gap-1 bg-orange-100 text-orange-700 text-xs font-semibold px-2 py-1 rounded-full">
                      <Crown className="w-3 h-3" /> Premium
                    </span>
                  ) : (
                    <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-full">Bepul</span>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => togglePremium(user.id, user.is_premium)}
                    disabled={loading === user.id}
                    className={`text-xs font-medium px-3 py-1.5 rounded-lg transition disabled:opacity-60 ${
                      user.is_premium
                        ? "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        : "bg-orange-500 text-white hover:bg-orange-600"
                    }`}
                  >
                    {loading === user.id ? "..." : user.is_premium ? "Premium o'chirish" : "Premium yoqish"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
