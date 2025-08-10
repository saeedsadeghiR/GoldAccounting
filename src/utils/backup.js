// ذخیره بکاپ در فایل JSON و ارائه برای دانلود
export function exportBackup(data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "backup.json";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

// وارد کردن فایل JSON و بازیابی داده‌ها
export function importBackup(callback) {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "application/json";

  input.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        callback(data); // داده‌های وارد شده را به تابع callback بده
      } catch (err) {
        alert("فایل معتبر نیست.");
      }
    };
    reader.readAsText(file);
  });

  input.click();
}
