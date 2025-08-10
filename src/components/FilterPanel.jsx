import React from "react";

const FilterPanel = ({ filters, onFilterChange }) => {
  return (
    <div className="flex flex-col gap-2 p-4 bg-gray-100 rounded">
      <input
        type="text"
        placeholder="جستجو..."
        className="input"
        value={filters.query || ""}
        onChange={(e) => onFilterChange({ query: e.target.value })}
      />
      {/* سایر فیلترها */}
    </div>
  );
};

export default FilterPanel;
