document.addEventListener("DOMContentLoaded", function () {
    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelectorAll(".nav-link");
    const chatForm = document.getElementById("aiChatForm");
    const chatBox = document.getElementById("chatBox");
    const questionInput = document.getElementById("userQuestion");
    const sendQuestion = document.getElementById("sendQuestion");
    const typingIndicator = document.getElementById("typingIndicator");
    const questionError = document.getElementById("questionError");
    const suggestionCards = document.querySelectorAll(".suggestion-card");
    const menuFilters = document.querySelectorAll(".menu-filter");
    const menuItems = document.querySelectorAll(".menu-item");
    const emptyMenu = document.getElementById("emptyMenu");
    const menuDetailModal = document.getElementById("menuDetailModal");

    function updateNavbar() {
        if (!navbar) {
            return;
        }

        if (window.scrollY > 30) {
            navbar.classList.add("shadow-sm");
        } else {
            navbar.classList.remove("shadow-sm");
        }
    }

    window.addEventListener("scroll", updateNavbar);
    updateNavbar();

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            this.classList.add("active");
        });
    });

    function getCurrentTime() {
        return new Date().toLocaleTimeString("id-ID", {
            hour: "2-digit",
            minute: "2-digit"
        });
    }

    function addUserMessage(message) {
        if (!chatBox) {
            return;
        }

        const messageWrapper = document.createElement("div");
        messageWrapper.className = "chat-message user-message";

        messageWrapper.innerHTML = `
            <div class="message-content">
                <span class="message-name">Kamu</span>
                <div class="message-bubble">
                    <p>${escapeHtml(message)}</p>
                </div>
                <span class="message-time">${getCurrentTime()}</span>
            </div>
        `;

        chatBox.appendChild(messageWrapper);
        scrollChatToBottom();
    }

    function addAiMessage(message) {
        if (!chatBox) {
            return;
        }

        const messageWrapper = document.createElement("div");
        messageWrapper.className = "chat-message ai-message";

        messageWrapper.innerHTML = `
            <div class="message-avatar">
                <i class="bi bi-cup-hot"></i>
            </div>
            <div class="message-content">
                <span class="message-name">Kedai AI</span>
                <div class="message-bubble">
                    <p>${message}</p>
                </div>
                <span class="message-time">${getCurrentTime()}</span>
            </div>
        `;

        chatBox.appendChild(messageWrapper);
        scrollChatToBottom();
    }

    function escapeHtml(text) {
        const div = document.createElement("div");
        div.textContent = text;
        return div.innerHTML;
    }

    function scrollChatToBottom() {
        if (!chatBox) {
            return;
        }

        chatBox.scrollTo({
            top: chatBox.scrollHeight,
            behavior: "smooth"
        });
    }

    function getAiResponse(question) {
        const text = question.toLowerCase();

        if (text.includes("kopi") && (text.includes("manis") || text.includes("tidak terlalu manis") || text.includes("gak terlalu manis"))) {
            return "Kalau kamu suka kopi yang tidak terlalu manis, aku rekomendasikan <strong>Americano</strong>. Harganya Rp15.000 dan rasanya lebih bold.";
        }

        if (text.includes("kopi susu") || text.includes("kopi susu")) {
            return "<strong>Kopi Susu</strong> bisa jadi pilihan kalau kamu suka kopi dengan rasa yang lebih lembut dan creamy. Harganya Rp18.000.";
        }

        if (text.includes("americano")) {
            return "<strong>Americano</strong> cocok untuk kamu yang suka rasa kopi lebih kuat. Harganya Rp15.000.";
        }

        if (text.includes("latte")) {
            return "<strong>Latte</strong> cocok kalau kamu suka rasa kopi yang lembut dan creamy. Harganya Rp22.000.";
        }

        if (text.includes("cappuccino")) {
            return "<strong>Cappuccino</strong> punya perpaduan espresso, susu, dan foam yang lembut. Harganya Rp20.000.";
        }

        if (text.includes("snack") || text.includes("makanan") || text.includes("cemilan") || text.includes("camilan")) {
            return "Untuk teman ngopi, kamu bisa pilih <strong>Roti Bakar</strong>, <strong>Pisang Goreng</strong>, atau <strong>Kentang Goreng</strong>. Semuanya cocok untuk dinikmati santai.";
        }

        if (text.includes("roti") || text.includes("roti bakar")) {
            return "<strong>Roti Bakar</strong> cocok untuk teman minum kopi. Harganya Rp14.000 dengan pilihan topping yang sederhana.";
        }

        if (text.includes("pisang") || text.includes("pisang goreng")) {
            return "<strong>Pisang Goreng</strong> bisa jadi pilihan snack rumahan yang ringan. Harganya Rp13.000.";
        }

        if (text.includes("kentang") || text.includes("kentang goreng")) {
            return "<strong>Kentang Goreng</strong> cocok untuk sharing bersama teman. Harganya Rp15.000.";
        }

        if (text.includes("sore") || text.includes("siang") || text.includes("pagi")) {
            return "Untuk sore hari, kamu bisa mencoba <strong>Teh Lemon</strong> kalau ingin sesuatu yang segar, atau <strong>Kopi Susu</strong> kalau ingin teman ngopi yang lebih creamy.";
        }

        if (text.includes("populer") || text.includes("favorit") || text.includes("terlaris")) {
            return "Menu yang paling sering dipilih pelanggan antara lain <strong>Kopi Susu</strong>, <strong>Americano</strong>, dan <strong>Roti Bakar</strong>.";
        }

        if (text.includes("harga") || text.includes("berapa")) {
            return "Harga menu di Kedai Bu Yanti cukup terjangkau, mulai dari sekitar <strong>Rp12.000</strong>. Kamu bisa melihat harga lengkapnya di halaman Menu.";
        }

        if (text.includes("menu")) {
            return "Kami punya pilihan <strong>kopi, non-kopi, dan snack rumahan</strong>. Kalau mau melihat semuanya, kamu bisa membuka halaman Menu.";
        }

        if (text.includes("wifi") || text.includes("internet")) {
            return "Kedai Bu Yanti menyediakan <strong>WiFi</strong> untuk menemani kamu belajar atau bekerja sambil menikmati menu.";
        }

        if (text.includes("colokan") || text.includes("charger")) {
            return "Tersedia <strong>colokan</strong> yang bisa digunakan pelanggan untuk mengisi daya perangkat.";
        }

        if (text.includes("buka") || text.includes("jam") || text.includes("operasional")) {
            return "Kedai Bu Yanti buka <strong>Senin–Jumat pukul 08.00–20.00 WIB</strong> dan <strong>Sabtu–Minggu pukul 08.00–21.00 WIB</strong>.";
        }

        if (text.includes("halo") || text.includes("hai") || text.includes("hi")) {
            return "Halo! Senang bisa membantu. Kamu bisa bertanya tentang <strong>menu, harga, rekomendasi kopi, snack, atau jam buka</strong>.";
        }

        return "Aku bisa membantu memberikan rekomendasi seputar <strong>menu, harga, kopi, snack, dan suasana Kedai Bu Yanti</strong>. Coba tanyakan sesuatu yang lebih spesifik ya.";
    }

    function setTypingState(show) {
        if (!typingIndicator) {
            return;
        }

        if (show) {
            typingIndicator.classList.remove("d-none");
            scrollChatToBottom();

            if (sendQuestion) {
                sendQuestion.disabled = true;
            }

            if (questionInput) {
                questionInput.disabled = true;
            }
        } else {
            typingIndicator.classList.add("d-none");

            if (sendQuestion) {
                sendQuestion.disabled = false;
            }

            if (questionInput) {
                questionInput.disabled = false;
            }
        }
    }

    function sendChatMessage() {
        if (!questionInput || !chatForm) {
            return;
        }

        const question = questionInput.value.trim();

        if (question === "") {
            questionError.classList.remove("d-none");
            questionInput.classList.add("is-invalid");
            questionInput.focus();
            return;
        }

        questionError.classList.add("d-none");
        questionInput.classList.remove("is-invalid");

        addUserMessage(question);
        questionInput.value = "";
        setTypingState(true);

        const response = getAiResponse(question);

        setTimeout(function () {
            setTypingState(false);
            addAiMessage(response);
            questionInput.focus();
        }, 1000);
    }

    if (chatForm) {
        chatForm.addEventListener("submit", function (event) {
            event.preventDefault();
            sendChatMessage();
        });
    }

    if (questionInput) {
        questionInput.addEventListener("input", function () {
            if (this.value.trim() !== "") {
                questionError.classList.add("d-none");
                this.classList.remove("is-invalid");
            }
        });
    }

    suggestionCards.forEach(function (card) {
        card.addEventListener("click", function () {
            const question = this.getAttribute("data-question");

            if (!questionInput) {
                return;
            }

            questionInput.value = question;
            questionInput.focus();
            questionError.classList.add("d-none");
            questionInput.classList.remove("is-invalid");
        });
    });

    menuFilters.forEach(function (filterButton) {
        filterButton.addEventListener("click", function () {
            const selectedCategory = this.getAttribute("data-filter");
            let visibleItems = 0;

            menuFilters.forEach(function (button) {
                button.classList.remove("active", "btn-coffee");
                button.classList.add("btn-outline-coffee");
            });

            this.classList.remove("btn-outline-coffee");
            this.classList.add("btn-coffee", "active");

            menuItems.forEach(function (item) {
                const itemCategory = item.getAttribute("data-category");

                if (selectedCategory === "semua" || itemCategory === selectedCategory) {
                    item.classList.remove("d-none");
                    visibleItems++;
                } else {
                    item.classList.add("d-none");
                }
            });

            if (emptyMenu) {
                if (visibleItems === 0) {
                    emptyMenu.classList.remove("d-none");
                } else {
                    emptyMenu.classList.add("d-none");
                }
            }
        });
    });

    if (menuDetailModal) {
        menuDetailModal.addEventListener("show.bs.modal", function (event) {
            const button = event.relatedTarget;

            if (!button) {
                return;
            }

            const menuName = button.getAttribute("data-menu");
            const menuPrice = button.getAttribute("data-price");
            const menuDescription = button.getAttribute("data-description");
            const title = document.getElementById("menuDetailTitle");
            const description = document.getElementById("menuDetailDescription");
            const price = document.getElementById("menuDetailPrice");

            if (title) {
                title.textContent = menuName;
            }

            if (description) {
                description.textContent = menuDescription;
            }

            if (price) {
                price.textContent = menuPrice;
            }
        });
    }

    const scrollTopButtons = document.querySelectorAll("[data-scroll-top]");

    scrollTopButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    });
});