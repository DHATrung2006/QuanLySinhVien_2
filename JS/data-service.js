
import { SinhVien } from "./models.js";

export class DanhSachSV {
    constructor() {
        this.danhSach = [];
    }

    // Thêm SV mới vào danh sách
    themSV(newSV) {
        // Nguyên tắc Immutability: Tạo Array mới khi thay đổi
        this.danhSach = [...this.danhSach, newSV];
        return true; // Trả về true để báo thành công
    }

    // Xóa SV theo mãSV
    xoaSV(maSV) {
        // Bắt buộc: Sử dụng Array Method .filter() để tạo Array mới
        const danhSachMoi = this.danhSach.filter(sv => sv.maSV !== maSV);

        if (danhSachMoi.length === this.danhSach.length) {
            return false; // Không tìm thấy SV để xóa
        }

        this.danhSach = danhSachMoi;
        return true; // Xóa thành công
    }

    // Cập nhật thông tin SV theo mãSV
    capNhatSV(maSV, updatedSVData) {
        const index = this.danhSach.findIndex(sv => sv.maSV === maSV);

        if (index === -1) {
            return false; // Không tìm thấy SV
        }

        // Tạo bản sao danh sách mới và bản sao đối tượng SinhVien mới
        this.danhSach = this.danhSach.map((sv, i) => {
            if (i === index) {
                // Bắt buộc: Sử dụng Spread Operator (...) để tạo bản sao đối tượng
                // Đảm bảo không thay đổi đối tượng gốc
                return new SinhVien(
                    updatedSVData.maSV,
                    updatedSVData.tenSV,
                    updatedSVData.diemToan,
                    updatedSVData.diemVan
                );
            }
            return sv; // Giữ nguyên các SV khác
        });

        return true; // Cập nhật thành công
    }

    // Phương thức tìm kiếm (có thể cần cho Cập nhật/Xóa)
    timSV(maSV) {
        return this.danhSach.find(sv => sv.maSV === maSV);
    }
}