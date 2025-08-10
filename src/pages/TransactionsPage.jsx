import React, { useEffect, useState } from "react";
import { getAllTransactions } from "../db/indexedDB";
import TransactionForm from "../components/forms/TransactionForm";

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState([]);

  // بارگذاری تراکنش‌ها از IndexedDB
  useEffect(() => {
    async function fetchTransactions() {
      const all = await getAllTransactions();
      setTransactions(all || []);
    }
    fetchTransactions();
  }, []);

  return (
    <div className="p-4 space-y-6">
      <h2 className="text-2xl font-bold text-yellow-800">ثبت تراکنش جدید</h2>
      <TransactionForm onSave={() => {
        // بعد از ذخیره، دوباره لیست را بارگذاری می‌کنیم
        getAllTransactions().then(setTransactions);
      }} />
      
      <h3 className="text-xl font-semibold text-yellow-700 mt-6">لیست تراکنش‌ها</h3>
      <ul className="bg-white rounded shadow p-4 space-y-3 max-h-[400px] overflow-y-auto">
        {transactions.length === 0 ? (
          <li className="text-gray-500">تراکنشی ثبت نشده است.</li>
        ) : (
          transactions.map((tx, index) => (
            <li key={index} className="border-b pb-2">
              <div className="text-sm text-gray-700">حساب: {tx.accountName}</div>
              <div className="text-sm text-gray-600">مبلغ: {tx.amount || tx.weight} {tx.unit || "ریال"}</div>
              <div className="text-xs text-gray-500">تاریخ: {tx.date}</div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
