// CẤU HÌNH WEBSITE: chỉ chỉnh các giá trị được ghi chú.
const CONFIG = {
  // Dán URL Web App của Google Apps Script sau khi triển khai.
  // Để trống thì website chạy bằng dữ liệu minh họa.
  apiUrl: "https://script.google.com/macros/s/AKfycbxI60_tFUm9_D52sm-txmXPyE4rMxmC1PPFokfoh64Wsr0dJnK0pqv8Z6Y0CT4GjCgbuA/exec",
  demoMode: false,
  pageSize: 20,
  exams: [
    { id:"tiengAnhA1A2", sheet:"TA_A1_A2", title:"Tiếng Anh A1 – A2", icon:"📖", tone:"blue", open:1 },
    { id:"tiengAnhB1", sheet:"TA_B1", title:"Tiếng Anh B1", icon:"📖", tone:"purple", open:0 },
    { id:"tinHocNoiBo", sheet:"TH_NOI_BO", title:"Tin học nội bộ", icon:"🎓", tone:"teal", open:1 },
    { id:"tinHocBachKhoa", sheet:"TH_BACH_KHOA", title:"Tin học Bách Khoa", icon:"🎓", tone:"orange", open:1 }
  ]
};