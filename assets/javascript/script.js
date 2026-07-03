// Variabile globale pentru starea jocului
let cuvantSecret = "";
let vietiMaxime = 0;
let vietiRamase = 0;
let litereGresite = [];
let litereCorecte = [];
// Functie pentru validarea cuvantului si inceperea jocului
function valideazaSiIncepe() {
    // Preluarea valorilor din formular
    const dificultateSelect = document.getElementById("dificultate").value;
    // Preluarea cuvantului secret si transformarea in majuscule
    const cuvantSecretInput = document.getElementById("input-cuvant").value.toUpperCase();
    // Preluarea mesajului de eroare
    const mesajEroare = document.getElementById("mesaj-eroare");
// Resetarea mesajului de eroare
    mesajEroare.innerText = "";

    // Verificare caractere permise
    if (!/^[A-ZĂÂÎȘȚ]+$/.test(cuvantSecretInput)) {
        // Afisarea mesajului de eroare
        mesajEroare.innerText = "Eroare: Cuvântul trebuie să conțină doar litere!";
        return;
    }
// Verificare lungime cuvant in functie de dificultate
    if (dificultateSelect === "usor") {
        // Verificare lungime cuvant pentru dificultatea "usor"
        if (cuvantSecretInput.length > 5) {
            mesajEroare.innerText = "Eroare: Cuvântul trebuie să aibă maxim 5 litere pentru dificultatea selectată!";
            return;
        }
        vietiMaxime = 10;

        // Verificare lungime cuvant pentru dificultatea "mediu"
    } else if (dificultateSelect === "mediu") {
        if (cuvantSecretInput.length < 6 || cuvantSecretInput.length > 9) {
            mesajEroare.innerText = "Eroare: Cuvântul trebuie să aibă între 6 și 9 litere pentru dificultatea selectată!";
            return;
        }
        vietiMaxime = 8;

        // Verificare lungime cuvant pentru dificultatea "greu"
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
    // Afisarea ecranului de joc
    document.getElementById("joc").classList.remove("ascuns");
    // Resetarea desenului omuletului
    const desen = document.getElementById("desen");
    desen.style.display = "none";
    desen.src = "";
    // Actualizarea ecranului jocului
    actualizeazaEcranJoc();
}

// Deseneaza si afiseaza starea curenta a jocului
function actualizeazaEcranJoc() {
    // Afisarea cuvantului cu literele ghicite si spatiile pentru cele necunoscute
    let afisaj = "";
    // Variabila pentru a verifica daca cuvantul a fost complet ghicit
    let cuvantCompletat = true;
    // Iterarea prin fiecare litera a cuvantului secret
    for (let i = 0; i < cuvantSecret.length; i++) {
        if (litereCorecte.includes(cuvantSecret[i])) {
            afisaj += cuvantSecret[i] + " ";
        } else {
            afisaj += "_ ";
            cuvantCompletat = false;
        }
    }
    // Afisarea cuvantului, vietilor ramase si literelor gresite
    document.getElementById("cuvant").innerText = afisaj.trim();
    document.getElementById("vieti").innerText = vietiRamase;
    document.getElementById("litere-gresite").innerText = litereGresite.join(", ");

    // Deseneaza omuletul
    deseneazaOmulet(vietiMaxime - vietiRamase);
    // Verifica daca cuvantul a fost complet ghicit
    if (cuvantCompletat) {
        afiseazaFinalJoc(true);
    }
}

// Introducerea literelor de catre jucator
function ghicesteLitera() {
    // Preluarea valorii din input
    const literaInput = document.getElementById("input-litera");
    let litera = literaInput.value.toUpperCase();
    const mesajJoc = document.getElementById("mesaj-joc");
    // Resetarea inputului
    literaInput.value = "";
    mesajJoc.innerText = "";

    if (!/^[A-ZĂÂÎȘȚ]$/.test(litera)) {
        mesajJoc.innerText = "Eroare: Se accepta doar litere!";
        return;
    }
    // Verificare daca litera a fost deja ghicita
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
    // Preluarea elementului img pentru desen
    const desen = document.getElementById("desen");
    let imagineDeAfisat = "1.png"; // Imaginea de start
    // Maparea stadiilor la imaginile corespunzatoare in functie de dificultate
    if (vietiMaxime === 10) { // Usor
        if (stadiu > 0) imagineDeAfisat = `${stadiu + 1}.png`;
    } else if (vietiMaxime === 8) { // Mediu
        const mapareStadiu = {
            0: "1.png", 1: "2.png", 2: "3.png", 3: "5.png", 4: "7.png",
            5: "8.png", 6: "9.png", 7: "10.png"
        };
        imagineDeAfisat = mapareStadiu[stadiu];
    } else if (vietiMaxime === 5) { // Greu
        const mapareStadiu = {
            0: "1.png", 1: "3.png", 2: "5.png", 3: "7.png", 4: "10.png"
        };
        imagineDeAfisat = mapareStadiu[stadiu];
    }

    if (imagineDeAfisat) {
        desen.src = `assets/images/${imagineDeAfisat}`;
        desen.style.display = "inline-block";
    }
}

// Afisarea ecranului final al jocului
function afiseazaFinalJoc(castigat) {
    document.getElementById("joc").classList.add("ascuns");
    document.getElementById("final-joc").classList.remove("ascuns");
// Afisarea mesajului final in functie de rezultat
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
    // Resetarea desenului omuletului
    const desen = document.getElementById("desen");
    desen.src = "";
    desen.style.display = "none";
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