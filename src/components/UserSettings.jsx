import React, { useEffect, useState } from "react";

const defaultSettings = {
  theme: "warm",
  font: "Vazirmatn",
  backgroundImage: "",
  decimals: 2,
};

const themes = {
  warm: "bg-amber-50 text-yellow-800",
  cool: "bg-blue-50 text-blue-800",
  dark: "bg-gray-800 text-white",
  light: "bg-white text-black",
};

const fonts = {
  Vazirmatn: "font-vazirmatn",
  Sahel: "font-sahel",
  Shabnam: "font-shabnam",
};

const UserSettings = () => {
  const [settings, setSettings] = useState(() => {
    return JSON.parse(localStorage.getItem("userSettings")) || defaultSettings;
  });

  useEffect(() => {
    localStorage.setItem("userSettings", JSON.stringify(settings));
    document.documentElement.className = fonts[settings.font] || "";
    document.body.style.backgroundImage = settings.backgroundImage
      ? `url(${settings.backgroundImage})`
      : "none";
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundRepeat = "no-repeat";
  }, [settings]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className={`p-6 max-w-md mx-auto rounded shadow ${themes[settings.theme]}`}>
      <h2 className="text-xl font-bold mb-4 text-center">تنظیمات کاربری</h2>

      <label className="block mb-2">🎨 تم رنگی:</label>
      <select
        name="theme"
        value={settings.theme}
        onChange={handleChange}
        className="w-full p-2 rounded border mb-4"
      >
        <option value="warm">گرم (طلایی)</option>
        <option value="cool">سرد</option>
        <option value="light">روشن</option>
        <option value="dark">تیره</option>
      </select>

      <label className="block mb-2">🖼️ آدرس پس‌زمینه:</label>
      <input
        name="backgroundImage"
        value={settings.backgroundImage}
        onChange={handleChange}
        className="w-full p-2 rounded border mb-4"
        placeholder="مثلاً: /images/bg.jpg یا لینک اینترنتی"
      />

      <label className="block mb-2">🔤 فونت:</label>
      <select
        name="font"
        value={settings.font}
        onChange={handleChange}
        className="w-full p-2 rounded border mb-4"
      >
        <option value="Vazirmatn">Vazirmatn</option>
        <option value="Sahel">Sahel</option>
        <option value="Shabnam">Shabnam</option>
      </select>

      <label className="block mb-2">🔢 دقت اعشار:</label>
      <select
        name="decimals"
        value={settings.decimals}
        onChange={handleChange}
        className="w-full p-2 rounded border"
      >
        <option value={2}>2 رقم</option>
        <option value={4}>4 رقم</option>
      </select>
    </div>
  );
};

export default UserSettings;
