"use client";

import { useState } from "react";
import { useAccount } from "wagmi";

interface LoanOffer {
  id: string;
  chamaName: string;
  amount: string;
  interestRate: number;
  duration: number;
  minCreditScore: number;
}

export default function Marketplace() {
  const { address: connectedAddress } = useAccount();
  const [offers, setOffers] = useState<LoanOffer[]>([
    // Example offers - will be replaced with real data from smart contract
    {
      id: "1",
      chamaName: "Umoja Chama Group",
      amount: "5000",
      interestRate: 5,
      duration: 30,
      minCreditScore: 650,
    },
    {
      id: "2",
      chamaName: "Harambee Savings",
      amount: "10000",
      interestRate: 4.5,
      duration: 60,
      minCreditScore: 700,
    },
  ]);

  return (
    <div className="py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">Loan Marketplace</h1>

        {/* Filters - can be expanded later */}
        <div className="mb-6 sm:mb-8 p-4 bg-base-100 rounded-lg shadow">
          <h2 className="text-base sm:text-lg font-semibold mb-4">Available Loan Offers</h2>
        </div>

        {/* Loan Offers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {offers.map(offer => (
            <div key={offer.id} className="bg-base-100 rounded-lg shadow-lg p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-0 mb-4">
                <div>
                  <h3 className="text-base sm:text-lg font-semibold">{offer.chamaName}</h3>
                  <p className="text-xl sm:text-2xl font-bold">${offer.amount}</p>
                </div>
                <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm w-fit">
                  {offer.interestRate}% APR
                </div>
              </div>

              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Duration</span>
                  <span className="font-medium">{offer.duration} days</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Min. Credit Score</span>
                  <span className="font-medium">{offer.minCreditScore}</span>
                </div>
              </div>

              <button
                className="w-full btn btn-primary"
                onClick={() => {
                  // Handle loan application
                  console.log("Applying for loan:", offer.id);
                }}
              >
                Apply for Loan
              </button>
            </div>
          ))}
        </div>

        {offers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No loan offers available at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
}
