
let tbody = document.getElementById("cart-body");
let count = document.getElementById("cart-count");
let total = document.getElementById("cart-total");

let soLuong = 0;
let tongTien = 0;

function themMon(ten, gia) {
    soLuong++;
    tongTien = tongTien + gia;

    tbody.innerHTML +=
        "<tr>" +
        "<td>" + ten + "</td>" +
        "<td>" + gia + " đ</td>" +
        "<td>1</td>" +
        "<td>" + gia + " đ</td>" +
        "</tr>";

    count.innerHTML = soLuong;
    total.innerHTML = tongTien + " đ";
}

function xoaGio() {
    tbody.innerHTML = "<tr><td colspan='4'>Giỏ trống</td></tr>";

    soLuong = 0;
    tongTien = 0;

    count.innerHTML = 0;
    total.innerHTML = "0 đ";
}
