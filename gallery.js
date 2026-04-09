// Hàm mới: Chạy khi trang web vừa load xong
function addTabIndex() {
    // a. In ra console.log để kiểm tra sự kiện
    console.log("Sự kiện onload đã kích hoạt! Đang thiết lập tabindex cho ảnh...");

    // Tìm tất cả các ảnh có class là 'preview'
    let images = document.querySelectorAll('.preview');

    // b & c. Viết vòng lặp for để gắn tabindex cho từng ảnh
    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute('tabindex', '0');
        console.log("Đã thêm tabindex cho ảnh thứ: " + (i + 1));
    }
}

// Hàm cũ: Cập nhật nội dung khi di chuột hoặc focus
function upDate(previewPic) {
    let imageDiv = document.getElementById('image');
    imageDiv.innerHTML = previewPic.alt;
    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

// Hàm cũ: Xóa nội dung khi đưa chuột ra ngoài hoặc mất focus
function undo() {
    let imageDiv = document.getElementById('image');
    imageDiv.style.backgroundImage = "url('')";
    imageDiv.innerHTML = "Hover or Tab over an image below to display here.";
}