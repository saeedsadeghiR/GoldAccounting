import React from "react";
import TransactionForm from "../components/forms/TransactionForm";
import { useNavigate } from "react-router-dom";

const AddTransaction = () => {
  const navigate = useNavigate();

  const handleSave = () => {
    alert("تراکنش با موفقیت ثبت شد.");
    navigate("/transactions");
  };

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100">
        افزودن تراکنش جدید
      </h2>
      <TransactionForm onSave={handleSave} />
    </div>
  );
};

export default AddTransaction;
