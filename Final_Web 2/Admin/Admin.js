
// ================= DATA LAPORAN =================

const reports = [

    {
        id: "PGD-2025-0148",
        image: "../AssetUmum/Proyektor.jpeg",
        title: "Proyektor Ruang 3.12 Tidak Berfungsi",
        location: "Gedung Fakultas Teknik, Ruang 3.12",
        category: "Elektronik",
        date: "12 Mei 2025, 10.24 WIB",
        description: "Fasilitas yang dilaporkan tidak dapat berfungsi dengan baik dan mengganggu kegiatan perkuliahan. Mohon untuk dapat segera dilakukan pemeriksaan dan perbaikan.",
        reporter: "Aditya Pratama",
        nim: "2204110082 - Teknik Informatika",
        status: "Diproses",
        note: ""
    },

    {
        id: "PGD-2025-0147",
        image: "../AssetUmum/KeranAir.png",
        title: "Keran Air Toilet Bocor",
        location: "Gedung Perpustakaan, Lantai 2",
        category: "Sanitasi",
        date: "11 Mei 2025, 09.15 WIB",
        description: "Keran air pada toilet mengalami kebocoran sehingga menyebabkan air terus mengalir dan lantai menjadi basah.",
        reporter: "Nabila Putri",
        nim: "2204110090 - Teknik Informatika",
        status: "Menunggu",
        note: ""
    },

    {
        id: "PGD-2025-0143",
        image: "../AssetUmum/Kursi.jpeg",
        title: "Kursi Belajar Perlu Diganti",
        location: "Gedung Kuliah Bersama, Ruang 1.05",
        category: "Furnitur",
        date: "9 Mei 2025, 13.20 WIB",
        description: "Beberapa kursi belajar mengalami kerusakan pada bagian kaki dan tidak nyaman digunakan mahasiswa.",
        reporter: "Rizky Ramadhan",
        nim: "2204110075 - Teknik Informatika",
        status: "Selesai",
        note: ""
    },

    {
        id: "PGD-2025-0139",
        image: "../AssetUmum/Lampu.jpeg",
        title: "Lampu Koridor Mati",
        location: "Gedung Rektorat, Lantai 3",
        category: "Kelistrikan",
        date: "8 Mei 2025, 08.30 WIB",
        description: "Lampu pada koridor lantai 3 tidak menyala sehingga area menjadi gelap ketika malam hari.",
        reporter: "Sarah Aulia",
        nim: "2204110068 - Teknik Informatika",
        status: "Diproses",
        note: ""
    },

    {
        id: "PGD-2025-0135",
        image: "../AssetUmum/AC.jpeg",
        title: "AC Ruang Kuliah Tidak Dingin",
        location: "Gedung Fakultas Teknik, Ruang 2.04",
        category: "Elektronik",
        date: "7 Mei 2025, 11.00 WIB",
        description: "Pendingin ruangan tidak menghasilkan udara dingin sehingga mengganggu kenyamanan kegiatan perkuliahan.",
        reporter: "Fajar Maulana",
        nim: "2204110055 - Teknik Informatika",
        status: "Menunggu",
        note: ""
    }

];


// ================= VARIABEL =================

let selectedReport = reports[0];

let activeTab = "Semua";

let selectedStatus = selectedReport.status;


// ================= ELEMENT HTML =================

const reportList = document.getElementById("reportList");

const searchInput = document.getElementById("searchInput");

const statusOptions = document.querySelectorAll(".status-option");


// ================= TAMPILKAN CARD =================

