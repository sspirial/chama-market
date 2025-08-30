"use client";

import { useEffect, useState } from "react";
import type { NextPage } from "next";
import { parseEther } from "viem";
import { useAccount } from "wagmi";
import { CurrencyDollarIcon, DocumentTextIcon, UserGroupIcon } from "@heroicons/react/24/outline";
import { ProposalList } from "~~/components/chama/ProposalList";
import { Address } from "~~/components/scaffold-eth";
import { useScaffoldContractRead, useScaffoldContractWrite } from "~~/hooks/scaffold-eth";

const ChamaPage: NextPage = () => {
  const { address: connectedAddress } = useAccount();
  const [contributionAmount, setContributionAmount] = useState("");
  const [proposalTitle, setProposalTitle] = useState("");
  const [proposalAmount, setProposalAmount] = useState("");

  const { data: memberCount } = useScaffoldContractRead({
    contractName: "ChamaGroup",
    functionName: "getMemberCount",
  });

  const { data: proposalCount } = useScaffoldContractRead({
    contractName: "ChamaGroup",
    functionName: "getProposalCount",
  });

  const { data: totalFunds } = useScaffoldContractRead({
    contractName: "ChamaGroup",
    functionName: "totalFunds",
  });

  const { writeAsync: contribute } = useScaffoldContractWrite({
    contractName: "ChamaGroup",
    functionName: "contribute",
    value: contributionAmount ? parseEther(contributionAmount) : undefined,
  });

  const { writeAsync: createProposal } = useScaffoldContractWrite({
    contractName: "ChamaGroup",
    functionName: "createProposal",
    args: [proposalTitle, proposalAmount ? parseEther(proposalAmount) : undefined],
  });

  const handleContribute = async () => {
    try {
      await contribute();
      setContributionAmount("");
    } catch (error) {
      console.error("Error contributing:", error);
    }
  };

  const handleCreateProposal = async () => {
    try {
      await createProposal();
      setProposalTitle("");
      setProposalAmount("");
    } catch (error) {
      console.error("Error creating proposal:", error);
    }
  };

  return (
    <div className="flex flex-col items-center py-8 px-4">
      <h1 className="text-4xl font-bold mb-8">Chama Group Management</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 w-full max-w-6xl">
        <div className="stat bg-base-200 rounded-lg p-4">
          <div className="stat-figure text-primary">
            <UserGroupIcon className="w-8 h-8" />
          </div>
          <div className="stat-title">Members</div>
          <div className="stat-value">{memberCount?.toString() || "0"}</div>
        </div>

        <div className="stat bg-base-200 rounded-lg p-4">
          <div className="stat-figure text-primary">
            <DocumentTextIcon className="w-8 h-8" />
          </div>
          <div className="stat-title">Proposals</div>
          <div className="stat-value">{proposalCount?.toString() || "0"}</div>
        </div>

        <div className="stat bg-base-200 rounded-lg p-4">
          <div className="stat-figure text-primary">
            <CurrencyDollarIcon className="w-8 h-8" />
          </div>
          <div className="stat-title">Total Funds</div>
          <div className="stat-value">{totalFunds ? parseFloat(totalFunds.toString()) / 1e18 : "0"} LSK</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-6xl mb-8">
        <div className="card bg-base-200">
          <div className="card-body">
            <h2 className="card-title">Make a Contribution</h2>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Amount (LSK)</span>
              </label>
              <input
                type="number"
                placeholder="0.1"
                className="input input-bordered"
                value={contributionAmount}
                onChange={e => setContributionAmount(e.target.value)}
              />
            </div>
            <div className="card-actions justify-end">
              <button className="btn btn-primary" onClick={handleContribute}>
                Contribute
              </button>
            </div>
          </div>
        </div>

        <div className="card bg-base-200">
          <div className="card-body">
            <h2 className="card-title">Create Proposal</h2>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Description</span>
              </label>
              <input
                type="text"
                placeholder="Enter proposal description"
                className="input input-bordered"
                value={proposalTitle}
                onChange={e => setProposalTitle(e.target.value)}
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Amount (LSK)</span>
              </label>
              <input
                type="number"
                placeholder="0.0"
                className="input input-bordered"
                value={proposalAmount}
                onChange={e => setProposalAmount(e.target.value)}
              />
            </div>
            <div className="card-actions justify-end">
              <button className="btn btn-primary" onClick={handleCreateProposal}>
                Create Proposal
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 w-full">
        <ProposalList />
      </div>
    </div>
  );
};

export default ChamaPage;
