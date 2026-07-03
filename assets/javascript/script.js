let cuvantSecret = "";
let vietiMaxime = 0;
let vietiRamase = 0;
let litereGresite = [];
let litereCorecte = [];

function valideazaSiIncepe() {
    const dificultateSelect = document.getElementById("dificultate").value;
    const cuvantSecretInput = document.getElementById("input-cuvant").value.toUpperCase();
    const mesajEroare = document.getElementById("mesaj-eroare");

    mesajEroare.innerText = "";

    // Verificare caractere permise
    if (!/^[A-ZĂÂÎȘȚ]+$/.test(cuvantSecretInput)) {
        mesajEroare.innerText = "Eroare: Cuvântul trebuie să conțină doar litere!";
        return;
    }

    if (dificultateSelect === "usor") {
        if (cuvantSecretInput.length > 5) {
            mesajEroare.innerText = "Eroare: Cuvântul trebuie să aibă maxim 5 litere pentru dificultatea selectată!";
            return;
        }
        vietiMaxime = 10;
    } else if (dificultateSelect === "mediu") {
        if (cuvantSecretInput.length < 6 || cuvantSecretInput.length > 9) {
            mesajEroare.innerText = "Eroare: Cuvântul trebuie să aibă între 6 și 9 litere pentru dificultatea selectată!";
            return;
        }
        vietiMaxime = 8;
    } else if (dificultateSelect === "greu") {
        if (cuvantSecretInput.length < 10) {
            mesajEroare.innerText = "Eroare: Cuvântul este prea scurt pentru dificultatea selectată!";
            return;
        }
        vietiMaxime = 5;
    }

    // Configurarea inițială a jocului
    cuvantSecret = cuvantSecretInput;
    vietiRamase = vietiMaxime;
    litereGresite = [];
    litereCorecte = [];

    //Trecere la ecranul de joc
    document.getElementById("setare-joc").classList.add("ascuns");
    document.getElementById("joc").classList.remove("ascuns");

    actualizeazaEcranJoc();
}

// Deseneaza si afiseaza starea curenta a jocului
function actualizeazaEcranJoc() {
    let afisaj = "";
    let cuvantCompletat = true;

    for (let i = 0; i < cuvantSecret.length; i++) {
        if (litereCorecte.includes(cuvantSecret[i])) {
            afisaj += cuvantSecret[i] + " ";
        } else {
            afisaj += "_ ";
            cuvantCompletat = false;
        }
    }

    document.getElementById("cuvant").innerText = afisaj.trim();
    document.getElementById("vieti").innerText = vietiRamase;
    document.getElementById("litere-gresite").innerText = litereGresite.join(", ");

    // Deseneaza omuletul
    deseneazaOmulet(vietiMaxime - vietiRamase);

    if (cuvantCompletat) {
        afiseazaFinalJoc(true);
    }
}

// Introducerea literelor de catre jucator
function ghicesteLitera() {
    const literaInput = document.getElementById("input-litera");
    let litera = literaInput.value.toUpperCase();
    const mesajJoc = document.getElementById("mesaj-joc");

    literaInput.value = "";
    mesajJoc.innerText = "";

    if (!/^[A-ZĂÂÎȘȚ]$/.test(litera)) {
        mesajJoc.innerText = "Eroare: Se accepta doar litere!";
        return;
    }

    if (litereCorecte.includes(litera) || litereGresite.includes(litera)) {
        mesajJoc.innerText = "Ai mai incercat aceasta litera!";
        return;
    }

    // Verificare daca litera este in cuvantul secret
    if (cuvantSecret.includes(litera)) {
        litereCorecte.push(litera);
    } else {
        litereGresite.push(litera);
        vietiRamase--;
        mesajJoc.innerText = "Litera gresita!";

        if (vietiRamase === 0) {
            afiseazaFinalJoc(false);
            return;
        }
    }
    actualizeazaEcranJoc();
}

// Logica de desenare a omuletului spanzurat
function deseneazaOmulet(stadiu) {
    const desen = document.getElementById("desen");
    let grafica = [
        "      \n      \n      \n      \n      \n      \n=========",
        "  +---+\n  |   |\n      |\n      |\n      |\n      |\n=========",
        "  +---+\n  |   |\n  O   |\n      |\n      |\n      |\n=========",
        "  +---+\n  |   |\n  O   |\n  |   |\n      |\n      |\n=========",
        "  +---+\n  |   |\n  O   |\n /|   |\n      |\n      |\n=========",
        "  +---+\n  |   |\n  O   |\n /|\\  |\n      |\n      |\n=========",
        "  +---+\n  |   |\n  O   |\n /|\\  |\n /    |\n      |\n=========",
        "  +---+\n  |   |\n  O   |\n /|\\  |\n / \\  |\n      |\n========="
    ];

    let partiCorp = [
        "Picior drept", "Picior stang", "Brat drept", "Brat stang", "Trunchi", "Cap", "Stalp"
    ];

    let stadiuDesen = Math.min(stadiu, partiCorp.length);
    let textDesen = "Stadiu: " + (stadiuDesen > 0 ? partiCorp.slice(0, stadiuDesen).join(", ") : "Nimic") + "\n\n";


    // Simplificarea logicii de desenare
    let desenFinal = "";
    if (stadiu >= 1) desenFinal += "Cap\n";
    if (stadiu >= 2) desenFinal += "Trunchi\n";
    if (stadiu >= 3) desenFinal += "Brat stang\n";
    if (stadiu >= 4) desenFinal += "Brat drept\n";
    if (stadiu >= 5) desenFinal += "Picior stang\n";
    if (stadiu >= 6) desenFinal += "Picior drept\n";

    desen.innerText = desenFinal;
}

// Afisarea ecranului final al jocului
function afiseazaFinalJoc(castigat) {
    document.getElementById("joc").classList.add("ascuns");
    document.getElementById("final-joc").classList.remove("ascuns");

    const mesajRezultat = document.getElementById("rezultat");
    if (castigat) {
        mesajRezultat.innerText = `Ai castigat! Felicitari! Cuvantul era: ${cuvantSecret}`;
        mesajRezultat.style.color = "green";
    } else {
        mesajRezultat.innerText = `Ai pierdut! Cuvantul era: ${cuvantSecret}`;
        mesajRezultat.style.color = "red";
    }
}

// Resetarea jocului
function reseteazaJocul() {
    document.getElementById("final-joc").classList.add("ascuns");
    document.getElementById("setare-joc").classList.remove("ascuns");
    document.getElementById("input-cuvant").value = "";
    document.getElementById("mesaj-eroare").innerText = "";
    // Asigură-te că butoanele sunt vizibile la resetare
    const butoane = document.querySelectorAll("#final-joc button");
    butoane.forEach(buton => buton.style.display = "inline-block");
    document.getElementById("mesaj-ramas-bun").classList.add("ascuns");
}

// Inchiderea jocului
function inchideJoc() {
    document.getElementById("rezultat").innerText = "Multumim pentru joc!";
    document.getElementById("mesaj-ramas-bun").classList.remove("ascuns");
    const butoane = document.querySelectorAll("#final-joc button");
    butoane.forEach(buton => buton.style.display = "none");
}

// Permite tasta Enter pentru a ghici litera rapid
document.getElementById("input-litera").addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        ghicesteLitera();
    }
});