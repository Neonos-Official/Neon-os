let generatedCode = "";

document.addEventListener("DOMContentLoaded", function() {
    // Se l'OS è già installato, nascondi il setup e vai al desktop
    if (localStorage.getItem("os_installed") === "true") {
        document.getElementById("setup-screen").style.display = "none";
    } else {
        startInstallation();
    }
});

function startInstallation() {
    let bar = document.getElementById("setup-bar");
    let status = document.getElementById("setup-status");
    let progress = 0;
    let interval = setInterval(() => {
        progress += Math.floor(Math.random() * 20);
        if (progress > 100) progress = 100;
        bar.style.width = progress + "%";
        status.innerText = "Sincronizzazione Satelliti: " + progress + "%";
        if (progress === 100) {
            clearInterval(interval);
            status.innerText = "CREAZIONE NEON ID RICHIESTA";
            document.getElementById("setup-actions").style.display = "block";
        }
    }, 300);
}

function sendNeonCode() {
    const name = document.getElementById("user-name-input").value;
    const email = document.getElementById("user-email-input").value;
    if (!name || !email.includes("@")) {
        alert("Dati non validi! Inserisci un nome e una mail corretta.");
        return;
    }
    // Genera un codice casuale
    generatedCode = Math.floor(1000 + Math.random() * 9000).toString();
    alert("IL TUO CODICE NEON ID È: " + generatedCode);
    document.getElementById("step-1").style.display = "none";
    document.getElementById("step-2").style.display = "block";
}

function verifyAndFinish() {
    const userCode = document.getElementById("verify-code-input").value;
    if (userCode === generatedCode) {
        localStorage.setItem("os_user_name", document.getElementById("user-name-input").value);
        localStorage.setItem("os_installed", "true");
        document.getElementById("setup-status").innerText = "ACCESSO AUTORIZZATO";
        setTimeout(() => {
            document.getElementById("setup-screen").style.display = "none";
        }, 1500);
    } else {
        alert("Codice errato! Riprova.");
    }
}