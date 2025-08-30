"use client";

import { useEffect, useState } from "react";
import { formatUnits, parseUnits } from "viem";

interface MarketParams {
  params: {
    token: string;
  };
}

export default function MarketDetailPage({ params }: MarketParams) {
  const [market, setMarket] = useState({
    token: params.token,
    symbol: params.token,
    price: "1.23",
    totalDeposits: "1,234,567",
    totalBorrows: "789,012",
    depositAPY: "4.32",
    borrowAPY: "5.67",
    utilizationRate: "64",
    collateralFactor: "75",
  });

  const [activeTab, setActiveTab] = useState("deposit");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle deposit/borrow action
  };

  return (
    <div className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-4">
          <div className="flex-shrink-0 h-12 w-12">
            <img
              className="h-12 w-12 rounded-full"
              src={`/assets/${market.token.toLowerCase()}.png`}
              alt={market.token}
            />
          </div>
          <h1 className="text-2xl font-semibold text-gray-900">{market.token} Market</h1>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Market Statistics */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Market Overview</h2>
            <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
              <div>
                <dt className="text-sm font-medium text-gray-500">Price</dt>
                <dd className="mt-1 text-lg font-semibold text-gray-900">${market.price}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Total Deposits</dt>
                <dd className="mt-1 text-lg font-semibold text-gray-900">${market.totalDeposits}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Total Borrows</dt>
                <dd className="mt-1 text-lg font-semibold text-gray-900">${market.totalBorrows}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Utilization Rate</dt>
                <dd className="mt-1">
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div
                      className="bg-blue-600 h-2.5 rounded-full"
                      style={{ width: `${market.utilizationRate}%` }}
                    ></div>
                  </div>
                  <div className="text-lg font-semibold text-gray-900 mt-1">{market.utilizationRate}%</div>
                </dd>
              </div>
            </dl>
          </div>

          {/* Action Card */}
          <div className="bg-white shadow rounded-lg">
            <div className="border-b border-gray-200">
              <nav className="-mb-px flex" aria-label="Tabs">
                <button
                  onClick={() => setActiveTab("deposit")}
                  className={`w-1/2 py-4 px-1 text-center border-b-2 text-sm font-medium ${
                    activeTab === "deposit"
                      ? "border-primary-500 text-primary-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  Deposit
                </button>
                <button
                  onClick={() => setActiveTab("borrow")}
                  className={`w-1/2 py-4 px-1 text-center border-b-2 text-sm font-medium ${
                    activeTab === "borrow"
                      ? "border-primary-500 text-primary-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  Borrow
                </button>
              </nav>
            </div>

            <div className="p-6">
              <div className="mb-4">
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-500">
                    {activeTab === "deposit" ? "Deposit APY" : "Borrow APY"}
                  </span>
                  <span className="text-sm font-semibold text-gray-900">
                    {activeTab === "deposit" ? market.depositAPY : market.borrowAPY}%
                  </span>
                </div>
                {activeTab === "borrow" && (
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-500">Collateral Factor</span>
                    <span className="text-sm font-semibold text-gray-900">{market.collateralFactor}%</span>
                  </div>
                )}
              </div>

              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label htmlFor="amount" className="block text-sm font-medium text-gray-700">
                    Amount
                  </label>
                  <div className="mt-1 relative rounded-md shadow-sm">
                    <input
                      type="text"
                      name="amount"
                      id="amount"
                      className="focus:ring-primary-500 focus:border-primary-500 block w-full pl-4 pr-12 sm:text-sm border-gray-300 rounded-md"
                      placeholder="0.00"
                      value={amount}
                      onChange={e => setAmount(e.target.value)}
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <span className="text-gray-500 sm:text-sm">{market.token}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                >
                  {activeTab === "deposit" ? "Deposit" : "Borrow"}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Historical Data Chart would go here */}
        <div className="mt-8 bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Market History</h2>
          <div className="h-64 bg-gray-100 rounded-lg"></div>
        </div>
      </div>
    </div>
  );
}
