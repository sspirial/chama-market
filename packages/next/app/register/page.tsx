"use client";

import { useState } from "react";

export default function RegisterPage() {
  const [userType, setUserType] = useState<"chama" | "loanee" | null>(null);
  const [creditScore, setCreditScore] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    // Handle registration logic
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Register your account</h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleRegister}>
            <div>
              <label className="block text-sm font-medium text-gray-700">Account Type</label>
              <div className="mt-2 space-y-4">
                <div className="flex items-center">
                  <input
                    id="chama"
                    name="accountType"
                    type="radio"
                    checked={userType === "chama"}
                    onChange={() => setUserType("chama")}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                  />
                  <label htmlFor="chama" className="ml-3 block text-sm font-medium text-gray-700">
                    Chama (Investment Group)
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    id="loanee"
                    name="accountType"
                    type="radio"
                    checked={userType === "loanee"}
                    onChange={() => setUserType("loanee")}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                  />
                  <label htmlFor="loanee" className="ml-3 block text-sm font-medium text-gray-700">
                    Loanee (Borrower)
                  </label>
                </div>
              </div>
            </div>

            {userType === "loanee" && (
              <div>
                <label htmlFor="creditScore" className="block text-sm font-medium text-gray-700">
                  Credit Score
                </label>
                <div className="mt-1">
                  <input
                    type="number"
                    name="creditScore"
                    id="creditScore"
                    value={creditScore}
                    onChange={e => setCreditScore(e.target.value)}
                    placeholder="Enter your credit score"
                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                  />
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  Your credit score must be at least 650 to be eligible for loans.
                </p>
              </div>
            )}

            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                Register
              </button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Already registered?</span>
              </div>
            </div>

            <div className="mt-6">
              <a
                href="/login"
                className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                Sign in
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
