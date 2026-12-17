// =====================================
// MENU HAMBURGER
// =====================================
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("show-menu");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("show-menu");
        menuBtn.setAttribute("aria-expanded", "false");
    });
});

// Tutup menu jika pengguna menekan area di luar navigasi.
document.addEventListener("click", function(event) {
    const clickedInsideMenu = navLinks.contains(event.target);
    const clickedMenuButton = menuBtn.contains(event.target);

    if (!clickedInsideMenu && !clickedMenuButton) {
        navLinks.classList.remove("show-menu");
        menuBtn.setAttribute("aria-expanded", "false");
    }
});

// Pastikan menu tidak tertinggal dalam keadaan terbuka saat layar diperbesar.
window.addEventListener("resize", function() {
    if (window.innerWidth > 600) {
        navLinks.classList.remove("show-menu");
        menuBtn.setAttribute("aria-expanded", "false");
    }
});

// =====================================
// PENGATURAN LIVE CHAT BOT
// =====================================
const chatToggle = document.getElementById("chatToggle");
const chatBox = document.getElementById("chatBox");
const closeChat = document.getElementById("closeChat");
const chatMessages = document.getElementById("chatMessages");
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");

// BUKA CHAT
chatToggle.addEventListener("click", function() {
    chatBox.classList.toggle("active");
    userInput.focus();
});

// TUTUP CHAT
closeChat.addEventListener("click", function() {
    chatBox.classList.remove("active");
});

// =====================================
// DATABASE PERTANYAAN DAN JAWABAN
// =====================================
const knowledgeBase = [
    {
        keywords: ["apa itu rpl", "pengertian rpl", "jurusan rpl"],
        answer: "RPL adalah singkatan dari Rekayasa Perangkat Lunak. Jurusan ini mempelajari cara membuat, mengembangkan, menguji, dan memelihara perangkat lunak seperti website, aplikasi, dan sistem komputer."
    },
    {
        keywords: ["apa saja yang dipelajari", "materi rpl", "pelajaran rpl"],
        answer: "Di jurusan RPL, siswa mempelajari HTML, CSS, JavaScript, pemrograman, database, desain website, algoritma, dan pengembangan aplikasi."
    },
    {
        keywords: ["peluang kerja", "kerja apa", "pekerjaan rpl"],
        answer: "Lulusan RPL memiliki peluang bekerja sebagai Web Developer, Software Developer, Programmer, Database Administrator, UI/UX Designer, dan IT Support."
    },
    {
        keywords: ["apa itu html", "pengertian html"],
        answer: "HTML adalah bahasa markup yang digunakan untuk membuat struktur halaman website, seperti judul, paragraf, gambar, tabel, dan formulir."
    },
    {
        keywords: ["apa itu css", "pengertian css"],
        answer: "CSS adalah bahasa yang digunakan untuk mengatur tampilan website, seperti warna, ukuran tulisan, jarak, tata letak, dan desain responsif."
    },
    {
        keywords: ["apa itu javascript", "pengertian javascript"],
        answer: "JavaScript adalah bahasa pemrograman yang membuat website menjadi interaktif, misalnya tombol, menu, animasi, validasi formulir, dan chatbot."
    },
    {
        keywords: ["apa itu database", "pengertian database"],
        answer: "Database adalah tempat untuk menyimpan dan mengelola data. Contohnya MySQL yang sering digunakan dalam pengembangan website."
    },
    {
        keywords: ["apa itu pkl", "pengertian pkl", "praktik kerja lapangan"],
        answer: "PKL adalah Praktik Kerja Lapangan. Kegiatan ini memberikan pengalaman kepada siswa untuk menerapkan ilmu yang dipelajari di sekolah dalam dunia kerja."
    },
    {
        keywords: ["apa itu lsp", "pengertian lsp", "uji kompetensi"],
        answer: "LSP adalah Lembaga Sertifikasi Profesi. LSP melaksanakan sertifikasi kompetensi untuk mengukur kemampuan seseorang berdasarkan standar kompetensi kerja."
    },
    {
        keywords: ["proyek siswa", "karya siswa", "contoh proyek"],
        answer: "Contoh proyek siswa RPL antara lain website sekolah, aplikasi inventaris QR, portal ujian CBT online, sistem informasi, dan e-katalog produk."
    },
    {
        keywords: ["belajar dari mana", "cara belajar rpl", "belajar pemrograman"],
        answer: "Kamu bisa mulai belajar dari HTML, kemudian CSS, lalu JavaScript. Setelah memahami dasarnya, cobalah membuat website sederhana sebagai latihan."
    },
    {
        keywords: ["terima kasih", "makasih", "thanks"],
        answer: "Sama-sama! 😊 Senang bisa membantu. Jika ada pertanyaan lain tentang RPL, silakan tanyakan kembali."
    }
];

