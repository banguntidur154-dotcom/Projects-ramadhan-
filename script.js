// ambil data dari localStorage
let data = JSON.parse(localStorage.getItem("dataUang")) || [];

document.addEventListener("DOMContentLoaded", function(){
  tampil();
});

// tambah data
function tambahdata(){
  let ket = document.getElementById("ket").value;
  let tipe = document.getElementById("tipe").value;
  let jumlah = parseInt(document.getElementById("jumlah").value);

  // validasi
  if(!ket || !jumlah){
    alert("Isi dulu datanya!");
    return;
  }

  data.push({ ket, tipe, jumlah });

  // simpan
  localStorage.setItem("dataUang", JSON.stringify(data));

  tampil();
}

// tampilkan data
function tampil(){
  let list = document.getElementById("list");
  list.innerHTML = "";

  let totalMasuk = 0;
  let totalKeluar = 0;

  data.forEach((item, index) => {
    let li = document.createElement("li");
    li.textContent = `${item.ket} - ${item.tipe} - ${item.jumlah}`;

    // tombol hapus
    let btn = document.createElement("button");
    btn.textContent = "hapus";
    btn.onclick = function(){
      data.splice(index, 1);
      localStorage.setItem("dataUang", JSON.stringify(data));
      tampil();
    };

    li.appendChild(btn);
    list.appendChild(li);

    // hitung total
    if(item.tipe === "masuk"){
      totalMasuk += item.jumlah;
    } else {
      totalKeluar += item.jumlah;
    }
  });

  // tampilkan hasil
  document.getElementById("masuk").textContent = totalMasuk;
  document.getElementById("keluar").textContent = totalKeluar;
  document.getElementById("sisa").textContent = totalMasuk - totalKeluar;

  // update grafik
  updateChart(totalMasuk, totalKeluar);
}

// grafik
let chart;

function updateChart(masuk, keluar){
  let ctx = document.getElementById("chart").getContext("2d");

  if(chart){
    chart.destroy();
  }

  chart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Masuk", "Keluar"],
      datasets: [{
        data: [masuk, keluar]
      }]
    }
  });
}