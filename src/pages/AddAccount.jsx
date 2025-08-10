// src/pages/AddAccount.jsx
import React, { useState, useContext } from "react";
import { DataContext } from "../context/DataContext";
import { saveAccount } from "../db/indexedDB";
import { useNavigate } from "react-router-dom";

export default function AddAccount() {
  const [name, setName] = useState("");
  const [type, setType] = useState("طلافروش");
  const { loadAccounts } = useContext(DataContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const account = {
      id: Date.now(),
      name,
      type,
      createdAt: new Date().toISOString(),
    };
    await saveAccount(account);
    await loadAccounts();
    navigate("/");
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md dark:bg-gray-800">
      <h1 className="text-2xl font-bold mb-4 text-center text-yellow-700">افزودن حساب جدید</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 text-right text-sm font-semibold">نام حساب</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full px-3 py-2 border rounded-md text-right"
          />
        </div>
        <div>
          <label className="block mb-1 text-right text-sm font-semibold">نوع حساب</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full px-3 py-2 border rounded-md text-right"
          >
            <option value="طلافروش">طلافروش</option>
            <option value="کارگاه">کارگاه</option>
            <option value="آبشده‌فروش">آبشده‌فروش</option>
            <option value="نقدی">نقدی</option>
            <option value="سفارشی">سفارشی</option>
          </select>
        </div>
        <button
          type="submit"
          className="w-full bg-yellow-600 hover:bg-yellow-700 text-white py-2 rounded-md font-bold"
        >
          ذخیره حساب
        </button>
      </form>
    </div>
  );
}
