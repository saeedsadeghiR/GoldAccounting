import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useData } from "../context/DataContext";

const EditAccount = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { accounts, updateAccount } = useData();

  const account = accounts.find((a) => a.id === id);
  const [form, setForm] = useState({
    name: "",
    type: "",
    phone: "",
    note: "",
  });

  useEffect(() => {
    if (account) {
      setForm({
        name: account.name,
        type: account.type,
        phone: account.phone || "",
        note: account.note || "",
      });
    }
  }, [account]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateAccount({ ...account, ...form });
    navigate(`/accounts/${id}`);
  };

  if (!account) {
    return (
      <div className="text-center mt-10 text-red-600 dark:text-red-400">
        حساب مورد نظر پیدا نشد.
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-10 bg-white dark:bg-gray-800 p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">ویرایش حساب</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          placeholder="نام حساب"
          value={form.name}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />
        <select
          name="type"
          value={form.type}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        >
          <option value="">انتخاب نوع حساب</option>
          <option value="طلافروش">طلافروش</option>
          <option value="کارگاه">کارگاه</option>
          <option value="آبشده‌فروش">آبشده‌فروش</option>
          <option value="نقدی">نقدی</option>
          <option value="سفارشی">سفارشی</option>
        </select>
        <input
          name="phone"
          placeholder="شماره تماس (اختیاری)"
          value={form.phone}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <textarea
          name="note"
          placeholder="توضیحات"
          value={form.note}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          rows={3}
        />
        <div className="flex justify-between">
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
            ذخیره تغییرات
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-white px-4 py-2 rounded"
          >
            انصراف
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditAccount;
