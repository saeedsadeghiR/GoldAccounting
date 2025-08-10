// src/routes/AppRoutes.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import AddAccount from "../pages/AddAccount";
import EditAccount from "../pages/EditAccount";
import TransactionsPage from "../pages/TransactionsPage";
import ReportPage from "../pages/ReportPage";
import SettingsPage from "../pages/SettingsPage";
import NotFoundPage from "../pages/NotFoundPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/add-account" element={<AddAccount />} />
      <Route path="/edit-account/:id" element={<EditAccount />} />
      <Route path="/transactions/:accountId" element={<TransactionsPage />} />
      <Route path="/reports" element={<ReportPage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
