// --- AMBIL ELEMEN DOM ---
const valScore = document.getElementById("val-score");
const valTimer = document.getElementById("val-timer");
const valBest = document.getElementById("val-best");
const arrowStage = document.getElementById("arrow-stage");
const arrowDisplay = document.getElementById("arrow-display");
const arrowHint = document.getElementById("arrow-hint");
const btnStart = document.getElementById("btn-start");
const dpadButtons = document.querySelectorAll(".btn-dpad");

// Konfigurasi Arah Panah
const directions = [
    { key: "ArrowUp", icon: "⬆️", label: "ATAS" },
    { key: "ArrowDown", icon: "⬇️", label: "BAWAH" },
    { key: "ArrowLeft", icon: "⬅️", label: "KIRI" },
    { key: "ArrowRight", icon: "➡️", label: "KANAN" }
];

let score = 0;
let timeLeft = 20;
let bestScore = parseInt(localStorage.getItem("arrowBestScore")) || 0;
let currentTarget = null;
let isPlaying = false;
let timerInterval = null;

valBest.textContent = bestScore;

// --- 1. ACAK ARAH PANAH BARU ---
function pickRandomArrow() {
    const randomIndex = Math.floor(Math.random() * directions.length);
    currentTarget = directions[randomIndex];
    arrowDisplay.textContent = currentTarget.icon;
    arrowHint.textContent = `Tekan ${currentTarget.label}!`;
}

// --- 2. MULAI PERMAINAN ---
function startGame() {
    if (isPlaying) return;

    score = 0;
    timeLeft = 20;
    isPlaying = true;

    valScore.textContent = score;
    valTimer.textContent = `${timeLeft}s`;
    btnStart.disabled = true;
    btnStart.textContent = "⏳ SEDANG BERMAIN...";
    arrowStage.className = "arrow-stage";

    pickRandomArrow();

    timerInterval = setInterval(() => {
        timeLeft--;
        valTimer.textContent = `${timeLeft}s`;

        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

// --- 3. AKHIRI PERMAINAN ---
function endGame() {
    clearInterval(timerInterval);
    isPlaying = false;
    currentTarget = null;

    if (score > bestScore) {
        bestScore = score;
        localStorage.setItem("arrowBestScore", bestScore);
        valBest.textContent = bestScore;
        arrowDisplay.textContent = "🏆";
        arrowHint.textContent = `Rekor Baru! Skor akhir: ${score}`;
    } else {
        arrowDisplay.textContent = "⏰";
        arrowHint.textContent = `Waktu Habis! Skor akhir: ${score}`;
    }

    btnStart.disabled = false;
    btnStart.textContent = "🔄 MAIN LAGI";
}

// --- 4. PERIKSA INPUT PEMAIN ---
function handleDirectionInput(pressedKey) {
    if (!isPlaying || !currentTarget) return;

    // Animasi tekan pada tombol virtual D-Pad
    const matchingBtn = document.querySelector(`.btn-dpad[data-key="${pressedKey}"]`);
    if (matchingBtn) {
        matchingBtn.classList.add("pressed");
        setTimeout(() => matchingBtn.classList.remove("pressed"), 120);
    }

    if (pressedKey === currentTarget.key) {
        // Jawaban Benar
        score++;
        valScore.textContent = score;
        flashStage("correct");
        pickRandomArrow();
    } else {
        // Jawaban Salah (kurangi skor minimal 0)
        score = Math.max(0, score - 1);
        valScore.textContent = score;
        flashStage("wrong");
    }
}

function flashStage(statusClass) {
    arrowStage.classList.remove("correct", "wrong");
    void arrowStage.offsetWidth; // Trigger reflow animasi
    arrowStage.classList.add(statusClass);
    setTimeout(() => {
        arrowStage.classList.remove(statusClass);
    }, 180);
}

// --- EVENT LISTENERS ---
btnStart.addEventListener("click", startGame);

// Deteksi Keyboard Fisik
document.addEventListener("keydown", (e) => {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault(); // Mencegah halaman ikut menggulir (scroll)
        handleDirectionInput(e.key);
    } else if (e.code === "Space" && !isPlaying) {
        e.preventDefault();
        startGame();
    }
});

// Deteksi Klik Tombol Virtual D-Pad
dpadButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-key");
        handleDirectionInput(key);
    });
});
