import React, { useContext } from "react";
import { DataContext } from "../context/DataContext";
import AccountSummary from "../components/AccountSummary";
import TransactionList from "../components/TransactionList";
import { useNavigate } from "react-router-dom";

const DashboardPage = () => {
  const { accounts, transactions } = useContext(DataContext);
  const navigate = useNavigate();

  const totalCash = accounts
    .filter((a) => a.type === "نقدی")
    .reduce((sum, a) => sum + (a.balance || 0), 0);

  const gold750 = transactions
    .filter((t) => t.gold && t.purity === 750)
    .reduce((sum, t) => sum + t.gold, 0);

  const gold740 = transactions
    .filter((t) => t.gold && t.purity === 740)
    .reduce((sum, t) => sum + t.gold, 0);

  return (
    <div className="p-4 max-w-5xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-center">داشبورد حسابداری طلا</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-center">
        <div className="bg-amber-100 p-4 rounded shadow">
          <p className="text-lg">موجودی نقدی</p>
          <p className="text-xl font-bold text-green-600">
            {totalCash.toLocaleString()} ریال
          </p>
        </div>
        <div className="bg-yellow-100 p-4 rounded shadow">
          <p className="text-lg">وزن طلا 750</p>
          <p className="text-xl font-bold text-yellow-600">
            {gold750.toFixed(3)} گرم
          </p>
        </div>
        <div className="bg-yellow-200 p-4 rounded shadow">
          <p className="text-lg">وزن طلا 740</p>
          <p className="text-xl font-bold text-yellow-700">
            {gold740.toFixed(3)} گرم
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 justify-center">
        <button
          onClick={() => navigate("/accounts")}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          مدیریت حساب‌ها
        </button>
        <button
          onClick={() => navigate("/transactions")}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          مدیریت تراکنش‌ها
        </button>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded shadow p-4">
        <h2 className="text-lg font-semibold mb-2 text-gray-700 dark:text-white">آخرین تراکنش‌ها</h2>
        <TransactionList limit={5} />
      </div>

      <div className="bg-white dark:bg-gray-900 rounded shadow p-4">
        <h2 className="text-lg font-semibold mb-2 text-gray-700 dark:text-white">وضعیت حساب‌ها</h2>
        <AccountSummary />
      </div>
    </div>
  );
};

export default DashboardPage;
