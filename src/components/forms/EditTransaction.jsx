import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useData } from "../context/DataContext";
import TransactionForm from "../components/forms/TransactionForm";

const EditTransaction = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { transactions, updateTransaction } = useData();

  const [transaction, setTransaction] = useState(null);

  useEffect(() => {
    const target = transactions.find((t) => t.id === id);
    if (target) setTransaction(target);
  }, [id, transactions]);

  const handleSubmit = (updatedData) => {
    updateTransaction(id, updatedData);
    navigate(-1);
  };

  if (!transaction) return <p className="text-center">در حال بارگذاری...</p>;

  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-xl font-bold mb-4 text-center">ویرایش تراکنش</h2>
      <TransactionForm
        accountType={transaction.accountType}
        defaultValues={transaction}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default EditTransaction;
