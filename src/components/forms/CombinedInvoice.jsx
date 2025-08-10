import React, { useState } from "react";
import TransactionForm from "../components/TransactionForm";
import { saveCombinedInvoice } from "../utils/db";
import { v4 as uuidv4 } from "uuid";

const CombinedInvoice = () => {
  const [transactions, setTransactions] = useState([]);
  const [current, setCurrent] = useState({});

  const addTransaction = () => {
    if (!current.type || !current.accountId) return;
    setTransactions([...transactions, { ...current, id: uuidv4() }]);
    setCurrent({});
  };

  const removeTransaction = (id) => {
    setTransactions(transactions.filter((tx) => tx.id !== id));
  };

  const handleSubmit = async () => {
    await saveCombinedInvoice(transactions);
    setTransactions([]);
    alert("سند ترکیبی ذخیره شد.");
  };

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-xl font-bold">ثبت سند ترکیبی</h2>

      <TransactionForm
        values={current}
        onChange={setCurrent}
        onSubmit={addTransaction}
        hideSubmit={false}
      />

      {transactions.length > 0 && (
        <div className="border p-3 rounded shadow">
          <h3 className="font-semibold mb-2">لیست تراکنش‌ها</h3>
          <ul className="space-y-2 text-sm">
            {transactions.map((tx) => (
              <li
                key={tx.id}
                className="bg-gray-100 p-2 rounded flex justify-between items-center"
              >
                <span>{tx.type} - {tx.accountId}</span>
                <button
                  className="text-red-600 text-xs"
                  onClick={() => removeTransaction(tx.id)}
                >
                  حذف
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {transactions.length > 0 && (
        <button
          className="bg-green-700 text-white px-4 py-2 rounded"
          onClick={handleSubmit}
        >
          ذخیره سند
        </button>
      )}
    </div>
  );
};

export default CombinedInvoice;
