import React, { useState } from "react";
import { useData } from "../context/DataContext";
import { formatDate } from "../utils/format";
import { exportToCSV, exportToPDF } from "../utils/export";
import FilterPanel from "../components/FilterPanel";

const ReportPage = () => {
  const { transactions, accounts } = useData();
  const [filters, setFilters] = useState({
    from: "",
    to: "",
    accountId: "",
    type: "",
    label: "",
  });

  const filteredTxs = transactions.filter((t) => {
    const txDate = new Date(t.createdAt);
    const fromDate = filters.from ? new Date(filters.from) : null;
    const toDate = filters.to ? new Date(filters.to) : null;

    return (
      (!fromDate || txDate >= fromDate) &&
      (!toDate || txDate <= toDate) &&
      (!filters.accountId || t.accountId === filters.accountId) &&
      (!filters.type || t.type === filters.type) &&
      (!filters.label || t.label === filters.label)
    );
  });

  const totalWeight = filteredTxs.reduce((sum, t) => sum + (parseFloat(t.goldWeight) || 0), 0);
  const totalCash = filteredTxs.reduce((sum, t) => sum + (parseInt(t.cashAmount) || 0), 0);

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">گزارش‌گیری</h2>

      <FilterPanel filters={filters} setFilters={setFilters} accounts={accounts} />

      <div className="mt-4 mb-2 flex gap-4">
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={() => exportToPDF(filteredTxs)}
        >
          خروجی PDF
        </button>
        <button
          className="bg-green-600 text-white px-4 py-2 rounded"
          onClick={() => exportToCSV(filteredTxs)}
        >
          خروجی CSV
        </button>
      </div>

      <div className="mt-4 bg-gray-50 dark:bg-gray-800 p-4 rounded shadow">
        <p>جمع وزن: <b>{totalWeight.toFixed(3)} گرم</b></p>
        <p>جمع مبلغ: <b>{totalCash.toLocaleString()} تومان</b></p>
        <p>تعداد: <b>{filteredTxs.length}</b> فاکتور</p>
      </div>

      <table className="w-full mt-6 border-collapse">
        <thead>
          <tr className="bg-gray-200 dark:bg-gray-700 text-right">
            <th className="px-2 py-1">تاریخ</th>
            <th className="px-2 py-1">حساب</th>
            <th className="px-2 py-1">نوع</th>
            <th className="px-2 py-1">برچسب</th>
            <th className="px-2 py-1">وزن</th>
            <th className="px-2 py-1">مبلغ</th>
          </tr>
        </thead>
        <tbody>
          {filteredTxs.map((t) => {
            const acc = accounts.find((a) => a.id === t.accountId);
            return (
              <tr key={t.id} className="border-b hover:bg-yellow-50 dark:hover:bg-gray-800">
                <td className="px-2 py-1">{formatDate(t.createdAt)}</td>
                <td className="px-2 py-1">{acc?.name || "?"}</td>
                <td className="px-2 py-1">{t.type}</td>
                <td className="px-2 py-1">{t.label}</td>
                <td className="px-2 py-1">{t.goldWeight}</td>
                <td className="px-2 py-1">{t.cashAmount?.toLocaleString()}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ReportPage;
