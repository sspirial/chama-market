import React from "react";

type BalanceProps = {
  value: number | string;
  decimals?: number;
  symbol?: string;
  className?: string;
};

const formatBalance = (value: number | string, decimals = 4) => {
  const num = typeof value === "string" ? parseFloat(value) : value;
  if (isNaN(num)) return "0";
  return num.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
};

export const Balance: React.FC<BalanceProps> = ({ value, decimals = 4, symbol = "ETH", className = "" }) => {
  return (
    <span className={className}>
      {formatBalance(value, decimals)} {symbol}
    </span>
  );
};

export default Balance;
