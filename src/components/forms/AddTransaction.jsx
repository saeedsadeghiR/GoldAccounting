import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useData } from "../context/DataContext";
import TransactionForm from "../components/forms/TransactionForm";
import { nanoid } from "nanoid";

const AddTransaction = () => {
  const { id: accountId } = useParams();
  const { accounts, addTransaction } = useData();
  const navigate = useNavigate();

  const account = accounts.find((a) => a.id === accountId);

  const handleSave = (tx) => {
    const newTx = {
      ...tx,
      id: nanoid(),
      accountId,
      createdAt: new Date().toISOString(),
    };
    addTransaction(newTx);
    navigate(`/accounts/${accountId}`);
  };

  if (!account) {
    return (
      <div className="text-center text-red-500 mt-10">حساب یافت نشد</div>
    );
  }

  return (
    <div className="max-w-xl mx-auto p-4 mt-6 bg-white dark:bg-gray-800 shadow rounded text-right">
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">
        ثبت تراکنش جدید برای {account.name}
      </h2>

      <TransactionForm
        accountType={account.type}
        onSubmit={handleSave}
      />
    </div>
  );
};

export default AddTransaction;
