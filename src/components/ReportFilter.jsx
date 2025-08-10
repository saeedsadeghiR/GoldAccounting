import React from "react";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persianFa from "react-date-object/locales/persian_fa";

const ReportFilter = ({ filters, setFilters, accounts }) => {
  const updateField = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
      <div>
        <label className="text-sm">از تاریخ:</label>
        <DatePicker
          value={filters.fromDate}
          onChange={(date) => updateField("fromDate", date?.toDate?.() || "")}
          calendar={persian}
          locale={persianFa}
          inputClass="w-full border px-3 py-1 rounded"
        />
      </div>

      <div>
        <label className="text-sm">تا تاریخ:</label>
        <DatePicker
          value={filters.toDate}
          onChange={(date) => updateField("toDate", date?.toDate?.() || "")}
          calendar={persian}
          locale={persianFa}
          inputClass="w-full border px-3 py-1 rounded"
        />
      </div>

      <div>
        <label className="text-sm">حساب:</label>
        <select
          value={filters.accountId}
          onChange={(e) => updateField("accountId", e.target.value)}
          className="w-full border px-3 py-1 rounded"
        >
          <option value="">همه</option>
          {accounts.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
      </div>

      <div className="md:col-span-3">
        <label className="text-sm">نوع تراکنش:</label>
        <input
          type="text"
          value={filters.type}
          onChange={(e) => updateField("type", e.target.value)}
          placeholder="مثلاً فروش یا آبشده"
          className="w-full border px-3 py-1 rounded"
        />
      </div>
    </div>
  );
};

export default ReportFilter;
