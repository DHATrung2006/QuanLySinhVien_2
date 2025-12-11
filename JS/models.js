export class SinhVien{
    constructor(_maSV, _tenSV, _diemToan, _diemVan){
        this.maSV = _maSV;
        this.tenSV = _tenSV;
        this.diemToan = parseFloat(_diemToan);
        this.diemVan = parseFloat(_diemVan);

        if (isNaN(this.diemToan) || isNaN(this.diemVan)) {
            alert("Điểm phải nhập từ 0 đến 10!");
        }
    }

    tinhDiemTB(){
        return parseFloat(((this.diemToan + this.diemVan) / 2).toFixed(1));
    }

    xepLoai(){
        const dtb = this.tinhDiemTB();

        if(dtb >= 8){
            return "Giỏi";
        }else if(dtb >= 6.5){
            return "Khá";
        }else if(dtb >= 5){
            return "Trung bình";
        }else{
            return "Yếu";
        }
    }
}