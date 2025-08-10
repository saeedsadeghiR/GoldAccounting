import React from "react";

const AccountFilter = ({ accounts, selected, onSelect }) => {
  return (
    <div className="flex flex-wrap gap-2 p-2">
      <button
        className={`px-3 py-1 rounded border ${
          selected === "all" ? "bg-blue-600 text-white" : "bg-white"
        }`}
        onClick={() => onSelect("all")}
      >
        همه
      </button>
      {accounts.map((acc) => (
        <button
          key={acc.id}
          className={`px-3 py-1 rounded border ${
            selected === acc.id ? "bg-blue-600 text-white" : "bg-white"
          }`}
          onClick={() => onSelect(acc.id)}
        >
          {acc.name}
        </button>
      ))}
    </div>
  );
};

export default AccountFilter;
