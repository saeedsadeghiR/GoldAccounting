// src/components/AccountSummary.jsx
import React from "react";

export default function AccountSummary({
  goldBalance = 0,
  cashBalance = 0,
  accountsCount = 0,
  transactionsCount = 0
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-center">
      <div className="bg-yellow-100 p-4 rounded shadow">
        <h3 className="text-sm text-yellow-800">موجودی طلای کل</h3>
        <p className="text-lg font-bold">{Number(goldBalance).toFixed(3)} گرم</p>
      </div>

      <div className="bg-amber-100 p-4 rounded shadow">
        <h3 className="text-sm text-amber-800">موجودی نقدی کل</h3>
        <p className="text-lg font-bold">{Number(cashBalance).toLocaleString()} ریال</p>
      </div>

      <div className="bg-orange-100 p-4 rounded shadow">
        <h3 className="text-sm text-orange-800">تعداد حساب‌ها</h3>
        <p className="text-lg font-bold">{accountsCount}</p>
      </div>

      <div className="bg-rose-100 p-4 rounded shadow">
        <h3 className="text-sm text-rose-800">تعداد تراکنش‌ها</h3>
        <p className="text-lg font-bold">{transactionsCount}</p>
      </div>
    </div>
  );
}
