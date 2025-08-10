import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const exportToPDF = (transactions) => {
  const doc = new jsPDF("p", "mm", "a4");

  doc.setFont("times");
  doc.setFontSize(16);
  doc.text("گزارش تراکنش‌ها", 105, 15, { align: "center" });

  const rows = transactions.map((t, i) => [
    i + 1,
    new Date(t.createdAt).toLocaleDateString("fa-IR"),
    t.type,
    t.label || "-",
    t.goldWeight || "-",
    t.cashAmount?.toLocaleString("fa-IR") || "-",
  ]);

  autoTable(doc, {
    head: [["#", "تاریخ", "نوع", "برچسب", "وزن", "مبلغ"]],
    body: rows,
    margin: { top: 25 },
    styles: { font: "iran", fontSize: 10, halign: "center" },
  });

  doc.save("transactions_report.pdf");
};

export const exportToCSV = (transactions) => {
  const headers = ["تاریخ", "نوع", "برچسب", "وزن", "مبلغ"];
  const rows = transactions.map((t) => [
    new Date(t.createdAt).toLocaleDateString("fa-IR"),
    t.type,
    t.label || "-",
    t.goldWeight || "-",
    t.cashAmount || "-",
  ]);

  let csvContent =
    "data:text/csv;charset=utf-8,\uFEFF" +
    [headers, ...rows].map((e) => e.join(",")).join("\n");

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", "transactions_report.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
