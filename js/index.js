
let LUONG_1_NGAY = 100000;


document.querySelector('#formLuong').onsubmit = function (event) {
    event.preventDefault(); 

    tinhLuong();
};


function tinhLuong() {
    // input
    let soNgayLam = document.querySelector('#soNgayLam').value;

    // process
    let luong = LUONG_1_NGAY * soNgayLam;

    // output
    document.querySelector('#ketQuab1').innerHTML =
        `Tiền lương của bạn là: ${luong.toLocaleString()} VNĐ`;
}


//Bài 2
document.querySelector('#formTrungBinh').onsubmit= function(event) {
    event.preventDefault(); 
    tinhTrungBinh();
}

function tinhTrungBinh() {
    
    //input
    let so1 =+document.querySelector('#so1').value;
    let so2 =+document.querySelector('#so2').value;
    let so3 =+document.querySelector('#so3').value;
    let so4 =+document.querySelector('#so4').value;
    let so5 =+document.querySelector('#so5').value;

    //process
    let tong= so1+so2+so3+so4+so5;
    let trungBinh= tong/5;
    
    //output
    document.querySelector('#ketQuab2').innerHTML=`Giá trị trung bình là: ${trungBinh}`;

}


//Bài 3
let gia_1USD =23500;

document.querySelector('#formQuyDoi').onsubmit=function(event) {
    event.preventDefault();
    quyDoiTien();

};

function quyDoiTien() {
    //input ép kiểu
    let usd =+document.querySelector('#usd').value;

    //process
    let vnd = usd * gia_1USD;

    let vndFormat = new Intl.NumberFormat('vn-VN').format(vnd);

    //output
    document.querySelector('#ketQuab3').innerHTML=`${usd} USD= ${vndFormat} VND`; 
    
}


//Bài 4
    document.querySelector('#formHCN').onsubmit=function(event) {
        event.preventDefault();
        tinhHCN();
    }
    
    function tinhHCN() {
    //input ép kiểu
    let chieuDai =+document.querySelector('#chieuDai').value;
    let chieuRong=+document.querySelector('#chieuRong').value;
    //process
    let dienTich= chieuDai * chieuRong;
    let chuVi= (chieuDai+chieuRong) *2;
    //output
    document.querySelector('#ketQuab4').innerHTML=`Diện tích: ${dienTich} <br>
    Chu vi:${chuVi}`;
}


//bài 5
document.querySelector('#formTong2So').onsubmit=function(event) {
    event.preventDefault();
    tinhTong2KySo();

}

function tinhTong2KySo() {
    //input
    let so=+document.querySelector('#so').value;

    //process
    let soHangDonVi= so %10;
    let soHangChuc = Math.floor(so/10);
    let tong= soHangDonVi+ soHangChuc;
    //output
    document.querySelector('#ketQuab5').innerHTML=`Tổng 2 ký số là: ${tong}`;
}
    





