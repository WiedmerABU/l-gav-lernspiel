// -----------------------------
// FRAGEN UND ANTWORTEN
// -----------------------------

const questions = [
    {
        title: "1. Geltungsbereich",
        situation:
            "Lusia und Nils beginnen ihre Arbeit in der Küche eines Hotels. Nils fragt, ob der L-GAV auch für sie gilt.",
        question: "Welche Aussage ist richtig?",
        answers: [
            "Der L-GAV gilt nur für grosse Hotelbetriebe.",
            "Der L-GAV gilt grundsätzlich für gastgewerbliche Betriebe und deren Mitarbeitende.",
            "Der L-GAV gilt nur für Lernende.",
            "Der L-GAV gilt nur für Mitarbeitende im Service."
        ],
        correct: 1,
        explanation:
            "Richtig: Der L-GAV gilt grundsätzlich für gastgewerbliche Betriebe und deren Mitarbeitende."
    },
    {
        title: "2. Mindestlohn",
        situation:
            "Lusia hat ihre Lehre als Köchin EFZ abgeschlossen. Eine Kollegin behauptet, der Betrieb könne den Lohn frei bestimmen.",
        question: "Was antwortest du?",
        answers: [
            "Der Betrieb darf jeden beliebigen Lohn festlegen.",
            "Im Gastgewerbe gibt es keine Mindestlöhne.",
            "Der Mindestlohn richtet sich unter anderem nach Ausbildung und Qualifikation.",
            "Nur das Alter bestimmt die Höhe des Mindestlohns."
        ],
        correct: 2,
        explanation:
            "Richtig: Die Mindestlohnkategorie richtet sich insbesondere nach der Ausbildung und der beruflichen Qualifikation."
    },
    {
        title: "3. 13. Monatslohn",
        situation:
            "Im Dezember fragt Nils, ob er zusätzlich zu seinen Monatslöhnen einen 13. Monatslohn erhält.",
        question: "Welche Aussage ist richtig?",
        answers: [
            "Nur Mitarbeitende im Kader erhalten einen 13. Monatslohn.",
            "Der 13. Monatslohn ist immer freiwillig.",
            "Grundsätzlich besteht Anspruch auf einen anteilsmässigen 13. Monatslohn.",
            "Der Anspruch entsteht erst nach fünf Dienstjahren."
        ],
        correct: 2,
        explanation:
            "Richtig: Mitarbeitende haben grundsätzlich Anspruch auf einen anteilsmässigen 13. Monatslohn."
    },
    {
        title: "4. Ferien",
        situation:
            "Lusia plant ihre Sommerferien und möchte wissen, wie viele Ferienwochen ihr grundsätzlich zustehen.",
        question: "Welche Antwort ist richtig?",
        answers: [
            "Vier Wochen",
            "Fünf Wochen",
            "Sechs Wochen",
            "Der Betrieb entscheidet ohne Vorgaben."
        ],
        correct: 1,
        explanation:
            "Richtig: Der L-GAV sieht grundsätzlich fünf Wochen Ferien pro Jahr vor."
    },
    {
        title: "5. Arbeitszeit",
        situation:
            "Wegen mehrerer Bankette arbeitet Nils während einiger Wochen sehr lange. Er überprüft deshalb seine Arbeitszeit.",
        question: "Welche Aussage beschreibt die Regelung grundsätzlich richtig?",
        answers: [
            "Die durchschnittliche Wochenarbeitszeit beträgt grundsätzlich 35 Stunden.",
            "Die durchschnittliche Wochenarbeitszeit beträgt grundsätzlich 40 Stunden.",
            "Die durchschnittliche Wochenarbeitszeit beträgt grundsätzlich 42 Stunden.",
            "Im Gastgewerbe gibt es keine Regelung zur Arbeitszeit."
        ],
        correct: 2,
        explanation:
            "Richtig: Die durchschnittliche wöchentliche Arbeitszeit beträgt grundsätzlich 42 Stunden. Für bestimmte Betriebe können besondere Regelungen gelten."
    },
    {
        title: "6. Überstunden",
        situation:
            "Nach einem grossen Anlass arbeitet Lusia vier Stunden länger als geplant.",
        question: "Was geschieht grundsätzlich mit diesen Überstunden?",
        answers: [
            "Sie verfallen automatisch.",
            "Sie müssen grundsätzlich kompensiert oder gemäss den Regeln entschädigt werden.",
            "Sie werden grundsätzlich nie bezahlt.",
            "Ein Anspruch entsteht erst ab zehn Überstunden."
        ],
        correct: 1,
        explanation:
            "Richtig: Überstunden müssen grundsätzlich durch Freizeit ausgeglichen oder entsprechend entschädigt werden."
    },
    {
        title: "7. Krankheit",
        situation:
            "Lusia erkrankt an einer Grippe und kann mehrere Tage nicht zur Arbeit erscheinen.",
        question: "Welche Aussage trifft grundsätzlich zu?",
        answers: [
            "Ab dem ersten Krankheitstag entfällt der Lohn vollständig.",
            "Nur Lernende erhalten bei Krankheit weiterhin Lohn.",
            "Der Betrieb darf frei entscheiden, ob er Lohn bezahlt.",
            "Es besteht grundsätzlich Anspruch auf eine Lohnfortzahlung nach den geltenden Regeln."
        ],
        correct: 3,
        explanation:
            "Richtig: Bei Krankheit besteht grundsätzlich Anspruch auf eine Lohnfortzahlung beziehungsweise Leistungen der Krankentaggeldversicherung."
    },
    {
        title: "8. Feiertage",
        situation:
            "Vor Weihnachten vergleichen Lusia und Nils ihre Einsatzpläne und sprechen über bezahlte Feiertage.",
        question: "Welche Aussage ist richtig?",
        answers: [
            "Der L-GAV sieht sechs bezahlte Feiertage pro Jahr vor.",
            "Es gibt grundsätzlich zwölf bezahlte Feiertage.",
            "Feiertage werden im Gastgewerbe nie bezahlt.",
            "Bezahlte Feiertage gelten nur für Vollzeitmitarbeitende."
        ],
        correct: 0,
        explanation:
            "Richtig: Der L-GAV sieht grundsätzlich sechs bezahlte Feiertage pro Jahr vor."
    },
    {
        title: "9. Arbeitsvertrag",
        situation:
            "Eine Kollegin möchte ihren Vertrag unterschreiben, ohne ihn genau zu lesen. Lusia rät ihr, die wichtigsten Angaben zu kontrollieren.",
        question: "Welche Antwort ist richtig?",
        answers: [
            "Im Arbeitsvertrag muss nur der Monatslohn stehen.",
            "Im Arbeitsvertrag müssen nur die Ferien geregelt sein.",
            "Im Arbeitsvertrag müssen wesentliche Anstellungsbedingungen festgehalten sein.",
            "Ein Arbeitsvertrag benötigt keine Angaben zur Anstellung."
        ],
        correct: 2,
        explanation:
            "Richtig: Wesentliche Anstellungsbedingungen wie Funktion, Lohn und Beginn der Anstellung müssen klar geregelt sein."
    },
    {
        title: "10. Kontrolle",
        situation:
            "Der Küchenchef erzählt, dass der Betrieb kontrolliert werden kann. Nils möchte wissen, wer die Einhaltung des L-GAV überprüft.",
        question: "Welche Stelle ist dafür zuständig?",
        answers: [
            "Das Steueramt",
            "Die Polizei",
            "Die Gemeindeverwaltung",
            "Die Paritätische Landeskommission"
        ],
        correct: 3,
        explanation:
            "Richtig: Die Paritätische Landeskommission kontrolliert die Einhaltung des L-GAV."
    }
];

