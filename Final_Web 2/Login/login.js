// DATABASE AKUN ADMINISTRATOR SIFAS

// Membuat data akun administrator
const akunAdmin = [
    {
        email: "sifas@kampus.a.id",
        password: "sifas123"
    }
];

// Mengambil elemen HTML
const loginForm = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const message = document.getElementById("message");
const submitButton = loginForm.querySelector(".login-button");


// MENAMPILKAN DAN MENYEMBUNYIKAN PASSWORD
togglePassword.addEventListener("click", function() {

    if (password.type === "password") {

        password.type = "text";
        togglePassword.textContent = "Sembunyikan";

    } else {

        password.type = "password";
        togglePassword.textContent = "Lihat";

    }

});


// VALIDASI FORM LOGIN MENGGUNAKAN DATABASE JAVASCRIPT

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const emailValue = email.value.trim();
    const passwordValue = password.value;

    const akunDitemukan = akunAdmin.find(function(akun) {
        return akun.email === emailValue &&
               akun.password === passwordValue;
    });

    message.hidden = false;
    message.classList.remove("is-success", "is-error");

    if (!akunDitemukan) {
        message.classList.add("is-error");
        message.textContent = "Email atau kata sandi salah.";
        return;
    }

    message.classList.add("is-success");
    message.textContent = "Login berhasil! Mengalihkan ke halaman admin...";
    submitButton.disabled = true;

    window.setTimeout(() => {
        window.location.href = "../Admin/Admin.html";
    }, 1000);

});

loginForm.addEventListener("input", function() {
    if (message.classList.contains("is-error")) {
        message.hidden = true;
        message.textContent = "";
        message.classList.remove("is-error");
    }
});


// HUBUNGI PUSAT TEKNOLOGI INFORMASI
document.getElementById("contactAdmin")
.addEventListener("click", function(event) {

    event.preventDefault();

    alert(
        "Silakan hubungi Pusat Teknologi Informasi untuk bantuan akses."
    );

});