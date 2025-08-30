"use client";

import Link from "next/link";
import type { NextPage } from "next";
import { useAccount } from "wagmi";
import { BugAntIcon, MagnifyingGlassIcon, UserGroupIcon } from "@heroicons/react/24/outline";
import { Logo } from "~~/components/Logo";
import { Address } from "~~/components/scaffold-eth";

const Home: NextPage = () => {
  const { address: connectedAddress } = useAccount();

  return (
    <section className="flex items-center flex-col flex-grow pt-6 md:pt-10">
      <div className="px-4 md:px-5 flex flex-col gap-2 items-center">
        <h1 className="text-center">
          <span className="block text-base mb-2">Welcome to</span>
          <span className="flex items-end gap-2 md:gap-4 text-4xl md:text-5xl font-bold">
            <Logo size={40} className="hidden sm:block" />
            <Logo size={32} className="sm:hidden" />
            Chama Chain{" "}
          </span>
        </h1>
        <div className="flex flex-col sm:flex-row btn btn-md bg-base-100 w-fit justify-center mb-4 items-center space-y-2 sm:space-y-0 sm:space-x-2 p-2 sm:p-4">
          <p className="font-medium text-sm sm:text-base">Connected Address:</p>
          <Address address={connectedAddress} />
        </div>
        <p className="text-center text-base md:text-lg text-slate-400 max-w-2xl mb-8 px-4">
          Your gateway to decentralized chama group lending and borrowing. Connect with trusted chama groups or apply
          for a loan backed by community trust.
        </p>
      </div>

      <div className="flex-grow bg-base-300 w-full mt-8 md:mt-16 px-4 sm:px-8 py-8 sm:py-12">
        <div className="flex flex-col sm:flex-row justify-center items-stretch gap-6 md:gap-12 max-w-7xl mx-auto">
          <div className="flex flex-col bg-base-100 px-6 sm:px-10 py-8 sm:py-10 text-center items-center rounded-3xl flex-1 max-w-xs mx-auto">
            <UserGroupIcon className="h-6 w-6 sm:h-8 sm:w-8" />
            <p className="mt-4 text-sm sm:text-base">
              Manage your Chama group in the{" "}
              <Link href="/chama/dashboard" passHref className="link">
                Chama Dashboard
              </Link>
            </p>
          </div>

          <div className="flex flex-col bg-base-100 px-6 sm:px-10 py-8 sm:py-10 text-center items-center rounded-3xl flex-1 max-w-xs mx-auto">
            <svg className="h-6 w-6 sm:h-8 sm:w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="mt-4 text-sm sm:text-base">
              Need a loan? Check the{" "}
              <Link href="/loanee/dashboard" passHref className="link">
                Loanee Dashboard
              </Link>
            </p>
          </div>
          <div className="flex flex-col bg-base-100 px-6 sm:px-10 py-8 sm:py-10 text-center items-center rounded-3xl flex-1 max-w-xs mx-auto">
            <MagnifyingGlassIcon className="h-6 w-6 sm:h-8 sm:w-8" />
            <p className="mt-4 text-sm sm:text-base">
              View loan opportunities in the{" "}
              <Link href="/marketplace" passHref className="link">
                Loan Marketplace
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
