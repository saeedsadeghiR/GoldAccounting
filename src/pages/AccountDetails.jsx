import React from "react";
import { useParams, Link } from "react-router-dom";
import { useData } from "../context/DataContext";

const AccountDetails = () => {
  const { id } = useParams();
  const { accounts, transactions } = useData();
  const account = accounts.find((a) => a.id === id);

  if (!account) {
    return (
      <div className="text-center mt-10 text-red-600 dark:text-red-400">
        حساب مورد نظر پیدا نشد.
      </div>
    );
  }

  const accountTxns = transactions.filter((t) => t.accountId === id);

  const totalGold = accountTxns.reduce((sum, tx) => sum + (tx.weight || 0), 0);
  const totalMoney = accountTxns.reduce((sum, tx) => sum + (tx.amount || 0), 0);

  return (
    <div className="max-w-4xl mx-auto mt-8">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
        {account.name} ({account.type})
      </h2>

      <div className="mb-6 bg-gray-100 dark:bg-gray-700 p-4 rounded shadow">
        <p className="text-lg text-gray-800 dark:text-white font-semibold">
          📊 مانده طلا: {totalGold.toFixed(3)} گرم
        </p>
        <p className="text-lg text-gray-800 dark:text-white font-semibold mt-2">
          💰 مانده ریالی: {totalMoney.toLocaleString()} تومان
        </p>
      </div>

      <div className="flex gap-4 mb-6">
        <Link
          to={`/transactions/add?accountId=${id}`}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          افزودن تراکنش
        </Link>
        <Link
          to={`/accounts/edit/${id}`}
          className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
        >
          ویرایش حساب
        </Link>
      </div>

      <h3 className="text-xl font-bold text-gray-700 dark:text-white mb-2">🧾 فاکتورها:</h3>
      {accountTxns.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-300">هیچ فاکتوری ثبت نشده است.</p>
      ) : (
        <ul className="grid gap-3">
          {accountTxns.map((tx) => (
            <li key={tx.id} className="bg-white dark:bg-gray-800 p-3 rounded shadow text-sm">
              <p className="text-gray-800 dark:text-white">
                🔖 {tx.type} | {tx.date} | {tx.weight || "-"}g | {tx.amount?.toLocaleString() || "-"} تومان
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AccountDetails;