// =====================================
// FUNGSI MEMBERSIHKAN TEKS
// =====================================
function normalizeText(text) {
    return text
        .toLowerCase()
        .replace(/[^\w\s]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}

// =====================================
// FUNGSI MENAMPILKAN PESAN
// =====================================
function addMessage(message, sender) {
    const messageDiv = document.createElement("div");

    messageDiv.classList.add(
        sender === "user" ? "user-message" : "bot-message"
    );

    // Menghindari HTML dari input pengguna
    messageDiv.textContent = message;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// =====================================
// FUNGSI MENCARI JAWABAN BOT
// =====================================
function getBotAnswer(question) {
    const text = normalizeText(question);

    // JAWABAN SALAM
    const greetings = [
        "halo", "hai", "hello", "selamat pagi",
        "selamat siang", "selamat sore", "selamat malam"
    ];

    if (greetings.some(word => text.includes(word))) {
        return "Halo! 👋 Selamat datang di RPL SMKN 9 Medan. Ada yang ingin kamu tanyakan tentang jurusan RPL?";
    }

    // PERTANYAAN NAMA BOT
    if (text.includes("nama kamu") || text.includes("siapa kamu")) {
        return "Saya RPL AI Assistant 🤖, asisten virtual website RPL SMKN 9 Medan. Saya siap membantu menjawab pertanyaanmu!";
    }

    // PERTANYAAN TERIMA KASIH
    if (
        text.includes("terima kasih") ||
        text.includes("makasih") ||
        text.includes("thanks")
    ) {
        return "Sama-sama! 😊 Senang bisa membantu kamu.";
    }

    // CARI KATA KUNCI TERBAIK
    let bestAnswer = null;
    let highestScore = 0;

    for (const item of knowledgeBase) {
        let score = 0;

        for (const keyword of item.keywords) {
            const normalizedKeyword = normalizeText(keyword);

            if (
                text.includes(normalizedKeyword) ||
                normalizedKeyword.includes(text)
            ) {
                score += normalizedKeyword.split(" ").length;
            }
        }

        if (score > highestScore) {
            highestScore = score;
            bestAnswer = item.answer;
        }
    }

    if (bestAnswer && highestScore > 0) {
        return bestAnswer;
    }

    // JAWABAN JIKA PERTANYAAN TIDAK DIKENALI
    return "Maaf, saya belum memahami pertanyaan tersebut. 🤔 Coba tanyakan tentang RPL, HTML, CSS, JavaScript, database, PKL, LSP, atau peluang kerja.";
}

// =====================================
// FUNGSI MEMPROSES PERTANYAAN
// =====================================
function sendMessage(question) {
    if (!question.trim()) return;

    addMessage(question, "user");
    const answer = getBotAnswer(question);

    setTimeout(function() {
        addMessage(answer, "bot");
    }, 400);
}

// =====================================
// EVENT FORM CHAT
// =====================================
chatForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const question = userInput.value.trim();
    if (!question) return;

    sendMessage(question);
    userInput.value = "";
    userInput.focus();
});

// =====================================
// PERTANYAAN CEPAT
// =====================================
document.querySelectorAll(".quick-btn").forEach(function(button) {
    button.addEventListener("click", function() {
        sendMessage(button.textContent);
    });
});

// =====================================
// SELESAI
// =====================================
console.log("RPL AI Assistant berhasil dijalankan!");
