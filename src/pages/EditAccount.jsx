import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getAccountById, updateAccount } from "../db/indexedDB";

const EditAccount = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [account, setAccount] = useState({
    name: "",
    type: "",
    description: "",
  });

  useEffect(() => {
    if (id) {
      getAccountById(Number(id)).then((data) => {
        if (data) setAccount(data);
      });
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAccount((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateAccount(account);
    navigate("/accounts");
  };

  return (
    <div className="p-6 max-w-xl mx-auto bg-white rounded-xl shadow-md space-y-4 mt-10">
      <h2 className="text-xl font-bold text-center">ویرایش حساب</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-right">نام حساب</label>
          <input
            type="text"
            name="name"
            value={account.name}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded focus:outline-none"
            required
          />
        </div>

        <div>
          <label className="block text-right">نوع حساب</label>
          <select
            name="type"
            value={account.type}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded"
            required
          >
            <option value="">انتخاب نوع</option>
            <option value="طلافروش">طلافروش</option>
            <option value="کارگاه">کارگاه</option>
            <option value="آبشده‌فروش">آبشده‌فروش</option>
            <option value="نقدی">نقدی</option>
            <option value="سفارشی">سفارشی</option>
          </select>
        </div>

        <div>
          <label className="block text-right">توضیحات</label>
          <textarea
            name="description"
            value={account.description}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded h-24"
          ></textarea>
        </div>

        <div className="text-center">
          <button
            type="submit"
            className="bg-yellow-600 text-white px-6 py-2 rounded hover:bg-yellow-700"
          >
            ذخیره تغییرات
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditAccount;
