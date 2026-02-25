let tenSanPham = ["iPhone 15", "Samsung S23", "Oppo Reno", "Xiaomi 13", "Nokia C20"];
let giaSanPham = [1200, 900, 450, 600, 80];
let tonKho = [10, 5, 0, 8, 15];

let tiepTuc = true;

while (tiepTuc) {
  let luaChon = prompt(`--- HỆ THỐNG QUẢN LÝ KHO HÀNG ---
1. Lọc sản phẩm cao cấp (>500)
2. Kiểm định trạng thái dữ liệu (Hết hàng/Giá sàn)
3. Phân tích giá trị vốn hóa (Tổng tài sản)
4. Triển khai chiến dịch chiết khấu (Giảm 10%)
5. Truy vấn sản phẩm theo từ khóa
6. Báo cáo tình trạng tồn kho
7. Thoát chương trình

Vui lòng nhập lựa chọn của bạn (1-7):`);

 

  switch (Number(luaChon)) {
    case 1:
      let sanPhamCaoCap = [];
      for (let i = 0; i < tenSanPham.length; i++) {
        if (giaSanPham[i] > 500) {
          sanPhamCaoCap.push(tenSanPham[i]);
        }
      }
      let thongBao1;
      if (sanPhamCaoCap.length > 0) {
        thongBao1 = sanPhamCaoCap.join(", ");
      } else {
        thongBao1 = "Không có sản phẩm nào";
      }
      alert("Danh sách sản phẩm cao cấp (>500):\n" + thongBao1);
      break;

    case 2:
      let coHetHang = tonKho.some((s) => s === 0);
      let tatCaTren100 = giaSanPham.every((p) => p > 100);
      
      let ketQuaHetHang;
      if (coHetHang) {
        ketQuaHetHang = "Có";
      } else {
        ketQuaHetHang = "Không";
      }
      
      let ketQuaTren100;
      if (tatCaTren100) {
        ketQuaTren100 = "Đúng";
      } else {
        ketQuaTren100 = "Sai";
      }
      
      alert("Kết quả kiểm định:\n- Có sản phẩm hết hàng: " + ketQuaHetHang + "\n- Tất cả sản phẩm giá > 100: " + ketQuaTren100);
      break;

    case 3:
      let tongGiaTri = 0;
      for (let i = 0; i < giaSanPham.length; i++) {
        tongGiaTri = tongGiaTri + giaSanPham[i] * tonKho[i];
      }
      alert("Tổng giá trị tài sản hiện có trong kho: " + tongGiaTri.toLocaleString() + " USD");
      break;

    case 4:
      for (let i = 0; i < giaSanPham.length; i++) {
        giaSanPham[i] = giaSanPham[i] * 0.9;
      }
      alert("Đã cập nhật giảm giá 10% cho toàn bộ sản phẩm!");
      break;

    case 5:
     
      alert("Em chưa làm được ạ");
      break;

    case 6:
      alert("Em chưa làm được ạ");
      break;

    case 7:
      tiepTuc = false;
      alert("Đã thoát chương trình. Hẹn gặp lại!");
      break;

    default:
      alert("Lựa chọn không hợp lệ. Vui lòng nhập từ 1 đến 7.");
      break;
  }
}