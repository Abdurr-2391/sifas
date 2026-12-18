/* =========================================
   SIFAS - JAVASCRIPT RIWAYAT PENGADUAN
========================================= */


/* DATA PENGADUAN */

const reports = [
    {
        ticket: "SIFAS-2026-0248",
        title: "Proyektor Ruang 3.12 Tidak Berfungsi",
        location: "Gedung Fakultas Sains dan Teknologi, Ruang 3.12",
        category: "Elektronik",
        date: "2026-05-12",
        status: "Diproses",
        image: "../AssetUmum/Proyektor.jpeg"
    },
    {
        ticket: "SIFAS-2026-0247",
        title: "Keran Air Toilet Bocor",
        location: "Gedung Perpustakaan, Lantai 2",
        category: "Sanitasi",
        date: "2026-05-11",
        status: "Menunggu",
        image: "../AssetUmum/KeranAir.png"
    },
    {
        ticket: "SIFAS-2026-0246",
        title: "Kursi Belajar Perlu Diganti",
        location: "Gedung Kuliah Bersama, Ruang 1.05",
        category: "Furnitur",
        date: "2026-05-09",
        status: "Selesai",
        image: "../AssetUmum/Kursi.jpeg"
    },
    {
        ticket: "SIFAS-2026-0245",
        title: "Lampu Koridor Mati",
        location: "Gedung Rektorat, Lantai 3",
        category: "Elektronik",
        date: "2026-05-08",
        status: "Diproses",
        image: "../AssetUmum/Lampu.jpeg"
    },
    {
        ticket: "SIFAS-2026-0244",
        title: "AC Ruang Kelas Tidak Dingin",
        location: "Fakultas Ekonomi dan Bisnis Islam, Ruang 2.08",
        category: "Elektronik",
        date: "2026-05-07",
        status: "Menunggu",
        image: "../AssetUmum/AC.jpeg"
    }
];


/* AMBIL ELEMEN HTML */

const reportList = document.getElementById("reportList");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const statusFilter = document.getElementById("statusFilter");
const resultCount = document.getElementById("resultCount");
const emptyMessage = document.getElementById("emptyMessage");


/* FORMAT TANGGAL */

function formatDate(date) {
    return new Date(date + "T00:00:00").toLocaleDateString(
        "id-ID",
        {
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );
}


/* KELAS STATUS */

function getStatusClass(status) {
    switch (status) {
        case "Diproses":
            return "status-diproses";
        case "Selesai":
            return "status-selesai";
        default:
            return "status-menunggu";
    }
}


/* IKON STATUS */

function getStatusIcon(status) {
    switch (status) {
        case "Diproses":
            return `
                <svg xmlns="http://www.w3.org/2000/svg"
                     width="14"
                     height="14"
                     viewBox="0 0 24 24"
                     fill="none"
                     stroke="currentColor"
                     stroke-width="2"
                     stroke-linecap="round"
                     stroke-linejoin="round">
                    <path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4L14 12l-2-2z"/>
                </svg>
            `;
        case "Selesai":
            return "✓";
        default:
            return "◷";
    }
}


/* IKON LOKASI MAP PIN */

const locationIcon = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="16"
         height="16"
         viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="2"
         stroke-linecap="round"
         stroke-linejoin="round">
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/>
        <circle cx="12" cy="10" r="2.5"/>
    </svg>
`;


/* IKON KALENDER */

const calendarIcon = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="16"
         height="16"
         viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="2"
         stroke-linecap="round"
         stroke-linejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2"/>
        <path d="M16 2v4M8 2v4M3 10h18"/>
    </svg>
`;


/* IKON KATEGORI FILTER */

const categoryIcon = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="16"
         height="16"
         viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="2"
         stroke-linecap="round"
         stroke-linejoin="round">
        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
    </svg>
`;


/* MENAMPILKAN PENGADUAN */

function displayReports() {

    const keyword = searchInput.value.toLowerCase().trim();
    const category = categoryFilter.value;
    const status = statusFilter.value;

    let filteredReports = [...reports];


    /* PENCARIAN */

    if (keyword) {
        filteredReports = filteredReports.filter(report => {
            return (
                report.title.toLowerCase().includes(keyword) ||
                report.location.toLowerCase().includes(keyword) ||
                report.ticket.toLowerCase().includes(keyword)
            );
        });
    }


    /* FILTER KATEGORI */

    if (category) {
        filteredReports = filteredReports.filter(
            report => report.category === category
        );
    }


    /* FILTER STATUS */

    if (status) {
        filteredReports = filteredReports.filter(
            report => report.status === status
        );
    }


    /* UPDATE JUMLAH */

    resultCount.innerHTML =
        `Menampilkan <strong>${filteredReports.length} pengaduan</strong>`;


    /* TAMPILAN JIKA KOSONG */

    if (filteredReports.length === 0) {
        reportList.innerHTML = "";
        emptyMessage.hidden = false;
        return;
    }

    emptyMessage.hidden = true;


    /* MEMBUAT KARTU */

    reportList.innerHTML = filteredReports.map(report => `

        <article class="report-card">

            <img
                src="${report.image}"
                alt="${report.title}"
                class="report-image"
                loading="lazy"
            >

            <div class="report-info">

                <h3>${report.title}</h3>

                <div class="report-meta">

                    <span class="location-info">
                        ${locationIcon}
                        ${report.location}
                    </span>

                    <span class="category-info">
                        ${categoryIcon}
                        ${report.category}
                    </span>

                    <span class="date-info">
                        ${calendarIcon}
                        ${formatDate(report.date)}
                    </span>

                </div>

                <small class="report-ticket">
                    ${report.ticket}
                </small>

            </div>

            <span class="report-status ${getStatusClass(report.status)}">
                ${getStatusIcon(report.status)}
                ${report.status}
            </span>

        </article>

    `).join("");

}


/* EVENT PENCARIAN */

searchInput.addEventListener("input", displayReports);


/* EVENT KATEGORI */

categoryFilter.addEventListener("change", displayReports);


/* EVENT STATUS */

statusFilter.addEventListener("change", displayReports);


/* TAMPILKAN DATA PERTAMA KALI */

displayReports();
