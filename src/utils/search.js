// فیلتر تراکنش‌ها بر اساس فیلترهای انتخابی (حساب، نوع، تاریخ، عیار و ...)
export const filterTransactions = (transactions, filters) => {
  return transactions.filter((t) => {
    const matchAccount =
      !filters.accountId || t.accountId === filters.accountId;

    const matchType = !filters.type || t.type === filters.type;

    const matchFromDate =
      !filters.fromDate || new Date(t.date) >= new Date(filters.fromDate);

    const matchToDate =
      !filters.toDate || new Date(t.date) <= new Date(filters.toDate);

    const matchKarat =
      !filters.karat || parseFloat(t.karat) === parseFloat(filters.karat);

    return (
      matchAccount &&
      matchType &&
      matchFromDate &&
      matchToDate &&
      matchKarat
    );
  });
};
