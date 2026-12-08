// Tương tác cho trang chủ: accordion "Kiến thức đã học" + đồng hồ + nút lên đầu trang
document.addEventListener("DOMContentLoaded", function () {
  // 1. Accordion
  var titles = document.querySelectorAll(".acc-title");
  titles.forEach(function (btn) {
    btn.addEventListener("click", function () {
      btn.parentElement.classList.toggle("open");
    });
  });

  // 2. Hiển thị ngày hôm nay ở footer
  var dateBox = document.getElementById("today");
  if (dateBox) {
    var d = new Date();
    dateBox.textContent = d.toLocaleDateString("vi-VN");
  }

  // 3. Đếm số từ của phần tự đánh giá (yêu cầu 100-150 từ)
  var reflection = document.getElementById("reflection-text");
  var counter = document.getElementById("word-count");
  if (reflection && counter) {
    var words = reflection.textContent.trim().split(/\s+/).length;
    counter.textContent = "(" + words + " từ)";
  }
});
