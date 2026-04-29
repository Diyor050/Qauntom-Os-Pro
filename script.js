// 1. Terminal Logic
const termInput = document.getElementById('terminalInput');
const termOutput = document.getElementById('terminalOutput');

const commands = {
    help: "Available: clear, status, about, version, theme-neon",
    status: "All systems operational. CPU Load: 12%",
    about: "Quantum OS v3 - Created by Diyor Tursunov. 2026 Edition.",
    version: "Build 04.29.2026.rc1",
    clear: ""
};

termInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const cmd = termInput.value.toLowerCase().trim();
        const line = document.createElement('div');
        line.innerHTML = `<span style="color: #fff">> ${cmd}</span><br>${commands[cmd] || 'Command not found'}`;

        if (cmd === 'clear') termOutput.innerHTML = '';
        else termOutput.appendChild(line);

        termInput.value = '';
        termOutput.scrollTop = termOutput.scrollHeight;
    }
});

// 2. Music Visualizer Simulation
const miniVis = document.getElementById('miniVis');
for(let i=0; i<20; i++) {
    const bar = document.createElement('div');
    bar.className = 'v-bar';
    bar.style.cssText = `width:3px; height:10px; background:var(--primary); margin:1px; display:inline-block; transition: 0.2s`;
    miniVis.appendChild(bar);
}

setInterval(() => {
    document.querySelectorAll('.v-bar').forEach(b => {
        b.style.height = Math.random() * 25 + 'px';
    });
}, 150);

// 3. Real-time Clock
setInterval(() => {
    document.getElementById('real-clock').innerText = new Date().toLocaleTimeString('uz-UZ');
}, 1000);

// 4. Modal System
const trigger = document.getElementById('settingsTrigger');
const modal = document.getElementById('modalSettings');
const close = document.getElementById('closeSettings');

trigger.onclick = () => modal.style.display = 'flex';
close.onclick = () => modal.style.display = 'none';

// 5. Theme Customization
document.getElementById('colorPicker').oninput = (e) => {
    document.documentElement.style.setProperty('--primary', e.target.value);
};

// 6. Project Matrix Logic
const fills = document.querySelectorAll('.fill');
fills.forEach(f => {
    let w = f.style.width;
    f.style.width = '0';
    setTimeout(() => f.style.width = w, 500);
});

// Canvas Chart Simulation
const ctx = document.getElementById('liveChart').getContext('2d');
// Chart.js ishlatish o'rniga native chizish:
function drawChart() {
    ctx.clearRect(0,0,400,200);
    ctx.strokeStyle = '#00d2ff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 100);
    for(let x=0; x<400; x+=20) {
        ctx.lineTo(x, 100 + Math.sin(Date.now()/500 + x/50)*40);
    }
    ctx.stroke();
    requestAnimationFrame(drawChart);
}
drawChart();