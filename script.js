let currentTab = 0;
let isBangla = false;
let animationId = null;
let currentMatchScore = 94.8;
let currentNoiseScore = 88.2;

// Translation Dictionary
const langData = {
    en: {
        logo: "QUANTUM-DESK",
        step1: "1. Welcome",
        step2: "2. Replay Canvas",
        step3: "3. Quantum Stats",
        title: "Particle Collider Event Replay",
        desc: "Experience high-energy CERN proton collisions in real-time. Explore Higgs Boson decay trajectories and quantum particle tracking on an interactive museum touch desk.",
        startBtn: "START REPLAY",
        howBtn: "HOW IT WORKS",
        protLabel: "Protocol: Higgs Boson Decay Replay",
        statusReady: "Status: Ready for Collision",
        statusActive: "Status: Collision & Debris Active",
        drawStartBtn: "Draw Two Circle & Start",
        replayBtn: "▶️ Replay",
        retrigger: "🔄 Reset",
        analyze: "ANALYZE DECAY ➔",
        statsHeading: "🎉 Collision Analysis Complete",
        stat1: "Higgs Boson Decay Signature (H → ZZ* → 4l)",
        stat2: "Background Noise Suppression Ratio",
        saveBtn: "Save Vector Data",
        printBtn: "Print Report",
        newBtn: "New Session",
        fProj: "Project: Particle Collider Event Replay (Higgs Boson Desk)",
        fStudent: "Student: Sanjida Akter Mithila",
        fId: "ID: 0242310005101859",
        fStatus: "Kiosk Node Online",
        modalTitle: "System Architecture & Flow",
        modalText: "1. <strong>Idle Onboarding:</strong> Hypnotic particle loop running continuously under the 90-second attention rule.<br>2. <strong>Touch Activation:</strong> Visitor initiates high-energy collision simulation.<br>3. <strong>Particle Tracking:</strong> Real-time rendering of lepton and quark trajectories on the touch desk.<br>4. <strong>Analysis & Reset:</strong> Quantum metrics calculation and automatic reset upon session completion.",
        modalBtn: "Understood",
        langBtn: "🌐 বাংলা"
    },
    bn: {
        logo: "কোয়ান্টাম-ডেস্ক",
        step1: "১. স্বাগতম",
        step2: "২. ক্যানভাস রিপ্লে",
        step3: "৩. কোয়ান্টাম পরিসংখ্যান",
        title: "পার্টিকেল কলাইডার ইভেন্ট রিপ্লে",
        desc: "রিয়েল-টাইমে হাই-এনার্জি সার্ন প্রোটন সংঘর্ষের অভিজ্ঞতা নিন। ইন্টারেক্টিভ মিউজিয়াম টাচ ডেস্কে হিগস বোসন ক্ষয় ট্রাজেক্টরি এবং কোয়ান্টাম কণা ট্র্যাক করুন।",
        startBtn: "রিপ্লে শুরু করুন",
        howBtn: "এটি কীভাবে কাজ করে",
        protLabel: "প্রোটোকল: হিগস বোসন ক্ষয় রিপ্লে",
        statusReady: "স্ট্যাটাস: সংঘর্ষের জন্য প্রস্তুত",
        statusActive: "স্ট্যাটাস: সংঘর্ষ ও কণা ছড়িয়ে পড়া সক্রিয়",
        drawStartBtn: "দুটি বৃত্ত এঁকে শুরু করুন",
        replayBtn: "▶️ রিপ্লে",
        retrigger: "🔄 রিসেট",
        analyze: "বিশ্লেষণ করুন ➔",
        statsHeading: "🎉 কলাইডার বিশ্লেষণ সম্পন্ন",
        stat1: "হিগস বোসন ক্ষয় সিগনেচার (H → ZZ* → 4l)",
        stat2: "ব্যাকগ্রাউন্ড নয়েজ দমন অনুপাত",
        saveBtn: "ভেক্টর ডেটা সেভ করুন",
        printBtn: "রিপোর্ট প্রিন্ট করুন",
        newBtn: "নতুন সেশন",
        fProj: "প্রজেক্ট: পার্টিকেল কলাইডার ইভেন্ট রিপ্লে (হিগস বোসন ডেস্ক)",
        fStudent: "শিক্ষার্থী: সানজিদা আক্তার মিথিলা",
        fId: "আইডি: ০২৪২৩১০০০৫১০১৮৫৯",
        fStatus: "কিয়স্ক নোড অনলাইন",
        modalTitle: "সিস্টেম আর্কিটেকচার ও ফ্লো",
        modalText: "১. <strong>আইডল অনবোর্ডিং:</strong> ৯০ সেকেন্ডের মনোযোগ নিয়মের অধীনে অবিচ্ছিন্নভাবে চলমান কণার লুপ。<br>২. <strong>টাচ অ্যাক্টিভেশন:</strong> দর্শনার্থী উচ্চ-শক্তি সংঘর্ষ সিমুলেশন শুরু করেন。<br>৩. <strong>পার্টিকেল ট্র্যাকিং:</strong> টাচ ডেস্কে লেপ্টন এবং কোয়ার্ক ট্রাজেক্টরির রিয়েল-টাইম রেন্ডারিং。<br>৪. <strong>বিশ্লেষণ ও রিসেট:</strong> কোয়ান্টাম মেট্রিক্স গণনা এবং সেশন শেষে স্বয়ংক্রিয় রিসেট।",
        modalBtn: "বুঝেছি",
        langBtn: "🌐 English"
    }
};

