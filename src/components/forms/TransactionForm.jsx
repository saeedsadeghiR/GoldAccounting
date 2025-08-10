// src/components/forms/TransactionForm.jsx
import React, { useState, useContext } from "react";
import { saveTransaction } from "../../db/indexedDB";
import { DataContext } from "../../context/DataContext";

export default function TransactionForm() {
  const { accounts, addTransaction } = useContext(DataContext);

  const [formData, setFormData] = useState({
    date: new Date().toISOString().slice(0, 10),
    accountId: "",
    weight: "",
    karat: 750,
    mazane: "",
    amount: "",
    type: "buy_gold",
    description: "",
  });

  // محاسبه خودکار مبلغ
  const calculateAmount = () => {
    if (formData.weight && formData.mazane && formData.karat) {
      const pureGoldFactor = formData.karat / 750;
      const total =
        Number(formData.weight) * Number(formData.mazane) * pureGoldFactor;
      setFormData((prev) => ({ ...prev, amount: total.toFixed(0) }));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.accountId) {
      alert("لطفا حساب را انتخاب کنید");
      return;
    }

    const transaction = {
      ...formData,
      id: Date.now(),
      weight: Number(formData.weight),
      karat: Number(formData.karat),
      mazane: Number(formData.mazane),
      amount: Number(formData.amount),
    };

    await saveTransaction(transaction);
    addTransaction(transaction);

    alert("تراکنش با موفقیت ثبت شد ✅");

    setFormData({
      date: new Date().toISOString().slice(0, 10),
      accountId: "",
      weight: "",
      karat: 750,
      mazane: "",
      amount: "",
      type: "buy_gold",
      description: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded shadow space-y-4"
    >
      <h2 className="text-lg font-bold text-yellow-700">ثبت خرید طلا</h2>

      <div>
        <label className="block text-sm">تاریخ</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        />
      </div>

      <div>
        <label className="block text-sm">انتخاب حساب</label>
        <select
          name="accountId"
          value={formData.accountId}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        >
          <option value="">-- انتخاب کنید --</option>
          {accounts.map((acc) => (
            <option key={acc.id} value={acc.id}>
              {acc.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div>
          <label className="block text-sm">وزن (گرم)</label>
          <input
            type="number"
            name="weight"
            value={formData.weight}
            onChange={handleChange}
            onBlur={calculateAmount}
            className="border p-2 w-full rounded"
          />
        </div>
        <div>
          <label className="block text-sm">عیار</label>
          <input
            type="number"
            name="karat"
            value={formData.karat}
            onChange={handleChange}
            onBlur={calculateAmount}
            className="border p-2 w-full rounded"
          />
        </div>
        <div>
          <label className="block text-sm">مظنه</label>
          <input
            type="number"
            name="mazane"
            value={formData.mazane}
            onChange={handleChange}
            onBlur={calculateAmount}
            className="border p-2 w-full rounded"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm">مبلغ کل (ریال)</label>
        <input
          type="number"
          name="amount"
          value={formData.amount}
          readOnly
          className="border p-2 w-full rounded bg-gray-100"
        />
      </div>

      <div>
        <label className="block text-sm">توضیحات</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        />
      </div>

      <button
        type="submit"
        className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded"
      >
        ذخیره تراکنش
      </button>
    </form>
  );
}
