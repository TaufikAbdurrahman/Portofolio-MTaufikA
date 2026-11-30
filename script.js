const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-menu a");
const emailBtn = document.getElementById("email-copy-btn");
const copyBadge = document.getElementById("copy-badge");
const modal = document.getElementById("image-modal");
const modalImg = document.getElementById("modal-img");
const modalCaption = document.getElementById("modal-caption");
const closeModal = document.getElementById("close-modal");



window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 150;
        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 50) {
        current = "contact";
    }

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});


if (emailBtn && copyBadge) {
    emailBtn.addEventListener("click", () => {
        navigator.clipboard.writeText("abdurrahmanmtaufik9@gmail.com");
        copyBadge.textContent = "Tersalin! ✓";
        copyBadge.classList.add("copied");

        setTimeout(() => {
            copyBadge.textContent = "Salin Email";
            copyBadge.classList.remove("copied");
        }, 2000);
    });
}

function openImageModal(src, title) {
    if (!modal || !modalImg) return;
    modalImg.src = src;
    modalCaption.textContent = title || "";
    modal.classList.add("show");
}

document.querySelectorAll(".btn-cert").forEach((btn) => {
    btn.addEventListener("click", () => {
        openImageModal(btn.dataset.img, btn.dataset.title);
    });
});

// Klik foto proyek untuk full screen
document.querySelectorAll(".project-thumb").forEach((img) => {
    img.addEventListener("click", () => {
        openImageModal(img.src, img.dataset.title || img.alt);
    });
});

// Tutup modal (klik tombol X, klik luar gambar, atau tekan Esc)
if (closeModal && modal) {
    closeModal.addEventListener("click", () => modal.classList.remove("show"));
    modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("show");
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") modal.classList.remove("show");
    });
}

document.querySelectorAll("button.btn-cert").forEach((btn) => {
    btn.addEventListener("click", () => {
        openImageModal(btn.dataset.img, btn.dataset.title);
    });
});