function switchTab(index) {
    currentTab = index;
    document.querySelectorAll('.view-section').forEach((sec, idx) => {
        sec.classList.toggle('active', idx === index);
    });
    document.querySelectorAll('.step-btn').forEach((btn, idx) => {
        btn.classList.toggle('active', idx === index);
    });

    if (index === 1) {
        initCanvas();
    } else if (index === 2) {
        generateRandomStats();
    }
}

function generateRandomStats() {
    currentMatchScore = (Math.random() * (99 - 93) + 93).toFixed(1);
    currentNoiseScore = (Math.random() * (89 - 83) + 83).toFixed(1);

    document.getElementById('stat-val-1').innerText = currentMatchScore + '% Match';
    document.getElementById('fill-1').style.width = currentMatchScore + '%';

    document.getElementById('stat-val-2').innerText = currentNoiseScore + '% Efficiency';
    document.getElementById('fill-2').style.width = currentNoiseScore + '%';
}

function toggleLanguage() {
    isBangla = !isBangla;
    const t = isBangla ? langData.bn : langData.en;

    document.getElementById('txt-logo').innerText = t.logo;
    document.getElementById('nav-step1').innerText = t.step1;
    document.getElementById('nav-step2').innerText = t.step2;
    document.getElementById('nav-step3').innerText = t.step3;
    document.getElementById('lang-toggle-btn').innerText = t.langBtn;

    document.getElementById('h-title').innerText = t.title;
    document.getElementById('h-desc').innerText = t.desc;
    document.getElementById('btn-start').innerText = t.startBtn;
    document.getElementById('btn-how').innerText = t.howBtn;

    document.getElementById('kiosk-prot-label').innerText = t.protLabel;
    document.getElementById('btn-draw-start').innerText = t.drawStartBtn;
    document.getElementById('btn-replay').innerText = t.replayBtn;
    document.getElementById('btn-retrigger').innerText = t.retrigger;
    document.getElementById('btn-analyze').innerText = t.analyze;

    document.getElementById('stats-heading').innerText = t.statsHeading;
    document.getElementById('stat-lbl-1').innerText = t.stat1;
    document.getElementById('stat-lbl-2').innerText = t.stat2;
    document.getElementById('btn-save').innerText = t.saveBtn;
    document.getElementById('btn-print').innerText = t.printBtn;
    document.getElementById('btn-new').innerText = t.newBtn;

    document.getElementById('footer-proj').innerText = t.fProj;
    document.getElementById('footer-student').innerText = t.fStudent;
    document.getElementById('footer-id').innerText = t.fId;
    document.getElementById('footer-status-text').innerText = t.fStatus;

    document.getElementById('modal-title').innerText = t.modalTitle;
    document.getElementById('modal-text').innerHTML = t.modalText;
    document.getElementById('modal-btn').innerText = t.modalBtn;
}

function toggleThemeMenu() {
    const menu = document.getElementById('themeMenu');
    menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
}

function setTheme(themeName) {
    document.body.setAttribute('data-theme', themeName);
    document.getElementById('themeMenu').style.display = 'none';
}

function openHowItWorks() {
    document.getElementById('howModal').style.display = 'flex';
}

function closeModal(e) {
    if (e.target.id === 'howModal') {
        document.getElementById('howModal').style.display = 'none';
    }
}

function closeModalDirect() {
    document.getElementById('howModal').style.display = 'none';
}

