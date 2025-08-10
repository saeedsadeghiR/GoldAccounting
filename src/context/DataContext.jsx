// src/context/DataContext.jsx
import React, { createContext, useState, useEffect, useContext } from "react";
import { getAllAccounts, getAllTransactions } from "../db/indexedDB";

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [goldBalance, setGoldBalance] = useState(0);
  const [cashBalance, setCashBalance] = useState(0);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const loadedAccounts = await getAllAccounts();
      const loadedTransactions = await getAllTransactions();

      setAccounts(loadedAccounts || []);
      setTransactions(loadedTransactions || []);

      let gold = 0;
      let cash = 0;

      loadedAccounts.forEach(acc => {
        gold += Number(acc.goldBalance || 0);
        cash += Number(acc.cashBalance || 0);
      });

      setGoldBalance(gold);
      setCashBalance(cash);

    } catch (error) {
      console.error("خطا در لود داده‌ها:", error);
    }
  };

  return (
    <DataContext.Provider
      value={{
        accounts,
        transactions,
        goldBalance,
        cashBalance,
        setAccounts,
        setTransactions,
        loadData
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

// این خط جدید برای راحتی استفاده در صفحات
export const useData = () => useContext(DataContext);