function renderReports() {

    const keyword = searchInput.value.toLowerCase();

    const filteredReports = reports.filter(report => {

        const matchSearch =
            report.id.toLowerCase().includes(keyword) ||
            report.title.toLowerCase().includes(keyword) ||
            report.reporter.toLowerCase().includes(keyword);

        const matchTab =
            activeTab === "Semua" || report.status === activeTab;

        return matchSearch && matchTab;

    });


    reportList.innerHTML = "";


    if (filteredReports.length === 0) {

        reportList.innerHTML = `
            <div class="empty-state">
                Tidak ada laporan yang ditemukan.
            </div>
        `;

        return;
    }


    filteredReports.forEach(report => {

        const card = document.createElement("div");

        card.className = "report-item";

        if (report.id === selectedReport.id) {
            card.classList.add("active");
        }


        card.innerHTML = `

            <div class="report-thumbnail">
                <img src="${report.image}" alt="${report.title}">
            </div>

            <div class="report-summary">

                <div class="report-top">

                    <small>${report.id}</small>

                    <span class="badge badge-${report.status.toLowerCase()}">
                        ${report.status}
                    </span>

                </div>

                <h3>${report.title}</h3>

                <p>⌖ ${report.location}</p>

                <p>▢ ${report.date} · ${report.reporter}</p>

            </div>

            <span class="report-arrow">›</span>

        `;


        card.addEventListener("click", () => {

            selectedReport = report;

            selectedStatus = report.status;

            renderReports();

            showDetail();

        });


        reportList.appendChild(card);

    });

}


// ================= DETAIL LAPORAN =================

function showDetail() {

    const report = selectedReport;

    document.getElementById("detailTicket").textContent = report.id;

    document.getElementById("detailTitle").textContent = report.title;

    const detailPhoto = document.getElementById("detailPhoto");
    detailPhoto.src = report.image;
    detailPhoto.alt = `Foto ${report.title}`;

    document.getElementById("detailLocation").textContent = report.location;

    document.getElementById("detailCategory").textContent = report.category;

    document.getElementById("detailDate").textContent = report.date;

    document.getElementById("detailDescription").textContent = report.description;

    document.getElementById("detailReporter").textContent = report.reporter;

    document.getElementById("detailNim").textContent = report.nim;

    document.getElementById("detailInitial").textContent =
        report.reporter.split(" ").map(word => word[0]).join("").substring(0, 2).toUpperCase();

    document.getElementById("adminNote").value = report.note;


    selectedStatus = report.status;


    // Memperbarui tombol status

    statusOptions.forEach(button => {

        button.classList.remove("selected");

        if (button.dataset.value === selectedStatus) {
            button.classList.add("selected");
        }

    });

}


// ================= PILIH STATUS =================

statusOptions.forEach(button => {

    button.addEventListener("click", () => {

        selectedStatus = button.dataset.value;

        statusOptions.forEach(option => {
            option.classList.remove("selected");
        });

        button.classList.add("selected");

    });

});


// ================= SIMPAN STATUS =================

document.getElementById("saveBtn").addEventListener("click", () => {

    selectedReport.status = selectedStatus;

    selectedReport.note = document.getElementById("adminNote").value;

    renderReports();

    updateCounts();

    showToast("Status pengaduan berhasil diperbarui!");

});


// ================= FILTER TAB =================

document.querySelectorAll(".tab").forEach(tab => {

    tab.addEventListener("click", () => {

        activeTab = tab.dataset.status;

        document.querySelectorAll(".tab").forEach(item => {
            item.classList.remove("active");
        });

        tab.classList.add("active");

        renderReports();

    });

});


// ================= FILTER PENCARIAN =================

searchInput.addEventListener("input", renderReports);


// ================= HITUNG JUMLAH STATUS =================

function updateCounts() {

    document.getElementById("countSemua").textContent = reports.length;

    document.getElementById("countMenunggu").textContent =
        reports.filter(r => r.status === "Menunggu").length;

    document.getElementById("countDiproses").textContent =
        reports.filter(r => r.status === "Diproses").length;

    document.getElementById("countSelesai").textContent =
        reports.filter(r => r.status === "Selesai").length;

}


// ================= POPUP NOTIFIKASI =================

let toastTimer;

function showToast(message) {

    const toast = document.getElementById("toast");

    document.getElementById("toastMessage").textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}


// ================= EKSPOR DATA =================

document.getElementById("exportBtn").addEventListener("click", () => {

    showToast("Ekspor data berhasil!");

});


// ================= NAVIGASI ADMIN =================

document.getElementById("viewSiteBtn").addEventListener("click", () => {

    window.location.href = "../index.html";

});

document.getElementById("logoutBtn").addEventListener("click", () => {

    window.location.href = "../Login/Login.html";

});


// ================= INISIALISASI =================

renderReports();

showDetail();

updateCounts();
