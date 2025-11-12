// Data Struktur Kelas dan Jurusan untuk Navigasi
const classData = {
    'TPM': {
        'X': { next: 'XI', prev: 'back' },
        'XI': { next: 'XII', prev: 'X' },
        'XII': { next: null, prev: 'XI' }
    },
    'RPL': {
        'X': { next: 'XI', prev: 'back' }, 
        'XI': { next: 'XII', prev: 'X' },
        'XII': { next: null, prev: 'XI' }
    },
    'TITL': {
        'X': { next: 'XI', prev: 'back' },
        'XI': { next: 'XII', prev: 'X' },
        'XII': { next: null, prev: 'XI' }
    },
    'DKV': {
        'X': { next: 'XI', prev: 'back' },
        'XI': { next: 'XII', prev: 'X' },
        'XII': { next: null, prev: 'XI' }
    }
};

let currentJurusan = '';
let currentClass = '';

/**
 * Mengubah tampilan halaman yang sedang aktif.
 */
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.add('hidden');
        page.classList.remove('active-page');
    });

    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.remove('hidden');
        targetPage.classList.add('active-page');
        
        // Atur ulang scroll ke atas saat ganti halaman
        window.scrollTo(0, 0);
    }
}

// Navigasi ke Forgot Password
function showForgotPasswordPage() {
    showPage('forgot-password-page');
}

// Kembali ke Login Page (dari Sign Up atau Forgot Password)
function showLoginPage(event) {
    if (event) event.preventDefault();
    showPage('login-page');
    // Sembunyikan Header saat di halaman login/auth
    document.getElementById('main-header').classList.add('hidden');
}

// ... (di dalam document.addEventListener('DOMContentLoaded', function() { ...

        // --- FUNGSI TOMBOL TENTANG WEBSITE ---
        const aboutButton = document.getElementById('about-btn'); // Dapatkan tombol

        if (aboutButton) {
            aboutButton.addEventListener('click', function(e) {
                e.preventDefault();
                
                // INI ADALAH CODINGAN ALERT ANDA
                const aboutText = "E-Library SMK BUNDA KANDUNG ini adalah prototipe aplikasi perpustakaan digital.\n\n" +
                                  "Tujuan:\n" +
                                  "1. Memudahkan akses buku dan materi pembelajaran bagi siswa dan staf.\n" +
                                  "2. Mendukung program literasi digital sekolah.\n\n" +
                                  "Versi: 1.0.0 (Beta)";

                alert(aboutText);
            });
        }
        
// ... (Kode JavaScript lainnya) ...

/**
 * Menangani proses login/sign in yang berhasil.
 * @param {Event} event - Objek event dari form submit.
 */
function loginSuccess(event) {
    event.preventDefault(); 
    
    // Arahkan ke halaman Home setelah login
    showPage('home-page'); 
    
    // Tampilkan Header/Navigasi
    document.getElementById('main-header').classList.remove('hidden');

    // Set active link di nav bar ke 'Home'
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === 'home') {
            link.classList.add('active');
        }
    });
}

// Menangani navigasi dari nav bar
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const page = this.getAttribute('data-page');
        const targetPageId = `${page}-page`;

        // Reset active link
        document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
        this.classList.add('active');

        // Navigasi ke halaman utama
        if (page === 'ebook-pendidikan') {
            showPage('ebook-main-menu');
        } else {
            showPage(targetPageId);
        }
    });
});

/**
 * Memuat konten E-book sesuai Jurusan dan Kelas.
 */
function loadClassEbooks(jurusan, kelas) {
    currentJurusan = jurusan;
    currentClass = kelas;
    
    // Nama ID halaman detail E-book yang benar
    const pageId = `ebook-${jurusan.toLowerCase()}-page`;
    const headerId = `${jurusan.toLowerCase()}-header`;
    const navId = `${jurusan.toLowerCase()}-nav`;
    
    const navConfig = classData[jurusan][kelas];

    // 1. Update Header
    document.getElementById(headerId).textContent = `${kelas} ${jurusan}`;
    
    // 2. Update Navigasi
    let navHTML = '';
    
    // Tombol Kiri (Prev)
    if (navConfig.prev === 'back') {
        navHTML += `<button class="nav-button back-button" onclick="showPage('ebook-main-menu')">back</button>`;
    } else if (navConfig.prev) {
        navHTML += `<button class="nav-button prev-button" onclick="loadClassEbooks('${jurusan}', '${navConfig.prev}')">${navConfig.prev}</button>`;
    } else {
        navHTML += `<div></div>`; // Spacer agar tombol kanan tetap di kanan
    }

    // Tombol Kanan (Next)
    if (navConfig.next) {
        navHTML += `<button class="nav-button next-button" onclick="loadClassEbooks('${jurusan}', '${navConfig.next}')">${navConfig.next}</button>`;
    } else {
        navHTML += `<div></div>`; // Spacer agar tombol kiri tetap di kiri
    }
    
    document.getElementById(navId).innerHTML = navHTML;

    // 3. Tampilkan Halaman
    showPage(pageId);
}

// Fungsi untuk menampilkan modal logout
function showLogoutModal() {
    document.getElementById('logout-modal').classList.remove('hidden');
}

// Fungsi untuk mengkonfirmasi dan melakukan logout
function confirmLogout() {
    document.getElementById('logout-modal').classList.add('hidden');
    // Kembali ke halaman Login
    showLoginPage(); 
    
    // Hapus status active dari nav bar
    document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
}

// Inisialisasi: Pastikan halaman login yang muncul pertama kali
document.addEventListener('DOMContentLoaded', () => {
    showPage('login-page');
    document.getElementById('main-header').classList.add('hidden');
});