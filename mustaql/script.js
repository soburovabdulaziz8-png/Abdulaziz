/* 1. MENYULAR ORQALI O'TISH */
function openTab(tabId, btnElement) {
    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    btnElement.classList.add('active');
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.innerText = "> " + msg;
    toast.style.display = 'block';
    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(() => {
        toast.style.display = 'none';
    }, 3000);
}

/* 2. MATRIX ORQA FON ANIMATSIYASI */
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*GEMINI";
const fontSize = 14;
const columns = canvas.width / fontSize;
const drops = Array(Math.floor(columns)).fill(1);
let matrixSpeedBoost = false;

function drawMatrix() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#00ff41";
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
        const text = letters.charAt(Math.floor(Math.random() * letters.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i] += matrixSpeedBoost ? 2 : 1;
    }
}
setInterval(drawMatrix, 40);

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

/* 3. TERMINAL LOGIKASI */
const termInput = document.getElementById('terminal-input');
const termOutput = document.getElementById('terminal-output');

termInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        const cmd = this.value.trim().toLowerCase();
        let response = "";
        if (cmd === 'help') {
            response = "Mavjud buyruqlar: scan (tarmoqni tekshirish), ip (soxta IP ko'rish), gemini (muallif haqida), clear (tozalash)";
        } else if (cmd === 'scan') {
            response = "[OK] 127.0.0.1 skanerlandi... Ochiq portlar: 80 (HTTP), 443 (HTTPS), 22 (SSH). Tizim himoyalangan.";
        } else if (cmd === 'ip') {
            response = "Sizning virtual IP manzilingiz: 185.213.44." + Math.floor(Math.random() * 255);
        } else if (cmd === 'gemini') {
            response = "Ushbu tizim Gemini AI tomonidan maxsus 4-burchak kiber-uslubda yaratilgan!";
        } else if (cmd === 'clear') {
            termOutput.innerHTML = "";
            this.value = "";
            return;
        } else {
            response = "Xato buyruq: '" + cmd + "'. Yordam uchun 'help' deb yozing.";
        }
        termOutput.innerHTML += `<div style="margin-top:5px;"><span style="color:#fff;">root@cyber-uz:~# ${cmd}</span><br>${response}</div>`;
        this.value = "";
        document.getElementById('hacker-terminal').scrollTop = 99999;
    }
});

/* GEMINI SHIFRLASH */
function encryptText() {
    const val = document.getElementById('secret-input').value;
    if (!val) return;
    const encoded = btoa(unescape(encodeURIComponent(val)));
    document.getElementById('encrypted-result').innerText = "SHIFRLANGAN KOD: " + encoded;
}

/* =========================================================
   4. 10 TA QIZIQARLI FUNKSIYA VA F1-F12 TUGMA BOSHQARUVI
========================================================= */
let cursorInterval = null;
let bruteInterval = null;
let trailActive = false;

