"use client";
import { useRoleStore } from "../store/roleStore";

export default function RoleSelector() {
  const { role, setRole } = useRoleStore();

  return (
    <div className="flex gap-4 items-center justify-center py-4">
      <button
        className={`px-6 py-2 rounded-full border-2 font-semibold transition-colors duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 ${role === "investor" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-blue-700 border-blue-600 hover:bg-blue-50"}`}
        onClick={() => setRole("investor")}
      >
        Investor
      </button>
      <button
        className={`px-6 py-2 rounded-full border-2 font-semibold transition-colors duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 ${role === "loanee" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-blue-700 border-blue-600 hover:bg-blue-50"}`}
        onClick={() => setRole("loanee")}
      >
        Loanee
      </button>
    </div>
  );
}
