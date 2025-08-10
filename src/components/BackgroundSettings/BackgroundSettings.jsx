// src/components/BackgroundSettings.jsx

import React, { useState, useEffect } from "react";

const BackgroundSettings = () => {
  const [image, setImage] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("bgImage");
    if (saved) setImage(saved);
  }, []);

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result;
      setImage(base64);
      localStorage.setItem("bgImage", base64);
    };
    reader.readAsDataURL(file);
  };

  const removeBackground = () => {
    localStorage.removeItem("bgImage");
    setImage(null);
  };

  return (
    <div className="flex flex-col items-start gap-2 p-4 bg-white rounded shadow">
      <label className="font-semibold">📷 انتخاب پس‌زمینه دلخواه:</label>
      <input type="file" accept="image/*" onChange={handleChange} />
      {image && (
        <button
          onClick={removeBackground}
          className="text-red-500 text-sm hover:underline mt-2"
        >
          حذف تصویر پس‌زمینه
        </button>
      )}
    </div>
  );
};

export default BackgroundSettings;