const funFeatures = [
    {
        id: 1,
        name: "1. Kursorlar Saytni Qurishi",
        desc: "Ekranda ko'plab kursorlar paydo bo'lib, sayt elementlarini qayta qurayotgandek harakatlanadi.",
        onKey: "F5",
        offKey: "F6",
        active: false,
        enable: () => {
            for (let i = 0; i < 8; i++) {
                const c = document.createElement('div');
                c.className = 'builder-cursor';
                c.style.left = Math.random() * window.innerWidth + 'px';
                c.style.top = Math.random() * window.innerHeight + 'px';
                document.body.appendChild(c);
            }
            cursorInterval = setInterval(() => {
                const targets = document.querySelectorAll('.card, .nav-btn, .fun-item, h2');
                document.querySelectorAll('.builder-cursor').forEach(c => {
                    const randomTarget = targets[Math.floor(Math.random() * targets.length)];
                    if (randomTarget) {
                        const rect = randomTarget.getBoundingClientRect();
                        c.style.left = (rect.left + Math.random() * rect.width) + 'px';
                        c.style.top = (rect.top + Math.random() * rect.height) + 'px';
                        randomTarget.style.borderColor = "#ffffff";
                        setTimeout(() => randomTarget.style.borderColor = "#00ff41", 200);
                    }
                });
            }, 450);
        },
        disable: () => {
            clearInterval(cursorInterval);
            document.querySelectorAll('.builder-cursor').forEach(c => c.remove());
        }
    },
    {
        id: 2,
        name: "2. To'liq Minecraft Blok Rejimi",
        desc: "Ekrandagi barcha bloklar qalin piksel ramkali Minecraft kubiklariga aylanadi.",
        onKey: "F7",
        offKey: "F8",
        active: false,
        enable: () => document.body.classList.add('mc-mode'),
        disable: () => document.body.classList.remove('mc-mode')
    },
    {
        id: 3,
        name: "3. Matrix Yomg'irini Tezlashtirish",
        desc: "Orqa fondagi yashil kodlar yomg'iri ikki barobar tezlashadi.",
        onKey: "F1",
        offKey: "F2",
        active: false,
        enable: () => matrixSpeedBoost = true,
        disable: () => matrixSpeedBoost = false
    },
    {
        id: 4,
        name: "4. Kiber-Radar Skaneri",
        desc: "Ekran burchagida jonli IP va portlarni kuzatuvchi radar oynasi ochiladi.",
        onKey: "F3",
        offKey: "F4",
        active: false,
        enable: () => document.getElementById('radar-overlay').style.display = 'block',
        disable: () => document.getElementById('radar-overlay').style.display = 'none'
    },
    {
        id: 5,
        name: "5. Xakerlik Ovoz Effekti (Beep)",
        desc: "Har bir tugma bosilganda retro kompyuter signali eshitiladi.",
        onKey: "F9",
        offKey: "F10",
        active: false,
        enable: () => window.hackerSoundOn = true,
        disable: () => window.hackerSoundOn = false
    },
    {
        id: 6,
        name: "6. Qizil Xavf Sirena Rejimi",
        desc: "Tizimga hujum bo'layotgandek ekran chetlari qizil rangda miltillaydi.",
        onKey: "None",
        offKey: "None",
        active: false,
        enable: () => document.body.classList.add('alert-mode'),
        disable: () => document.body.classList.remove('alert-mode')
    },
    {
        id: 7,
        name: "7. Ekranni Teskari Aylantirish",
        desc: "Butun saytni 180 daraja teskari holatga o'girib qo'yadi.",
        onKey: "None",
        offKey: "None",
        active: false,
        enable: () => document.body.classList.add('flip-mode'),
        disable: () => document.body.classList.remove('flip-mode')
    },
    {
        id: 8,
        name: "8. Glitch (Tizim Buzilishi) Effekti",
        desc: "Ekran xuddi virus tushgandek silkinib, titray boshlaydi.",
        onKey: "None",
        offKey: "None",
        active: false,
        enable: () => document.body.classList.add('glitch-mode'),
        disable: () => document.body.classList.remove('glitch-mode')
    },
    {
        id: 9,
        name: "9. Jonli Parol Buzish Simulyatori",
        desc: "Ekranda soniyasiga yuzlab parol kombinatsiyalarini terib ko'ruvchi oyna chiqadi.",
        onKey: "None",
        offKey: "None",
        active: false,
        enable: () => {
            document.getElementById('brute-box').style.display = 'block';
            bruteInterval = setInterval(() => {
                const chars = "ABCDEF0123456789#@$";
                let pass = "";
                for (let i = 0; i < 10; i++) pass += chars[Math.floor(Math.random() * chars.length)];
                document.getElementById('brute-text').innerText = pass;
            }, 60);
        },
        disable: () => {
            document.getElementById('brute-box').style.display = 'none';
            clearInterval(bruteInterval);
        }
    },
    {
        id: 10,
        name: "10. Neon Piksel Kursor Izi",
        desc: "Sichqonchani qimirlatganingizda orqasidan yashil 4-burchak piksellar qoladi.",
        onKey: "None",
        offKey: "None",
        active: false,
        enable: () => trailActive = true,
        disable: () => trailActive = false
    }
];

const availableKeys = ["None", "F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10", "F11", "F12"];

function renderFunctions() {
    const container = document.getElementById('functions-container');
    container.innerHTML = "";
    funFeatures.forEach((f, idx) => {
        const onOptions = availableKeys.map(k => `<option value="${k}" ${f.onKey === k ? 'selected' : ''}>${k}</option>`).join('');
        const offOptions = availableKeys.map(k => `<option value="${k}" ${f.offKey === k ? 'selected' : ''}>${k}</option>`).join('');

        container.innerHTML += `
            <div class="fun-item">
                <div>
                    <div class="fun-header">
                        <strong>${f.name}</strong>
                        <span class="status-dot" id="dot-${f.id}"></span>
                    </div>
                    <p style="font-size: 12px; margin-top: 8px; color: #b8ffc9;">${f.desc}</p>
                </div>
                <div>