// -----------------------------
// SPIELSTAND
// -----------------------------

let currentQuestion = null;

// Anzahl Versuche pro Frage
let attempts = new Array(questions.length).fill(0);

// Erreichte Medaille pro Frage
let medals = new Array(questions.length).fill(null);

// -----------------------------
// HTML-ELEMENTE
// -----------------------------

const startSection = document.getElementById("start");
const overviewSection = document.getElementById("overview");
const questionSection = document.getElementById("question");
const resultSection = document.getElementById("result");

const startButton = document.getElementById("startButton");
const questionList = document.getElementById("questionList");
const questionTitle = document.getElementById("questionTitle");
const questionText = document.getElementById("questionText");
const answersContainer = document.getElementById("answers");
const medalsText = document.getElementById("medals");

// -----------------------------
// START
// -----------------------------

startButton.addEventListener("click", function () {
    startSection.style.display = "none";
    overviewSection.style.display = "block";

    showOverview();
});

// -----------------------------
// FRAGENÜBERSICHT
// -----------------------------

function showOverview() {
    overviewSection.style.display = "block";
    questionSection.style.display = "none";
    resultSection.style.display = "none";

    questionList.innerHTML = "";

    questions.forEach(function (question, index) {
        const button = document.createElement("button");

        let medalDisplay = "";

        if (medals[index] === "gold") {
            medalDisplay = " 🥇";
        } else if (medals[index] === "silver") {
            medalDisplay = " 🥈";
        } else if (medals[index] === "bronze") {
            medalDisplay = " 🥉";
        }

        button.textContent = question.title + medalDisplay;

        if (medals[index] !== null) {
            button.disabled = true;
        } else {
            button.addEventListener("click", function () {
                openQuestion(index);
            });
        }

        questionList.appendChild(button);
    });

    const solvedQuestions = medals.filter(function (medal) {
        return medal !== null;
    }).length;

    if (solvedQuestions === questions.length) {
        const resultButton = document.createElement("button");
        resultButton.textContent = "Auswertung anzeigen";

        resultButton.addEventListener("click", showResult);

        questionList.appendChild(resultButton);
    }
}

