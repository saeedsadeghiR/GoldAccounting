import React from "react";
import { formatNumber } from "../utils/format";

const AccountListTable = ({ accounts, onEdit, onView }) => {
  return (
    <div className="overflow-auto rounded border mt-2">
      <table className="min-w-full text-sm text-right">
        <thead className="bg-gray-100 dark:bg-gray-800">
          <tr>
            <th className="p-2">نام حساب</th>
            <th className="p-2">نوع</th>
            <th className="p-2">مانده طلا</th>
            <th className="p-2">مانده پول</th>
            <th className="p-2">عملیات</th>
          </tr>
        </thead>
        <tbody>
          {accounts.map((acc) => (
            <tr
              key={acc.id}
              className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              <td className="p-2">{acc.name}</td>
              <td className="p-2">{acc.type}</td>
              <td className="p-2">{formatNumber(acc.gold)} گرم</td>
              <td className="p-2">{formatNumber(acc.cash)} تومان</td>
              <td className="p-2 space-x-2 space-x-reverse">
                <button
                  onClick={() => onEdit(acc)}
                  className="text-blue-600 hover:underline"
                >
                  ویرایش
                </button>
                <button
                  onClick={() => onView(acc)}
                  className="text-green-600 hover:underline"
                >
                  تراکنش‌ها
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AccountListTable;
