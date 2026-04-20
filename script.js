// ========== 1. FUNGSI TOGGLE DETAIL PROYEK ==========
function toggleDetail(id) {
    let detail = document.getElementById(id);
    if (detail.style.display === "none" || detail.style.display === "") {
        detail.style.display = "block";
    } else {
        detail.style.display = "none";
    }
}

// ========== 2. FUNGSI VALIDASI FORM KONTAK ==========
function validasiForm(event) {
    event.preventDefault();

    let nama = document.getElementById("nama").value.trim();
    let email = document.getElementById("email").value.trim();
    let pesan = document.getElementById("pesan").value.trim();

    let errorDiv = document.getElementById("error-message");
    let successDiv = document.getElementById("success-message");

    errorDiv.style.display = "none";
    successDiv.style.display = "none";
    errorDiv.innerHTML = "";
    successDiv.innerHTML = "";

    let errors = [];

    if (nama === "") {
        errors.push("❌ Nama harus diisi!");
    } else if (nama.length < 3) {
        errors.push("❌ Nama minimal 3 karakter!");
    }

    if (email === "") {
        errors.push("❌ Email harus diisi!");
    } else if (!email.includes("@") || !email.includes(".")) {
        errors.push("❌ Email tidak valid! Contoh: nama@domain.com");
    } else {
        let atPos = email.indexOf("@");
        let dotPos = email.lastIndexOf(".");
        if (dotPos < atPos + 2 || dotPos === email.length - 1) {
            errors.push("❌ Email tidak valid! Pastikan format: nama@domain.com");
        }
    }

    if (pesan === "") {
        errors.push("❌ Pesan harus diisi!");
    } else if (pesan.length < 20) {
        errors.push(`❌ Pesan minimal 20 karakter! (Saat ini: ${pesan.length} karakter)`);
    }

    if (errors.length > 0) {
        errorDiv.innerHTML = errors.join("<br>");
        errorDiv.style.display = "block";
        successDiv.style.display = "none";
        errorDiv.scrollIntoView({ behavior: "smooth", block: "start" });
        return false;
    }

    successDiv.innerHTML = `✅ Pesan berhasil dikirim! Terima kasih, ${nama}. Saya akan segera merespon pesan Anda.`;
    successDiv.style.display = "block";
    errorDiv.style.display = "none";

    // ===== RESET LOCALSTORAGE SETELAH SUBMIT BERHASIL (REVISI 3) =====
    localStorage.removeItem("kontak_nama");
    localStorage.removeItem("kontak_email");
    localStorage.removeItem("kontak_pesan");

    document.getElementById("contact-form").reset();

    setTimeout(() => {
        successDiv.style.display = "none";
    }, 5000);

    return true;
}

// ========== 3. LOCALSTORAGE UNTUK MENYIMPAN SEMENTARA (SEBELUM SUBMIT) ==========
function saveToLocalStorage() {
    let nama = document.getElementById("nama")?.value || "";
    let email = document.getElementById("email")?.value || "";
    let pesan = document.getElementById("pesan")?.value || "";
    
    localStorage.setItem("kontak_nama", nama);
    localStorage.setItem("kontak_email", email);
    localStorage.setItem("kontak_pesan", pesan);
}

function loadFromLocalStorage() {
    let nama = localStorage.getItem("kontak_nama");
    let email = localStorage.getItem("kontak_email");
    let pesan = localStorage.getItem("kontak_pesan");
    
    if (nama) document.getElementById("nama").value = nama;
    if (email) document.getElementById("email").value = email;
    if (pesan) document.getElementById("pesan").value = pesan;
}

// ========== 4. ANIMASI PROGRESS BAR (SCROLL REVEAL - OPSI 3) ==========
function animateProgressBars() {
    const progressFills = document.querySelectorAll('.progress-fill');
    
    progressFills.forEach(fill => {
        const targetPercent = parseInt(fill.getAttribute('data-target'));
        const percentElement = fill.parentElement.parentElement.querySelector('.skill-percent');
        
        // Jika sudah pernah dianimasi, skip
        if (fill.style.width === `${targetPercent}%`) return;
        
        let currentPercent = 0;
        const interval = setInterval(() => {
            if (currentPercent >= targetPercent) {
                clearInterval(interval);
            } else {
                currentPercent++;
                fill.style.width = `${currentPercent}%`;
                if (percentElement) {
                    percentElement.textContent = `${currentPercent}%`;
                }
            }
        }, 15);
    });
}

// Cek apakah elemen skill muncul di layar
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return rect.top <= window.innerHeight - 100;
}

// Event listener untuk scroll
function checkSkillsVisibility() {
    const skillsSection = document.getElementById('skills-section');
    if (skillsSection && isElementInViewport(skillsSection)) {
        animateProgressBars();
        window.removeEventListener('scroll', checkSkillsVisibility);
    }
}

// ========== 5. INITIALISASI SAAT HALAMAN DIMUAT ==========
document.addEventListener("DOMContentLoaded", function() {
    // Untuk halaman kontak
    if (document.getElementById("contact-form")) {
        loadFromLocalStorage();
        
        let namaInput = document.getElementById("nama");
        let emailInput = document.getElementById("email");
        let pesanInput = document.getElementById("pesan");
        
        if (namaInput) namaInput.addEventListener("input", saveToLocalStorage);
        if (emailInput) emailInput.addEventListener("input", saveToLocalStorage);
        if (pesanInput) pesanInput.addEventListener("input", saveToLocalStorage);
    }
    
    // Untuk halaman home (animasi progress bar)
    if (document.getElementById('skills-section')) {
        window.addEventListener('scroll', checkSkillsVisibility);
        checkSkillsVisibility();
    }
});