// ================= CONFIG / DATA UTAMA =================
const lebarPeta = 1200; 
let posisiX = 600; 
const jarakLangkah = 75;
let clickCountOpen = 0; // Menghitung klik tombol Open Surat

// Aset Karakter Menggunakan Spasi
const framesKanan = ['1 kanan.png', '2 kanan.png', '3 kanan.png', '2 kanan.png', '1 kanan.png'];
const framesKiri = ['1 kiri.png', '2 kiri.png', '3 kiri.png', '2 kiri.png', '1 kiri.png'];
let indexFrame = 0;

// DOM ELEMEN HALAMAN
const screenEnvelope = document.getElementById('screen-envelope');
const screenTransition = document.getElementById('screen-transition');
const screenGame = document.getElementById('screen-game');

// DOM ELEMEN AMPLOP
const envelope = document.getElementById('envelope');
const btnOpen = document.getElementById('open');
const btnResetBtn = document.getElementById('reset-btn');
const extraMessage = document.getElementById('extra-message');
const bgMusic = document.getElementById('bg-music');

// DOM ELEMEN GAME
const gameContainer = document.getElementById('game-container');
const karakter = document.getElementById('karakter');
const btnKiri = document.getElementById('btn-kiri');
const btnKanan = document.getElementById('btn-kanan');
const btnLihat = document.getElementById('btn-lihat');

const modalPapan = document.getElementById('modal-papan');
const modalMading = document.getElementById('modal-mading');
const btnMengerti = document.getElementById('btn-mengerti');
const btnCloseX = document.querySelector('.btn-close-x');

// ================= LOGIKA INTERAKSI HALAMAN AWAL (AMPLOP) =================

envelope.addEventListener('click', bukaAmplop);
btnOpen.addEventListener('click', bukaAmplop);

btnResetBtn.addEventListener('click', () => {
    envelope.classList.add("close");
    envelope.classList.remove("open");
    bgMusic.pause();
    extraMessage.style.display = 'none';
    clickCountOpen=0;
});

function bukaAmplop() {
    if (clickCountOpen === 0) {
        // Klik Pertama: Membuka Amplop, Putar Musik, Tampilkan Pesan Ekstra
        envelope.classList.add("open");
        envelope.classList.remove("close");
        extraMessage.style.display = 'block';
        
        bgMusic.play().catch(err => {
            console.log("Musik tertahan sistem keamanan browser.", err);
        });
        
        clickCountOpen = 1; // Naikkan status menjadi siap transisi
    } else if (clickCountOpen === 1) {
        // Klik Kedua: Trigger Efek Transisi Awan dan Burung
        jalankanEfekTransisi();
    }
}

// ================= LOGIKA SISTEM TRANSISI REALISTIK =================
function jalankanEfekTransisi() {
    screenTransition.style.display = 'block';
    screenTransition.classList.remove('anim-buka');
    screenTransition.classList.add('anim-tutup'); // Awan menutup & burung terbang

    // Saat layar tertutup awan penuh (detik ke 0.9)
    setTimeout(() => {
        screenEnvelope.style.display = 'none';   // Sembunyikan Halaman Amplop
        screenGame.style.display = 'flex';       // Munculkan Halaman Game Utama
        updateGame();                            // Sesuaikan posisi awal game
    }, 900);

    // Proses Awan Terbuka Kembali (detik ke 1.1)
    setTimeout(() => {
        screenTransition.classList.remove('anim-tutup');
        screenTransition.classList.add('anim-buka'); // Awan bergeser membelah keluar
    }, 1100);

    // Hapus total elemen transisi agar tidak mengganggu klik layar game (detik ke 1.8)
    setTimeout(() => {
        screenTransition.style.display = 'none';
    }, 1800);
}

// ================= LOGIKA ENGINE GAME UTAMA (HP) =================
karakter.style.left = posisiX + "px";
karakter.style.backgroundImage = `url('${framesKanan[0]}')`;

function updateGame(arah) {
    karakter.style.left = posisiX + "px";

    if (arah === 'kanan') {
        indexFrame = (indexFrame + 1) % framesKanan.length;
        karakter.style.backgroundImage = `url('${framesKanan[indexFrame]}')`;
    } else if (arah === 'kiri') {
        indexFrame = (indexFrame + 1) % framesKiri.length;
        karakter.style.backgroundImage = `url('${framesKiri[indexFrame]}')`;
    }

    // Kamera Otomatis Mengikuti Gerakan Karakter ke Tengah Layar HP
    const lebarLayarHP = gameContainer.offsetWidth;
    gameContainer.scrollLeft = posisiX - (lebarLayarHP / 2);

    // Deteksi Sensor Koordinat Area Papan Pengumuman
    if (posisiX >= 80 && posisiX <= 320) {
        btnLihat.classList.remove('hidden');
        btnLihat.onclick = function() { modalPapan.classList.remove('hidden'); };
    } 
    else if (posisiX >= 880 && posisiX <= 1120) {
        btnLihat.classList.remove('hidden');
        btnLihat.onclick = function() { modalMading.classList.remove('hidden'); };
    } 
    else {
        btnLihat.classList.add('hidden');
    }
}

// Sistem Tombol Berjalan
btnKiri.addEventListener('click', () => {
    if (posisiX > 40) {
        posisiX -= jarakLangkah;
        updateGame('kiri');
    }
});

btnKanan.addEventListener('click', () => {
    if (posisiX < (lebarPeta - 45)) {
        posisiX += jarakLangkah;
        updateGame('kanan');
    }
});

// Aksi Tutup Pop-Up Jendela Modal
btnMengerti.addEventListener('click', () => { modalPapan.classList.add('hidden'); });
btnCloseX.addEventListener('click', () => { modalMading.classList.add('hidden'); });