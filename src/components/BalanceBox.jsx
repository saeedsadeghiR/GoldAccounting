import React from "react";
import { formatNumber } from "../utils/format";

const BalanceBox = ({ gold = 0, cash = 0 }) => {
  return (
    <div className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded shadow mb-4">
      <div className="text-yellow-600 font-bold text-lg">
        🟡 {formatNumber(gold)} گرم طلا
      </div>
      <div className="text-green-600 font-bold text-lg">
        💵 {formatNumber(cash)} تومان
      </div>
    </div>
  );
};

export default BalanceBox;
