import React from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const PDFButton = ({ targetId, filename = "report.pdf" }) => {
  const generatePDF = async () => {
    const input = document.getElementById(targetId);
    if (!input) return alert("محتوا برای چاپ پیدا نشد.");

    const canvas = await html2canvas(input, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pageWidth;
    const imgHeight = (canvas.height * pageWidth) / canvas.width;

    let position = 0;
    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);

    if (imgHeight > pageHeight) {
      while (position + pageHeight < imgHeight) {
        position -= pageHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      }
    }

    pdf.save(filename);
  };

  return (
    <button
      onClick={generatePDF}
      className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
    >
      📄 دانلود PDF
    </button>
  );
};

export default PDFButton;
