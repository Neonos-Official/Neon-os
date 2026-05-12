// --- NEON OS: MODULO UNIFICATO (TERMINALE + IMPOSTAZIONI) ---

// --- 1. LOGICA TERMINALE ---
const tInput = document.getElementById('terminal-input');
const tOutput = document.getElementById('terminal-output');

if (tInput) {
    tInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            const command = tInput.value.toLowerCase().trim();
            processCommand(command);
            tInput.value = ""; 
        }
    });
}

function processCommand(cmd) {
    let response = "";
    const parts = cmd.split(" ");
    const mainCmd = parts[0];

    if (mainCmd === "help") {
        response = "COMANDI DISPONIBILI:<br>" +
                   "- <b>clear</b>: pulisce schermo<br>" +
                   "- <b>hack --start</b>: avvia sequenza Matrix<br>" +
                   "- <b>system --info</b>: stato del sistema<br>" +
                   "- <b>theme --random</b>: glitch cromatico<br>" +
                   "- <b>color [cyan/magenta]</b>: cambia tema<br>" +
                   "- <b>new</b>: nuova nota<br>" +
                   "- <b>echo [testo]</b>: invia notifica<br>" +
                   "- <b>time</b>: mostra data stellare<br>" +
                   "- <b>reboot</b>: riavvia sistema";
    } 
    else if (mainCmd === "clear") {
        tOutput.innerHTML = "Terminale pulito. Pronto.";
        return;
    } 
    else if (mainCmd === "system" && parts[1] === "--info") {
        const user = localStorage.getItem("os_user_name") || "Sconosciuto";
        response = "<span style='color:#00f2ff'>--- NEON OS v1.1 ---</span><br>" +
                   "UTENTE ATTIVO: " + user.toUpperCase() + "<br>" +
                   "KERNEL: Neon-Core-v1.1-Electron<br>" +
                   "STATUS: <span style='color:#00ff44'>OPERATIVO</span><br>" +
                   "MEMORIA: 8192TB (Allocazione Virtuale)";
    }
    else if (mainCmd === "theme" && parts[1] === "--random") {
        const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
        document.body.style.color = randomColor;
        document.body.style.textShadow = `0 0 10px ${randomColor}`;
        response = "Sincronizzazione cromatica instabile applicata.";
    }
    else if (mainCmd === "hack" && parts[1] === "--start") {
        startMatrixEffect(); 
        response = "INIZIALIZZAZIONE DECRYPTAZIONE... GUARDA IL DESKTOP.";
    }
    else if (mainCmd === "echo") {
        const msg = parts.slice(1).join(" ");
        notify(msg || "Segnale vuoto");
        response = "Messaggio inviato al buffer.";
    }
    else if (mainCmd === "time") {
        response = "DATA STELLARE: " + new Date().toLocaleString();
    }
    else if (mainCmd === "reboot") {
        location.reload();
    }
    else {
        response = "ERRORE: Comando '" + mainCmd + "' non riconosciuto.";
    }

    tOutput.innerHTML += `<br><span style="color: #666;">> ${cmd}</span><br>${response}`;
    const body = document.getElementById('terminal-body');
    if(body) body.scrollTop = body.scrollHeight;
}

// --- 2. FUNZIONI SPECIALI ---
function startMatrixEffect() {
    const desktop = document.getElementById('desktop');
    const matrixContainer = document.createElement('div');
    matrixContainer.style = "position:absolute; top:0; left:0; width:100%; height:100%; color:#0f0; font-family:monospace; overflow:hidden; z-index:-1; opacity:0.3; pointer-events:none;";
    desktop.appendChild(matrixContainer);

    for(let i=0; i<20; i++) {
        const drop = document.createElement('div');
        drop.style = `position:absolute; left:${Math.random()*100}%; top:-20px; transition: top 2s linear;`;
        matrixContainer.appendChild(drop);
        
        setInterval(() => {
            drop.innerHTML = Math.random() > 0.5 ? "1" : "0";
            drop.style.top = (parseInt(drop.style.top) || 0) + 20 + "px";
            if(parseInt(drop.style.top) > window.innerHeight) drop.style.top = "-20px";
        }, 100);
    }
    notify("PROTOCOLLO HACK ATTIVATO");
}

// --- 3. LOGICA IMPOSTAZIONI ---
function applySettings() {
    const newName = document.getElementById('set-os-name').value;
    const bgType = document.getElementById('set-bg-type').value;
    const pulseSpeed = document.getElementById('set-pulse-speed').value;
    const desktop = document.getElementById('desktop');
    const startBtn = document.querySelector('.start-btn');

    if(newName) {
        const menuHead = document.querySelector('.menu-head');
        if(menuHead) menuHead.innerText = newName.toUpperCase();
        notify("Nome sistema: " + newName);
    }

    if(bgType === "dark") desktop.style.background = "#020202";
    else if(bgType === "matrix") desktop.style.background = "#001a00";
    else if(bgType === "sunset") desktop.style.background = "linear-gradient(to bottom, #200122, #6f0000)";
    else {
        desktop.style.background = "radial-gradient(circle, #111 1px, transparent 1px)";
        desktop.style.backgroundSize = "30px 30px";
    }

    if(startBtn) startBtn.style.animationDuration = pulseSpeed + "s";
    
    closeWin('settings-win');
    notify("Impostazioni applicate.");
}

// --- 4. FUNZIONI DI SUPPORTO ---
function notify(msg) {
    const n = document.createElement('div');
    n.innerHTML = "<b>[SISTEMA]</b>: " + msg;
    n.style = "position:fixed; bottom:70px; right:20px; background:#000; border:1px solid #00f2ff; padding:10px; color:#00f2ff; z-index:9999; box-shadow:0 0 10px #00f2ff; font-family:monospace; font-size:12px;";
    document.body.appendChild(n);
    setTimeout(() => n.remove(), 4000);
}

function emptyTrashNow() {
    const list = document.getElementById('trash-list');
    if(list) list.innerHTML = "<span style='color:#444'>Memoria pulita.</span>";
    notify("Cestino svuotato.");
}

function installApp(appName) {
    const btn = document.getElementById(`btn-install-${appName}`);
    if(!btn) return;
    btn.innerText = "INSTALLAZIONE...";
    btn.disabled = true;

    setTimeout(() => {
        localStorage.setItem(`app_${appName}_installed`, "true");
        btn.innerText = "INSTALLATA";
        btn.style.background = "#00ff44";
        notify(`${appName.toUpperCase()} installata!`);
        updateStartMenu();
    }, 2000);
}

function updateStartMenu() {
    const startMenu = document.getElementById('start-menu');
    if (localStorage.getItem("app_browser_installed") === "true" && !document.getElementById('menu-browser')) {
        const btn = document.createElement('button');
        btn.id = "menu-browser";
        btn.innerHTML = "🌐 NEON Browser";
        btn.onclick = () => { openWin('browser-win'); toggleStart(); };
        startMenu.appendChild(btn);
    }
}

document.addEventListener("DOMContentLoaded", updateStartMenu);