// src/components/TransactionList.jsx
import React from "react";

export default function TransactionList({ transactions = [] }) {
  if (!transactions || transactions.length === 0) {
    return (
      <p className="text-gray-500 text-sm">هیچ تراکنشی ثبت نشده است.</p>
    );
  }

  return (
    <div className="overflow-x-auto border rounded">
      <table className="min-w-full text-sm text-right">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border-b">تاریخ</th>
            <th className="p-2 border-b">حساب</th>
            <th className="p-2 border-b">نوع</th>
            <th className="p-2 border-b">وزن</th>
            <th className="p-2 border-b">مبلغ</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t, index) => (
            <tr key={index} className="hover:bg-gray-50">
              <td className="p-2 border-b">{t.date || "-"}</td>
              <td className="p-2 border-b">{t.accountName || "-"}</td>
              <td className="p-2 border-b">{t.type || "-"}</td>
              <td className="p-2 border-b">
                {t.weight ? Number(t.weight).toFixed(3) : "-"}
              </td>
              <td className="p-2 border-b">
                {t.amount ? Number(t.amount).toLocaleString() : "-"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
