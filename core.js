let notes = [];
let curId = null;
let zIndex = 100; // Serve per portare le finestre in primo piano

// --- 1. GESTIONE TRASCINAMENTO FINESTRE ---
function dragWin(e, id) {
    let win = document.getElementById(id);
    zIndex++;
    win.style.zIndex = zIndex; 
    
    let offsetX = e.clientX - win.offsetLeft;
    let offsetY = e.clientY - win.offsetTop;
    
    function move(e) {
        win.style.left = (e.clientX - offsetX) + "px";
        win.style.top = (e.clientY - offsetY) + "px";
    }
    
    function stop() {
        window.removeEventListener('mousemove', move);
        window.removeEventListener('mouseup', stop);
    }
    
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', stop);
}

// --- 2. GESTIONE TRASCINAMENTO ICONE ---
function makeDraggable(el, id) {
    el.onmousedown = function(e) {
        let offsetX = e.clientX - el.offsetLeft;
        let offsetY = e.clientY - el.offsetTop;
        
        function move(e) {
            el.style.left = (e.clientX - offsetX) + "px";
            el.style.top = (e.clientY - offsetY) + "px";
            
            let trash = document.getElementById('main-trash').getBoundingClientRect();
            let icon = el.getBoundingClientRect();
            if(!(icon.right < trash.left || icon.left > trash.right || icon.bottom < trash.top || icon.top > trash.bottom)) {
                document.getElementById('main-trash').classList.add('hover');
            } else {
                document.getElementById('main-trash').classList.remove('hover');
            }
        }

        function stop() {
            window.removeEventListener('mousemove', move);
            window.removeEventListener('mouseup', stop);
            
            let trash = document.getElementById('main-trash').getBoundingClientRect();
            let icon = el.getBoundingClientRect();
            
            if(!(icon.right < trash.left || icon.left > trash.right || icon.bottom < trash.top || icon.top > trash.bottom)) {
                deleteNoteById(id);
            }
            document.getElementById('main-trash').classList.remove('hover');
        }
        
        window.addEventListener('mousemove', move);
        window.addEventListener('mouseup', stop);
    };
}

// --- 3. LOGICA DELLE NOTE ---
function newNote() {
    curId = Date.now();
    document.getElementById('note-text').value = "";
    openWin('editor-win'); // Usiamo la funzione unificata
    if(!document.getElementById('start-menu').classList.contains('hidden')) toggleStart();
}

function saveNote() {
    let txt = document.getElementById('note-text').value;
    if(!txt) return;
    
    let idx = notes.findIndex(n => n.id === curId);
    if(idx > -1) {
        notes[idx].content = txt;
    } else {
        notes.push({id: curId, content: txt, x: 150, y: 50});
    }
    
    render();
    closeWin('editor-win'); // Usiamo la funzione unificata
}

function render() {
    let cont = document.getElementById('file-container');
    cont.innerHTML = "";
    notes.forEach(n => {
        let d = document.createElement('div');
        d.className = 'icon';
        d.style.left = n.x + "px"; 
        d.style.top = n.y + "px";
        
        let displayName = n.name ? n.name : "NOTA";
        d.innerHTML = `📄<br><span class="note-label">${displayName}</span>`;
        
        d.ondblclick = () => {
            curId = n.id;
            document.getElementById('note-text').value = n.content;
            openWin('editor-win');
        };

        d.oncontextmenu = (e) => {
            e.preventDefault();
            e.stopPropagation();
            // Assicurati che showIconMenu sia definita o gestita
            console.log("Menu contestuale per nota: " + n.id);
        };
        
        makeDraggable(d, n.id);
        cont.appendChild(d);
    });
}

function deleteNoteById(id) {
    notes = notes.filter(n => n.id !== id);
    render();
    document.getElementById('trash-list').innerText = "File eliminato.";
}

// --- 4. FUNZIONI DI SISTEMA (CORRETTE) ---
function toggleStart() { 
    document.getElementById('start-menu').classList.toggle('hidden'); 
}

function openWin(id) { 
    let win = document.getElementById(id);
    if(win) {
        zIndex++;
        win.style.zIndex = zIndex;
        win.classList.remove('hidden'); // Rimuove la classe CSS che nasconde
        win.style.display = 'flex';     // Imposta il display corretto
    }
}

function closeWin(id) { 
    let win = document.getElementById(id);
    if(win) {
        win.style.display = 'none'; 
        win.classList.add('hidden'); // Riaggiunge la classe
    }
}

setInterval(() => { 
    let clockEl = document.getElementById('clock');
    if(clockEl) clockEl.innerText = new Date().toLocaleTimeString(); 
}, 1000);

function welcomeUser() {
    // Recupera il nome salvato nel setup
    const userName = localStorage.getItem("os_user_name") || "USER-77";
    
    // Crea una notifica di benvenuto
    setTimeout(() => {
        notify("ACCESSO ESEGUITO. BENTORNATO, " + userName.toUpperCase());
    }, 2000);

    // Se hai un elemento nel menu start o sulla barra, puoi scriverlo lì
    const menuHead = document.querySelector('.menu-head');
    if(menuHead) menuHead.innerText = "NEON OS - " + userName.toUpperCase();
}

// Chiama questa funzione quando il documento è caricato
document.addEventListener("DOMContentLoaded", welcomeUser);