// =====================================================
// CONTACT FORM
// =====================================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        // Mencegah form melakukan reload halaman
        event.preventDefault();

        // Mengambil isi input
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        // Validasi nama
        if (name === "") {
            alert("Silakan masukkan nama Anda.");
            return;
        }

        // Validasi email
        if (email === "") {
            alert("Silakan masukkan email Anda.");
            return;
        }

        // Validasi pesan
        if (message === "") {
            alert("Silakan tuliskan pesan Anda.");
            return;
        }

        alert("Pesan berhasil dikirim.");

        // Mengosongkan form
        contactForm.reset();

    });

}

// =====================================================
// NAVBAR SHADOW
// =====================================================

window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 30) {
        navbar.classList.add("shadow");
    } else {
        navbar.classList.remove("shadow");
    }

});

// =====================================================
// ACTIVE NAVIGATION
// =====================================================

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});

// =====================================================
// SCROLL TO TOP
// =====================================================

window.addEventListener("load", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// =====================================================
// TANYA AI (SIMULASI)
// =====================================================

const sendButton = document.getElementById("sendQuestion");
const questionInput = document.getElementById("userQuestion");
const chatBox = document.getElementById("chatBox");

if (sendButton) {

    sendButton.addEventListener("click", function () {

        // Mengambil pertanyaan dari input
        const question = questionInput.value.trim();

        // Jika kosong, tidak melakukan apa-apa
        if (question === "") {
            return;
        }

        // Menampilkan pesan user
        chatBox.innerHTML += `
            <div class="d-flex justify-content-end mb-3">

                <div class="bg-warning rounded p-3">

                    ${question}

                </div>

            </div>
        `;

        // Jawaban AI (simulasi)
        chatBox.innerHTML += `
            <div class="d-flex mb-3">

                <div class="me-2">
                    🤖
                </div>

                <div class="bg-white rounded p-3 shadow-sm">

                    <strong>Kedai AI</strong>

                    <p class="mb-0 mt-2">

                        AI sedang tidak tersedia.<br>
                        Silakan coba lagi nanti.

                    </p>

                </div>

            </div>
        `;

        // Scroll otomatis ke bawah
        chatBox.scrollTop = chatBox.scrollHeight;

        // Mengosongkan input
        questionInput.value = "";

    });

}

// =====================================================
// ENTER KEY
// =====================================================

if (questionInput) {

    questionInput.addEventListener("keypress", function (event) {

        if (event.key === "Enter") {

            event.preventDefault();

            sendButton.click();

        }

    });

}

// =====================================================
// CONSOLE
// =====================================================

console.log("Kedai Bu Yanti loaded successfully.");