"use client";

import { auth } from "@/appwrite";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

export default function ResetPasswordClient() {
  const params = useSearchParams();

  const userId = params.get("userId") || "";
  const secret = params.get("secret") || "";

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReset = async () => {
    setError("");
    setSuccess("");

    if (!password || !confirm) {
      setError("Parolele sunt goale.");
      return;
    }

    if (password !== confirm) {
      setError("Parolele nu coincid.");
      return;
    }

    if (!userId || !secret) {
      setError("Link invalid sau expirat.");
      return;
    }

    try {
      setLoading(true);

      await auth.updateRecovery(userId, secret, password);

      setSuccess("Parola a fost schimbată cu succes. Întoarce-te în aplicație și autentifică-te cu noua parolă.");
    } catch (err) {
      console.error(err);
      setError("Link invalid sau expirat.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8 space-y-6">
        <h1 className="text-2xl font-bold text-gray-800 text-center">Resetare Parolă</h1>
        <p className="text-gray-500 text-center text-sm">Introdu parola nouă și confirm-o.</p>

        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        {success && <p className="text-green-500 text-sm text-center">{success}</p>}

        <div className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-1">Parolă nouă</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 text-gray-900"
              placeholder="••••••••"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Confirmă parola</label>
            <input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 text-gray-900"
              placeholder="••••••••"
            />
          </div>

          <button
            onClick={handleReset}
            disabled={loading}
            className={`w-full py-3 rounded-xl text-white font-bold ${
              loading ? "bg-green-300 cursor-not-allowed" : "bg-green-500 hover:bg-green-600"
            }`}
          >
            {loading ? "Se resetează..." : "Resetează parola"}
          </button>
        </div>
      </div>
    </div>
  );
}
