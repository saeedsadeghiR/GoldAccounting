// src/pages/HomePage.jsx
import React from "react";
import { useData } from "../context/DataContext";
import AccountSummary from "../components/AccountSummary";
import TransactionList from "../components/TransactionList";

export default function HomePage() {
  const { accounts, transactions } = useData();

  // محاسبه موجودی کل طلا
  const totalGold = accounts.reduce(
    (sum, acc) => sum + (Number(acc.goldBalance) || 0),
    0
  );

  // محاسبه موجودی کل نقدی
  const totalCash = accounts.reduce(
    (sum, acc) => sum + (Number(acc.cashBalance) || 0),
    0
  );

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold text-yellow-700">داشبورد</h1>

      {/* خلاصه وضعیت حساب‌ها */}
      <AccountSummary
        goldBalance={totalGold}
        cashBalance={totalCash}
        accountsCount={accounts.length}
        transactionsCount={transactions.length}
      />

      {/* لیست تراکنش‌ها */}
      <div>
        <h2 className="text-lg font-semibold mb-2 text-gray-700">
          آخرین تراکنش‌ها
        </h2>
        <TransactionList transactions={transactions} />
      </div>
    </div>
  );
}