function triggerAction(actionType) {
    if (actionType === 'save') {
        const reportContent = `--- QUANTUM DESK VECTOR REPORT ---\nProject: Particle Collider Event Replay\nStudent: Sanjida Akter Mithila\nID: 0242310005101859\nMatch Score: ${currentMatchScore}%\nEfficiency: ${currentNoiseScore}%\nStatus: Vector Tracks Saved Successfully.`;
        const blob = new Blob([reportContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Higgs_Collider_Vector_Data.txt';
        a.click();
        URL.revokeObjectURL(url);
    } else if (actionType === 'print') {
        window.print();
    }
}

function resetSession() {
    if(animationId) cancelAnimationFrame(animationId);
}

// Two-Point Canvas Simulation
let canvas, ctx, center;
let proton1, proton2;
let state = 'waiting'; 
let debris = [];

class DebrisParticle {
    constructor(x, y, color, speed, angle) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.speed = speed;
        this.angle = angle;
        this.radius = Math.random() * 2.5 + 1;
        this.life = 120;
    }
    update() {
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;
        this.life -= 1;
    }
    draw() {
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.restore();
    }
}

function initCanvas() {
    canvas = document.getElementById('colliderCanvas');
    if(!canvas) return;
    ctx = canvas.getContext('2d');
    
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;

    center = { x: canvas.width / 2, y: canvas.height / 2 };
    
    proton1 = { x: 80, y: center.y, radius: 10, color: '#00F0FF', speed: 7 };
    proton2 = { x: canvas.width - 80, y: center.y, radius: 10, color: '#FFB800', speed: 7 };
    
    state = 'waiting';
    debris = [];

    drawInitialState();
}

function drawInitialState() {
    ctx.fillStyle = '#05070D';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath();
    ctx.arc(center.x, center.y, 60, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(center.x, center.y, 120, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.04)';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(proton1.x, proton1.y, proton1.radius, 0, Math.PI * 2);
    ctx.fillStyle = proton1.color;
    ctx.shadowBlur = 15;
    ctx.shadowColor = proton1.color;
    ctx.fill();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(proton2.x, proton2.y, proton2.radius, 0, Math.PI * 2);
    ctx.fillStyle = proton2.color;
    ctx.shadowBlur = 15;
    ctx.shadowColor = proton2.color;
    ctx.fill();
    ctx.restore();
}

function triggerCollision() {
    if (state === 'waiting' || state === 'exploded') {
        proton1.x = 80;
        proton2.x = canvas.width - 80;
        state = 'approaching';
        const t = isBangla ? langData.bn : langData.en;
        document.getElementById('kiosk-status').innerText = t.statusActive;
        if(animationId) cancelAnimationFrame(animationId);
        animate();
    }
}

function replayCollision() {
    triggerCollision();
}

function resetCollision() {
    if(animationId) cancelAnimationFrame(animationId);
    initCanvas();
    const t = isBangla ? langData.bn : langData.en;
    document.getElementById('kiosk-status').innerText = t.statusReady;
}

function createExplosion() {
    debris = [];
    let primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() || '#00F0FF';
    let secondaryColor = getComputedStyle(document.documentElement).getPropertyValue('--secondary').trim() || '#FFB800';
    
    for (let i = 0; i < 90; i++) {
        let angle = Math.random() * Math.PI * 2;
        let speed = Math.random() * 7 + 1.5;
        let col = i % 4 === 0 ? secondaryColor : primaryColor;
        debris.push(new DebrisParticle(center.x, center.y, col, speed, angle));
    }
}

function animate() {
    ctx.fillStyle = 'rgba(5, 7, 13, 0.25)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath();
    ctx.arc(center.x, center.y, 60, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(center.x, center.y, 120, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.04)';
    ctx.stroke();

    if (state === 'approaching') {
        proton1.x += proton1.speed;
        proton2.x -= proton2.speed;

        ctx.beginPath();
        ctx.moveTo(80, center.y);
        ctx.lineTo(proton1.x, proton1.y);
        ctx.strokeStyle = proton1.color;
        ctx.lineWidth = 3;
        ctx.shadowBlur = 15;
        ctx.shadowColor = proton1.color;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(canvas.width - 80, center.y);
        ctx.lineTo(proton2.x, proton2.y);
        ctx.strokeStyle = proton2.color;
        ctx.lineWidth = 3;
        ctx.shadowBlur = 15;
        ctx.shadowColor = proton2.color;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(proton1.x, proton1.y, proton1.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(proton2.x, proton2.y, proton2.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        if (proton1.x >= center.x) {
            state = 'exploded';
            createExplosion();
        }
    } else if (state === 'exploded') {
        debris.forEach((p, index) => {
            p.update();
            p.draw();
            if (p.life <= 0) {
                debris.splice(index, 1);
            }
        });
    }

    if (state !== 'waiting') {
        animationId = requestAnimationFrame(animate);
    }
}

window.addEventListener('resize', () => {
    if(currentTab === 1 && state === 'waiting') initCanvas();
});