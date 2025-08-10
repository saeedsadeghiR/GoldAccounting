import React from "react";

const tagColors = {
  نقدی: "bg-green-500",
  قسطی: "bg-yellow-500",
  مرجوعی: "bg-red-500",
  آبشده: "bg-indigo-500",
  تخفیف: "bg-purple-500",
};

const TagLabel = ({ tag }) => {
  if (!tag) return null;

  const color = tagColors[tag] || "bg-gray-400";

  return (
    <span
      className={`inline-block text-xs text-white px-2 py-1 rounded-full ${color}`}
    >
      {tag}
    </span>
  );
};

export default TagLabel;
