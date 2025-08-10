import React from "react";
import { useData } from "../context/DataContext";
import { Link } from "react-router-dom";

const AccountList = () => {
  const { accounts } = useData();

  return (
    <div className="max-w-3xl mx-auto mt-8 text-right">
      <h2 className="text-2xl font-bold mb-4 text-gray-700 dark:text-white">لیست حساب‌ها</h2>

      {accounts.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-300">هنوز حسابی ثبت نشده است.</p>
      ) : (
        <ul className="grid gap-4">
          {accounts.map((acc) => (
            <li
              key={acc.id}
              className="p-4 bg-white dark:bg-gray-800 shadow rounded hover:shadow-lg transition"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white">{acc.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{acc.type}</p>
                </div>
                <div className="flex gap-2">
                  <Link
                    to={`/accounts/${acc.id}`}
                    className="text-blue-600 hover:underline"
                  >
                    مشاهده
                  </Link>
                  <Link
                    to={`/accounts/edit/${acc.id}`}
                    className="text-yellow-600 hover:underline"
                  >
                    ویرایش
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AccountList;
