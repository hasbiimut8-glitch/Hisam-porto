// --- 1. SETUP THREE.JS 3D BACKGROUND ---
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.querySelector('#bg-canvas'), alpha: true });

renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.z = 30;

// Partikel Geometris 3D
const geometry = new THREE.BufferGeometry();
const count = 1500;
const positions = new Float32Array(count * 3);

for(let i = 0; i < count * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 100;
}

geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

const material = new THREE.PointsMaterial({
    size: 0.15,
    color: 0x00f2fe,
    transparent: true,
    opacity: 0.8
});

const particles = new THREE.Points(geometry, material);
scene.add(particles);

// Interaksi Mouse / Touch HP (Mobilador)
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX - window.innerWidth / 2) * 0.001;
    mouseY = (event.clientY - window.innerHeight / 2) * 0.001;
});

function animate() {
    requestAnimationFrame(animate);

    particles.rotation.x += 0.0008;
    particles.rotation.y += 0.0012;

    particles.rotation.x += mouseY * 0.05;
    particles.rotation.y += mouseX * 0.05;

    renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});


// --- 2. EFEK NAVBAR SAAT SCROLL ---
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(3, 3, 5, 0.95)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.8)';
    } else {
        navbar.style.background = 'rgba(3, 3, 5, 0.8)';
        navbar.style.boxShadow = 'none';
    }
});


// --- 3. EFEK MENGETIK (TYPEWRITER) ---
const textElement = document.getElementById('typing-text');
const phrases = [
    "Full Stack Developer",
    "Cyber Enthusiast",
    "Vibe Coder",
    "Problem Solver"
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function typeWriter() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        textElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50;
    } else {
        textElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        typeSpeed = 2000;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500;
    }

    setTimeout(typeWriter, typeSpeed);
}

document.addEventListener("DOMContentLoaded", typeWriter);


// --- 4. LOGIKA CHATBOT HISAM AI ---
const chatToggle = document.getElementById('chatbot-toggle');
const chatBody = document.getElementById('chatbot-body');
const toggleIcon = document.getElementById('toggle-icon');
const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

// Toggle Minimize/Maximize Chat
let isChatOpen = true;
chatToggle.addEventListener('click', () => {
    isChatOpen = !isChatOpen;
    chatBody.style.display = isChatOpen ? 'flex' : 'none';
    toggleIcon.textContent = isChatOpen ? '▲' : '▼';
});

// API Key Hisam AI milikmu
const HISAM_API_KEY = "hisam_sk_7d5ac37639164461b82ad96533948d19802ba8e01d344ce4"; 

async function handleSendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    // Tampilkan pesan user ke layar chat
    appendMessage(text, 'user-message');
    userInput.value = '';

    // Tampilkan indikator loading
    const loadingId = appendMessage("Menghubungkan ke Hisam AI...", 'ai-message');

    try {
        const res = await fetch("https://hisam-ai-madura.lovable.app/api/public/v1/chat", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${HISAM_API_KEY}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                message: text,
                mode: "fast",
            }),
        });

        const data = await res.json();
        const reply = data.reply || "Maaf, server tidak memberikan respons.";

        // Hapus loading lalu tampilkan balasan AI
        document.getElementById(loadingId).remove();
        appendMessage(reply, 'ai-message');

    } catch (error) {
        document.getElementById(loadingId).remove();
        appendMessage("Gagal terhubung ke server Hisam AI.", 'ai-message');
    }
}

function appendMessage(text, className) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${className}`;
    const uniqueId = 'msg-' + Date.now();
    msgDiv.id = uniqueId;
    msgDiv.textContent = text;
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return uniqueId;
}

// Event listener untuk tombol Kirim dan tombol Enter di keyboard
sendBtn.addEventListener('click', handleSendMessage);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        handleSendMessage();
    }
});
