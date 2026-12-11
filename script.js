
/* ============================= */
/* MENU BURGER */
/* ============================= */

const sorcier = document.querySelector("#sorcier");
const menu = document.querySelector("#menu");

if (sorcier && menu) {

    sorcier.addEventListener("click", function () {

        menu.classList.toggle("ouverte");

        const ouvert = menu.classList.contains("ouverte");

        sorcier.setAttribute("aria-expanded", ouvert);

    });

    // Fermer le menu avec Echap

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            menu.classList.remove("ouverte");
            sorcier.setAttribute("aria-expanded", "false");

        }

    });

    // Fermer le menu après avoir choisi une page

    const liensMenu = menu.querySelectorAll("a");

    liensMenu.forEach(function (lien) {

        lien.addEventListener("click", function () {

            menu.classList.remove("ouverte");
            sorcier.setAttribute("aria-expanded", "false");

        });

    });

    // Fermer le menu lorsqu'on passe sur ordinateur

    window.addEventListener("resize", function () {

        if (window.innerWidth >= 768) {

            menu.classList.remove("ouverte");
            sorcier.setAttribute("aria-expanded", "false");

        }

    });

}


/* ============================= */
/* PAGE ACTIVE */
/* ============================= */

const pageActuelle = document.body.dataset.page;
const liensNavigation = document.querySelectorAll(".menu a");

liensNavigation.forEach(function (lien) {

    if (lien.dataset.page === pageActuelle) {

        lien.classList.add("active");
        lien.setAttribute("aria-current", "page");

    }

});


/* ============================= */
/* THEME CLAIR ET SOMBRE */
/* ============================= */

const boutonTheme = document.querySelector("#theme");

// Récupérer le thème enregistré

const themeEnregistre = localStorage.getItem("theme");

if (themeEnregistre === "clair") {

    document.body.classList.add("theme-clair");

}

// Mettre à jour le bouton

function actualiserBoutonTheme() {

    const clair = document.body.classList.contains("theme-clair");

    boutonTheme.setAttribute("aria-pressed", clair);

    if (clair) {

        boutonTheme.textContent = "🌙 Thème sombre";

    } else {

        boutonTheme.textContent = "☀️ Thème clair";

    }

}

if (boutonTheme) {

    actualiserBoutonTheme();

    boutonTheme.addEventListener("click", function () {

        document.body.classList.toggle("theme-clair");

        const clair = document.body.classList.contains("theme-clair");

        if (clair) {

            localStorage.setItem("theme", "clair");

        } else {

            localStorage.setItem("theme", "sombre");

        }

        actualiserBoutonTheme();

    });

}


/* ============================= */
/* VIDEO DE FOND */
/* ============================= */

const video = document.querySelector(".fond-video");

const animationsReduites = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

if (video && animationsReduites.matches) {

    video.pause();

}


/* ============================= */
/* QUESTIONS DU QUIZ */
/* ============================= */

const questions = [

    {
        question: "Dans quelle maison est Harry Potter ?",
        reponses: ["Serpentard", "Gryffondor", "Serdaigle", "Poufsouffle"],
        bonneReponse: 1,
        explication: "Harry Potter appartient à Gryffondor."
    },

    {
        question: "Comment s'appelle l'école de Harry Potter ?",
        reponses: ["Beauxbâtons", "Durmstrang", "Poudlard", "Ilvermorny"],
        bonneReponse: 2,
        explication: "L'école de Harry Potter s'appelle Poudlard."
    },

    {
        question: "Quel est le meilleur ami de Harry Potter ?",
        reponses: ["Drago Malefoy", "Neville Londubat", "Cedric Diggory", "Ron Weasley"],
        bonneReponse: 3,
        explication: "Ron Weasley est le meilleur ami de Harry."
    },

    {
        question: "Quel sort permet de faire de la lumière ?",
        reponses: ["Lumos", "Expelliarmus", "Alohomora", "Accio"],
        bonneReponse: 0,
        explication: "Lumos permet d'allumer la lumière au bout de la baguette."
    },

    {
        question: "Quel animal représente Serdaigle ?",
        reponses: ["Un lion", "Un aigle", "Un serpent", "Un blaireau"],
        bonneReponse: 1,
        explication: "L'aigle est l'animal associé à Serdaigle."
    },

    {
        question: "Comment s'appelle le directeur de Poudlard au début de la saga ?",
        reponses: ["Severus Rogue", "Hagrid", "Albus Dumbledore", "Sirius Black"],
        bonneReponse: 2,
        explication: "Albus Dumbledore est le directeur de Poudlard."
    }

];


