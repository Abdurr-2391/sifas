// ======================================
// DATA FAKULTAS DAN PROGRAM STUDI UIN
// ======================================

const dataFakultas = {
    "Fakultas Syariah dan Hukum": [
        "Hukum Keluarga Islam",
        "Hukum Tatanegara",
        "Perbandingan Mazhab dan Hukum",
        "Ilmu Hukum",
        "Ilmu Falak",
        "Hukum Ekonomi Syariah"
    ],

    "Fakultas Tarbiyah dan Keguruan": [
        "Pendidikan Agama Islam",
        "Pendidikan Bahasa Arab",
        "Manajemen Pendidikan Islam",
        "Pendidikan Bahasa Inggris",
        "Pendidikan Matematika",
        "Pendidikan Fisika",
        "Pendidikan Biologi",
        "Pendidikan Guru Madrasah Ibtidaiyah",
        "Pendidikan Islam Anak Usia Dini"
    ],

    "Fakultas Ushuluddin dan Filsafat": [
        "Akidah dan Filsafat Islam",
        "Studi Agama-agama",
        "Sosiologi Agama",
        "Ilmu Al-Qur'an dan Tafsir",
        "Ilmu Hadis",
        "Ilmu Politik",
        "Hubungan Internasional"
    ],

    "Fakultas Adab dan Humaniora": [
        "Bahasa dan Sastra Arab",
        "Sejarah Peradaban Islam",
        "Bahasa dan Sastra Inggris",
        "Ilmu Perpustakaan"
    ],

    "Fakultas Dakwah dan Komunikasi": [
        "Komunikasi dan Penyiaran Islam",
        "Bimbingan dan Penyuluhan Islam",
        "Pengembangan Masyarakat Islam",
        "Manajemen Dakwah",
        "Jurnalistik",
        "Ilmu Komunikasi",
        "Manajemen Haji dan Umrah",
        "Kesejahteraan Sosial"
    ],

    "Fakultas Sains dan Teknologi": [
        "Teknik Arsitektur",
        "Teknik Informatika",
        "Teknik Perencanaan Wilayah dan Kota",
        "Fisika",
        "Biologi",
        "Kimia",
        "Matematika",
        "Ilmu Peternakan",
        "Sistem Informasi"
    ],

    "Fakultas Ekonomi dan Bisnis Islam": [
        "Ekonomi Islam",
        "Ilmu Ekonomi",
        "Perbankan Syariah",
        "Manajemen",
        "Akuntansi"
    ],

    "Fakultas Kedokteran dan Ilmu Kesehatan": [
        "Farmasi",
        "Kesehatan Masyarakat",
        "Keperawatan",
        "Kebidanan",
        "Pendidikan Dokter"
    ]
};


// ======================================
// DATA GEDUNG FAKULTAS DAN LOKASI UMUM
// ======================================

const gedungFakultas = {
    "Fakultas Syariah dan Hukum": [
        "Gedung Fakultas Syariah dan Hukum"
    ],

    "Fakultas Tarbiyah dan Keguruan": [
        "Gedung Fakultas Tarbiyah dan Keguruan"
    ],

    "Fakultas Ushuluddin dan Filsafat": [
        "Gedung Fakultas Ushuluddin dan Filsafat"
    ],

    "Fakultas Adab dan Humaniora": [
        "Gedung Fakultas Adab dan Humaniora"
    ],

    "Fakultas Dakwah dan Komunikasi": [
        "Gedung Fakultas Dakwah dan Komunikasi"
    ],

    "Fakultas Sains dan Teknologi": [
        "Gedung Fakultas Sains dan Teknologi"
    ],

    "Fakultas Ekonomi dan Bisnis Islam": [
        "Gedung Fakultas Ekonomi dan Bisnis Islam"
    ],

    "Fakultas Kedokteran dan Ilmu Kesehatan": [
        "Gedung Fakultas Kedokteran dan Ilmu Kesehatan"
    ]
};

const lokasiUmum = [
    "Gedung Rektorat",
    "Perpustakaan Kampus",
    "Masjid Kampus",
    "Auditorium",
    "Gedung Pusat Kegiatan Mahasiswa",
    "Gedung Serbaguna",
    "Area Parkir Kampus",
    "Kantin Kampus",
    "Toilet Umum",
    "Lapangan Kampus",
    "Area Taman Kampus",
    "Jalan dan Koridor Kampus",
    "Laboratorium Terpadu",
    "Lokasi Umum Lainnya"
];


// ======================================
// MENGAMBIL ELEMEN HTML
// ======================================

const fakultas = document.getElementById("fakultas");
const prodi = document.getElementById("prodi");
const gedung = document.getElementById("gedung");

