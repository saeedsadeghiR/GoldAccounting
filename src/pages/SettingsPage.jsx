import React, { useContext } from "react";
import { DataContext } from "../context/DataContext";
import { exportBackup, importBackup } from "../utils/backup";

const SettingsPage = () => {
  const { data, setData } = useContext(DataContext);

  const handleImport = (importedData) => {
    if (importedData && typeof importedData === "object") {
      setData(importedData);
      alert("داده‌ها با موفقیت وارد شدند.");
    } else {
      alert("فرمت فایل صحیح نیست.");
    }
  };

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold text-gray-700 dark:text-gray-100">تنظیمات برنامه</h1>

      <div className="flex gap-3 flex-wrap">
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          onClick={() => exportBackup(data)}
        >
          دریافت بکاپ JSON
        </button>

        <button
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          onClick={() => importBackup(handleImport)}
        >
          وارد کردن بکاپ
        </button>
      </div>
    </div>
  );
};

export default SettingsPage;