// -----------------------------
// FRAGE ÖFFNEN
// -----------------------------

function openQuestion(index) {
    currentQuestion = index;

    overviewSection.style.display = "none";
    questionSection.style.display = "block";

    const question = questions[index];

    questionTitle.textContent = question.title;

    questionText.innerHTML =
        "<strong>Situation:</strong><br>" +
        question.situation +
        "<br><br><strong>" +
        question.question +
        "</strong>";

    showAnswers();
}

// -----------------------------
// ANTWORTEN ANZEIGEN
// -----------------------------

function showAnswers() {
    answersContainer.innerHTML = "";

    const question = questions[currentQuestion];

    question.answers.forEach(function (answer, answerIndex) {
        const button = document.createElement("button");

        button.textContent =
            String.fromCharCode(65 + answerIndex) + ") " + answer;

        button.addEventListener("click", function () {
            checkAnswer(answerIndex);
        });

        answersContainer.appendChild(button);
    });
}

// -----------------------------
// ANTWORT PRÜFEN
// -----------------------------

function checkAnswer(selectedAnswer) {
    attempts[currentQuestion]++;

    const question = questions[currentQuestion];

    if (selectedAnswer === question.correct) {
        handleCorrectAnswer();
    } else {
        handleWrongAnswer();
    }
}

// -----------------------------
// RICHTIGE ANTWORT
// -----------------------------

function handleCorrectAnswer() {
    let medal;
    let medalSymbol;

    if (attempts[currentQuestion] === 1) {
        medal = "gold";
        medalSymbol = "🥇 Goldmedaille";
    } else if (attempts[currentQuestion] === 2) {
        medal = "silver";
        medalSymbol = "🥈 Silbermedaille";
    } else {
        medal = "bronze";
        medalSymbol = "🥉 Bronzemedaille";
    }

    medals[currentQuestion] = medal;

    answersContainer.innerHTML =
        "<div class='feedback correct'>" +
        "<h3>Richtig!</h3>" +
        "<p>" + questions[currentQuestion].explanation + "</p>" +
        "<p><strong>Du erhältst eine " + medalSymbol + ".</strong></p>" +
        "<button id='backButton'>Zurück zur Übersicht</button>" +
        "</div>";

    document
        .getElementById("backButton")
        .addEventListener("click", showOverview);
}

// -----------------------------
// FALSCHE ANTWORT
// -----------------------------

// -----------------------------
// FALSCHE ANTWORT
// -----------------------------

function handleWrongAnswer() {
    let seconds = 15;

    const buttons = answersContainer.querySelectorAll("button");

    buttons.forEach(function (button) {
        button.disabled = true;
    });

    const feedback = document.createElement("div");
    feedback.className = "feedback wrong";

    feedback.innerHTML =
        "<h3>❌ Leider falsch</h3>" +
        "<p>Überlege dir die Situation nochmals.</p>" +
        "<p>Neuer Versuch in <strong><span id='countdown'>" +
        seconds +
        "</span> Sekunden</strong>.</p>";

    answersContainer.appendChild(feedback);

    const countdown = setInterval(function () {
        seconds--;

        const countdownElement = document.getElementById("countdown");

        if (countdownElement) {
            countdownElement.textContent = seconds;
        }

        if (seconds <= 0) {
            clearInterval(countdown);
            showAnswers();
        }
    }, 1000);
}

// -----------------------------
// SCHLUSSAUSWERTUNG
// -----------------------------

function showResult() {
    overviewSection.style.display = "none";
    questionSection.style.display = "none";
    resultSection.style.display = "block";

    const gold = medals.filter(function (medal) {
        return medal === "gold";
    }).length;

    const silver = medals.filter(function (medal) {
        return medal === "silver";
    }).length;

    const bronze = medals.filter(function (medal) {
        return medal === "bronze";
    }).length;

    let title;

    if (gold >= 9) {
        title = "L-GAV-Profi";
    } else if (gold >= 6) {
        title = "Gastro-Fachperson";
    } else {
        title = "L-GAV-Einsteiger";
    }

    medalsText.innerHTML =
        "<strong>Dein Ergebnis</strong><br><br>" +
        "🥇 Goldmedaillen: " + gold + "<br>" +
        "🥈 Silbermedaillen: " + silver + "<br>" +
        "🥉 Bronzemedaillen: " + bronze + "<br><br>" +
        "<strong>Dein Titel: " + title + "</strong>";
}