const foto = document.getElementById("foto");
const uploadArea = document.getElementById("uploadArea");
const previewContainer = document.getElementById("previewContainer");

const form = document.getElementById("complaintForm");
const successToast = document.getElementById("successToast");

let successToastTimer;


// ======================================
// MENAMPILKAN PILIHAN FAKULTAS
// ======================================

Object.keys(dataFakultas).forEach(nama => {
    const option = document.createElement("option");

    option.value = nama;
    option.textContent = nama;

    fakultas.appendChild(option);
});


// ======================================
// PILIH PROGRAM STUDI
// ======================================

fakultas.addEventListener("change", function () {

    const pilihan = this.value;

    prodi.innerHTML = '<option value="">Pilih program studi</option>';

    gedung.innerHTML = '<option value="">Pilih gedung / lokasi</option>';

    prodi.disabled = true;

    if (!pilihan) {
        prodi.innerHTML =
            '<option value="">Pilih fakultas terlebih dahulu</option>';

        gedung.innerHTML =
            '<option value="">Pilih fakultas terlebih dahulu</option>';

        return;
    }

    dataFakultas[pilihan].forEach(nama => {

        const option = document.createElement("option");

        option.value = nama;
        option.textContent = nama;

        prodi.appendChild(option);

    });

    prodi.disabled = false;

    // Gedung sesuai fakultas

    const daftarGedung = [
        ...gedungFakultas[pilihan],
        ...lokasiUmum
    ];

    daftarGedung.forEach(nama => {

        const option = document.createElement("option");

        option.value = nama;
        option.textContent = nama;

        gedung.appendChild(option);

    });

});


// ======================================
// PREVIEW FOTO
// ======================================

foto.addEventListener("change", function () {

    tampilkanFoto(this.files[0]);

});

function tampilkanFoto(file) {

    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {

        alert("Foto harus berformat JPG atau PNG.");

        foto.value = "";

        previewContainer.innerHTML = "";

        previewContainer.classList.remove("show");

        return;
    }

    if (file.size > 5 * 1024 * 1024) {

        alert("Ukuran foto maksimal 5 MB.");

        foto.value = "";

        previewContainer.innerHTML = "";

        previewContainer.classList.remove("show");

        return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {

        previewContainer.innerHTML = `
            <img src="${event.target.result}" alt="Preview foto">

            <div class="preview-details">
                <strong>${file.name}</strong>
                <small>${(file.size / 1024).toFixed(1)} KB</small>
            </div>

            <button type="button" class="remove-photo">
                Hapus
            </button>
        `;

        previewContainer.classList.add("show");

        previewContainer.querySelector(".remove-photo")
            .addEventListener("click", function () {

                foto.value = "";

                previewContainer.innerHTML = "";

                previewContainer.classList.remove("show");

            });

    };

    reader.readAsDataURL(file);
}


// ======================================
// DRAG AND DROP FOTO
// ======================================

uploadArea.addEventListener("dragover", function (event) {

    event.preventDefault();

    uploadArea.classList.add("dragging");

});

uploadArea.addEventListener("dragleave", function () {

    uploadArea.classList.remove("dragging");

});

uploadArea.addEventListener("drop", function (event) {

    event.preventDefault();

    uploadArea.classList.remove("dragging");

    const file = event.dataTransfer.files[0];

    if (!file) return;

    const dataTransfer = new DataTransfer();

    dataTransfer.items.add(file);

    foto.files = dataTransfer.files;

    tampilkanFoto(file);

});


// ======================================
// KIRIM PENGADUAN
// ======================================

form.addEventListener("submit", function (event) {

    event.preventDefault();

    // Validasi foto

    if (!foto.files.length) {

        alert("Silakan unggah foto fasilitas terlebih dahulu.");

        uploadArea.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        return;
    }

    if (!form.checkValidity()) {

        form.reportValidity();

        return;
    }

    // Mengosongkan formulir

    form.reset();

    // Mengembalikan pilihan program studi

    prodi.innerHTML =
        '<option value="">Pilih fakultas terlebih dahulu</option>';

    prodi.disabled = true;

    // Mengembalikan pilihan gedung

    gedung.innerHTML =
        '<option value="">Pilih fakultas terlebih dahulu</option>';

    // Menghapus preview foto

    previewContainer.innerHTML = "";

    previewContainer.classList.remove("show");

    clearTimeout(successToastTimer);
    successToast.hidden = false;
    successToast.classList.add("show");

    successToastTimer = setTimeout(() => {
        successToast.classList.remove("show");
        successToast.hidden = true;
    }, 5000);

});