/* ============================= */
/* FONCTIONNEMENT DU QUIZ */
/* ============================= */

// Récupérer les éléments du quiz

const questionElement = document.querySelector("#question");
const reponsesElement = document.querySelector("#reponses");
const resultatElement = document.querySelector("#resultat");
const progressionElement = document.querySelector("#progression");
const scoreElement = document.querySelector("#score");

const boutonSuivant = document.querySelector("#suivant");
const questionContainer = document.querySelector("#question-container");

const finQuiz = document.querySelector("#fin-quiz");
const resultatFinal = document.querySelector("#resultat-final");
const boutonRecommencer = document.querySelector("#recommencer");

// Variables du quiz

let numeroQuestion = 0;
let score = 0;
let repondu = false;


// Afficher une question

function afficherQuestion() {

    const questionActuelle = questions[numeroQuestion];

    repondu = false;

    progressionElement.textContent =
        "Question " + (numeroQuestion + 1) + " / " + questions.length;

    scoreElement.textContent = "Score : " + score;

    questionElement.textContent = questionActuelle.question;

    resultatElement.textContent = "";

    boutonSuivant.hidden = true;

    reponsesElement.innerHTML = "";

    // Créer les boutons de réponse

    questionActuelle.reponses.forEach(function (reponse, index) {

        const bouton = document.createElement("button");

        bouton.type = "button";
        bouton.textContent = reponse;

        bouton.dataset.index = index;

        reponsesElement.appendChild(bouton);

    });

    // Ajouter un événement à chaque réponse

    const boutonsReponses = reponsesElement.querySelectorAll("button");

    boutonsReponses.forEach(function (bouton) {

        bouton.addEventListener("click", function () {

            verifierReponse(bouton);

        });

    });

}


// Vérifier la réponse choisie

function verifierReponse(boutonChoisi) {

    if (repondu) {
        return;
    }

    repondu = true;

    const questionActuelle = questions[numeroQuestion];

    const choix = Number(boutonChoisi.dataset.index);

    const boutonsReponses = reponsesElement.querySelectorAll("button");

    boutonsReponses.forEach(function (bouton) {

        bouton.disabled = true;

        if (Number(bouton.dataset.index) === questionActuelle.bonneReponse) {

            bouton.classList.add("bonne-reponse");

        }

    });

    if (choix === questionActuelle.bonneReponse) {

        score++;

        resultatElement.textContent =
            "Bonne réponse ! " + questionActuelle.explication;

    } else {

        resultatElement.textContent =
            "Mauvaise réponse ! " + questionActuelle.explication;

        boutonChoisi.classList.add("mauvaise-reponse");

    }

    scoreElement.textContent = "Score : " + score;

    boutonSuivant.hidden = false;

    if (numeroQuestion === questions.length - 1) {

        boutonSuivant.textContent = "Voir mon résultat";

    } else {

        boutonSuivant.textContent = "Question suivante";

    }

}


// Passer à la question suivante

function questionSuivante() {

    numeroQuestion++;

    if (numeroQuestion < questions.length) {

        afficherQuestion();

    } else {

        afficherResultat();

    }

}


// Afficher le résultat final

function afficherResultat() {

    questionContainer.hidden = true;

    finQuiz.hidden = false;

    progressionElement.textContent = "Quiz terminé !";

    let message = "";

    if (score === questions.length) {

        message = "Excellent ! Tu es un véritable sorcier !";

    } else if (score >= 4) {

        message = "Bravo ! Tu connais bien Harry Potter !";

    } else if (score >= 2) {

        message = "Pas mal ! Tu peux encore progresser !";

    } else {

        message = "Il est temps de retourner à Poudlard !";

    }

    resultatFinal.textContent =
        "Tu as obtenu " + score + " bonne(s) réponse(s) sur "
        + questions.length + ". " + message;

}


// Recommencer le quiz

function recommencerQuiz() {

    numeroQuestion = 0;

    score = 0;

    finQuiz.hidden = true;

    questionContainer.hidden = false;

    boutonSuivant.textContent = "Question suivante";

    afficherQuestion();

}


// Lancer le quiz uniquement si ses éléments existent

if (
    questionElement &&
    reponsesElement &&
    boutonSuivant &&
    boutonRecommencer
) {

    afficherQuestion();

    boutonSuivant.addEventListener("click", questionSuivante);

    boutonRecommencer.addEventListener("click", recommencerQuiz);

}

