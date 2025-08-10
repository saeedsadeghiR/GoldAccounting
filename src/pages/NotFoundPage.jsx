// src/pages/NotFoundPage.jsx
import React from "react";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center h-[80vh] text-center">
      <h1 className="text-4xl font-bold text-red-600 mb-4">صفحه پیدا نشد</h1>
      <p className="text-lg text-gray-600">آدرس وارد شده وجود ندارد.</p>
    </div>
  );
}
