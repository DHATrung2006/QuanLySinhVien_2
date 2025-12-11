// main.js
import { DanhSachSV } from "./data-service.js";
import { SinhVien } from "./models.js";
import { getFormData, renderDanhSach, resetForm } from "./ui.js";

// Khởi tạo đối tượng quản lý danh sách
const dsSV = new DanhSachSV();
let isEditing = false;
let currentMaSV = ''; // Biến để lưu mã SV đang chỉnh sửa

// Hàm xử lý Thêm/Cập nhật SV
const handleSubmit = (event) => {
    event.preventDefault(); // Ngăn chặn reload trang
    const formData = getFormData();
    if (!formData) return;

    // Bắt buộc: Sử dụng Destructuring để trích xuất dữ liệu
    const { maSV, tenSV, diemToan, diemVan } = formData; 

    // Kiểm tra xem là Thêm mới hay Cập nhật
    if (isEditing) {
        // Cập nhật
        const newSV = new SinhVien(currentMaSV, tenSV, diemToan, diemVan);
        const success = dsSV.capNhatSV(currentMaSV, newSV);

        if (success) {
            alert(`Cập nhật sinh viên ${currentMaSV} thành công!`);
            isEditing = false;
            currentMaSV = '';
        } else {
            alert(`Không tìm thấy sinh viên ${currentMaSV} để cập nhật.`);
        }

    } else {
        // Thêm mới
        if (dsSV.timSV(maSV)) {
            alert(`Mã sinh viên ${maSV} đã tồn tại!`);
            return;
        }

        const newSV = new SinhVien(maSV, tenSV, diemToan, diemVan);
        dsSV.themSV(newSV);
        alert(`Thêm sinh viên ${maSV} thành công!`);
    }

    renderDanhSach(dsSV.danhSach); // Render lại danh sách
    resetForm(); // Xóa form
};

// Hàm xử lý các sự kiện Xóa/Sửa bằng Event Delegation
const handleAction = (event) => {
    // Bắt buộc: Sử dụng Event Delegation (kiểm tra target)
    const target = event.target;
    const maSV = target.dataset.maSv;

    if (!maSV) return;

    if (target.classList.contains('btn-xoa')) {
        if (confirm(`Bạn có chắc chắn muốn xóa sinh viên mã ${maSV}?`)) {
            const success = dsSV.xoaSV(maSV);
            if (success) {
                alert(`Đã xóa sinh viên ${maSV}.`);
                renderDanhSach(dsSV.danhSach); // Render lại
            } else {
                alert(`Không tìm thấy sinh viên ${maSV} để xóa.`);
            }
        }
    } else if (target.classList.contains('btn-sua')) {
        const svEdit = dsSV.timSV(maSV);
        if (svEdit) {
            // Đổ dữ liệu lên form để chỉnh sửa
            document.getElementById('maSV').value = svEdit.maSV;
            document.getElementById('tenSV').value = svEdit.tenSV;
            document.getElementById('diemToan').value = svEdit.diemToan;
            document.getElementById('diemVan').value = svEdit.diemVan;
            
            // Chuyển sang trạng thái chỉnh sửa
            document.getElementById('maSV').disabled = true; // Không cho sửa mã SV
            isEditing = true;
            currentMaSV = svEdit.maSV;
        }
    }
};

// --- Khởi tạo ứng dụng ---
document.addEventListener('DOMContentLoaded', () => {
    // Gắn sự kiện cho form (Thêm/Cập nhật)
    const formSV = document.getElementById('formSinhVien');
    if (formSV) {
        formSV.addEventListener('submit', handleSubmit);
    }
    
    // Gắn sự kiện cho bảng (Xóa/Sửa - Event Delegation)
    const tbody = document.getElementById('tbodyDanhSach');
    if (tbody) {
        // Gắn sự kiện trên phần tử cha để quản lý sự kiện của các nút con
        tbody.addEventListener('click', handleAction);
    }

    // Hiển thị danh sách ban đầu (trống)
    renderDanhSach(dsSV.danhSach);
});