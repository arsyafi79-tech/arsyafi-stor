let keranjang = [];
function tambahKeranjang(nama, harga) {
  keranjang.push({nama: nama, harga: harga});
  alert(nama + " berhasil ditambahkan ke keranjang!");
  localStorage.setItem("keranjang", JSON.stringify(keranjang));
}