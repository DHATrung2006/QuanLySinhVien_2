
export class SinhVien {
    constructor(_maSV, _tenSV, _diemToan, _diemVan) {
        this.maSV = _maSV;
        this.tenSV = _tenSV;
        // Chuyển đổi và kiểm tra NaN (tối ưu hóa việc kiểm tra điểm sau khi nhập)
        this.diemToan = parseFloat(_diemToan);
        this.diemVan = parseFloat(_diemVan);
    }

    tinhDiemTB() {
        // Kiểm tra nếu điểm không hợp lệ (NaN) thì trả về 0
        if (isNaN(this.diemToan) || isNaN(this.diemVan)) {
            return 0; // Trả về 0 
        }
        return parseFloat(((this.diemToan + this.diemVan) / 2).toFixed(1));
    }

    xepLoai() {
        const dtb = this.tinhDiemTB();

        if (dtb >= 8) {
            return "Giỏi";
        } else if (dtb >= 6.5) {
            return "Khá";
        } else if (dtb >= 5) {
            return "Trung bình";
        } else {
            return "Yếu";
        }
    }
}