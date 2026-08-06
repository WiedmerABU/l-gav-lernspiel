"use strict";

/*
-----------------------------------------
FRAGEN DES L-GAV-LERNSPIELS
-----------------------------------------
correct entspricht dem Index der richtigen
Antwort. Die Zählung beginnt bei 0.
*/

const questions = [
    {
        title: "Geltungsbereich des L-GAV",

        shortTitle: "Geltungsbereich",

        situation:
            "Lusia und Nils beginnen ihre Arbeit in der Küche des Hotels Alpenblick. Nils fragt den Küchenchef, ob der L-GAV auch für Mitarbeitende in einer Hotelküche gilt.",

        question:
            "Welche Auskunft ist richtig?",

        answers: [
            "Der L-GAV gilt nur für grosse Hotels mit mehr als 50 Mitarbeitenden.",

            "Der L-GAV gilt grundsätzlich für gastgewerbliche Betriebe und deren Mitarbeitende, sofern keine Ausnahme besteht.",

            "Der L-GAV gilt ausschliesslich für Lernende im Gastgewerbe.",

            "Der L-GAV gilt nur für Mitarbeitende, die im Service tätig sind."
        ],

        correct: 1,

        explanation:
            "Der L-GAV gilt grundsätzlich für gastgewerbliche Betriebe und deren Mitarbeitende. Dazu gehören in der Regel auch Mitarbeitende einer Hotelküche."
    },

    {
        title: "Mindestlohn",

        shortTitle: "Mindestlohn",

        situation:
            "Lusia hat ihre Ausbildung als Köchin EFZ abgeschlossen. Eine Kollegin behauptet, der Betrieb dürfe den Lohn unabhängig von ihrer Ausbildung frei festlegen.",

        question:
            "Wie soll Lusia diese Aussage beurteilen?",

        answers: [
            "Die Aussage stimmt, weil es im Gastgewerbe keine verbindlichen Mindestlöhne gibt.",

            "Die Aussage stimmt nur bei Mitarbeitenden, die jünger als 25 Jahre sind.",

            "Die Mindestlohnkategorie richtet sich unter anderem nach Ausbildung und beruflicher Qualifikation.",

            "Der Mindestlohn hängt ausschliesslich vom Umsatz des Betriebs ab."
        ],

        correct: 2,

        explanation:
            "Die Mindestlohnkategorie richtet sich insbesondere nach der Ausbildung und der beruflichen Qualifikation der angestellten Person."
    },

    {
        title: "13. Monatslohn",

        shortTitle: "13. Monatslohn",

        situation:
            "Im Dezember fragt sich Nils, ob er zusätzlich zu den zwölf Monatslöhnen einen 13. Monatslohn erhält. Er arbeitet noch nicht während eines ganzen Jahres im Betrieb.",

        question:
            "Welche Aussage trifft grundsätzlich zu?",

        answers: [
            "Nur Mitarbeitende mit einer Kaderfunktion erhalten einen 13. Monatslohn.",

            "Der 13. Monatslohn ist vollständig freiwillig.",

            "Es besteht grundsätzlich Anspruch auf einen anteilsmässigen 13. Monatslohn.",

            "Der Anspruch entsteht erst nach fünf vollständig geleisteten Dienstjahren."
        ],

        correct: 2,

        explanation:
            "Mitarbeitende haben grundsätzlich Anspruch auf einen 13. Monatslohn. Bei einem unvollständigen Arbeitsjahr wird dieser anteilsmässig berechnet."
    },

    {
        title: "Ferienanspruch",

        shortTitle: "Ferien",

        situation:
            "Lusia plant ihre Sommerferien. Eine Kollegin erklärt ihr, im Gastgewerbe seien grundsätzlich nur vier Ferienwochen vorgesehen.",

        question:
            "Welche Auskunft ist korrekt?",

        answers: [
            "Lusia hat grundsätzlich Anspruch auf vier Ferienwochen.",

            "Lusia hat grundsätzlich Anspruch auf fünf Ferienwochen.",

            "Lusia hat grundsätzlich Anspruch auf sechs Ferienwochen.",

            "Die Anzahl Ferienwochen wird vollständig durch den Betrieb bestimmt."
        ],

        correct: 1,

        explanation:
            "Der L-GAV sieht grundsätzlich einen Ferienanspruch von fünf Wochen pro Jahr vor."
    },

    {
        title: "Wöchentliche Arbeitszeit",

        shortTitle: "Arbeitszeit",

        situation:
            "Wegen mehrerer Bankette arbeitet Nils während einiger Wochen besonders lange. Er möchte wissen, von welcher durchschnittlichen Wochenarbeitszeit der L-GAV grundsätzlich ausgeht.",

        question:
            "Welche Aussage ist richtig?",

        answers: [
            "Die durchschnittliche Wochenarbeitszeit beträgt grundsätzlich 35 Stunden.",

            "Die durchschnittliche Wochenarbeitszeit beträgt grundsätzlich 40 Stunden.",

            "Die durchschnittliche Wochenarbeitszeit beträgt grundsätzlich 42 Stunden.",

            "Im Gastgewerbe gibt es keine Regelung zur wöchentlichen Arbeitszeit."
        ],

        correct: 2,

        explanation:
            "Die durchschnittliche wöchentliche Arbeitszeit beträgt grundsätzlich 42 Stunden. Für bestimmte Betriebsarten können besondere Regelungen gelten."
    },

    {
        title: "Überstunden",

        shortTitle: "Überstunden",

        situation:
            "Nach einer grossen Hochzeitsfeier arbeitet Lusia vier Stunden länger als im Einsatzplan vorgesehen. Der Küchenchef erklärt ihr, diese Stunden würden automatisch verfallen.",

        question:
            "Wie ist die Situation grundsätzlich zu beurteilen?",

        answers: [
            "Der Küchenchef hat recht, weil einzelne Überstunden immer verfallen.",

            "Überstunden müssen grundsätzlich kompensiert oder gemäss den geltenden Regeln entschädigt werden.",

            "Überstunden werden im Gastgewerbe grundsätzlich nie bezahlt oder kompensiert.",

            "Ein Anspruch entsteht erst, wenn mindestens zehn Überstunden erreicht wurden."
        ],

        correct: 1,

        explanation:
            "Überstunden müssen grundsätzlich durch Freizeit ausgeglichen oder nach den geltenden Bestimmungen entschädigt werden."
    },

    {
        title: "Krankheit und Lohn",

        shortTitle: "Krankheit",

        situation:
            "Lusia erkrankt an einer Grippe und kann während mehrerer Tage nicht arbeiten. Sie hat ihre Arbeitsunfähigkeit ordnungsgemäss gemeldet.",

        question:
            "Welche Aussage trifft grundsätzlich zu?",

        answers: [
            "Ab dem ersten Krankheitstag entfällt ihr Lohn vollständig.",

            "Nur Lernende erhalten bei Krankheit weiterhin Leistungen.",

            "Der Betrieb entscheidet ohne Vorgaben, ob er während der Krankheit etwas bezahlt.",

            "Es besteht grundsätzlich Anspruch auf Lohnfortzahlung beziehungsweise auf Leistungen der Krankentaggeldversicherung."
        ],

        correct: 3,

        explanation:
            "Bei einer unverschuldeten Arbeitsunfähigkeit besteht grundsätzlich ein Anspruch auf Lohnfortzahlung beziehungsweise auf Leistungen der Krankentaggeldversicherung."
    },

    {
        title: "Bezahlte Feiertage",

        shortTitle: "Feiertage",

        situation:
            "Vor Weihnachten vergleichen Lusia und Nils ihre Einsatzpläne. Nils ist unsicher, wie viele bezahlte Feiertage der L-GAV grundsätzlich vorsieht.",

        question:
            "Welche Auskunft ist richtig?",

        answers: [
            "Der L-GAV sieht grundsätzlich sechs bezahlte Feiertage pro Jahr vor.",

            "Der L-GAV sieht grundsätzlich zwölf bezahlte Feiertage pro Jahr vor.",

            "Im Gastgewerbe werden Feiertage grundsätzlich nie bezahlt.",

            "Bezahlte Feiertage gelten ausschliesslich für Vollzeitmitarbeitende."
        ],

        correct: 0,

        explanation:
            "Der L-GAV sieht grundsätzlich sechs bezahlte Feiertage pro Jahr vor."
    },

    {
        title: "Inhalt des Arbeitsvertrags",

        shortTitle: "Arbeitsvertrag",

        situation:
            "Eine neue Kollegin möchte ihren Vertrag unterschreiben, ohne ihn genau zu prüfen. Lusia empfiehlt ihr, zuerst die wesentlichen Anstellungsbedingungen zu kontrollieren.",

        question:
            "Welche Aussage ist richtig?",

        answers: [
            "Im Arbeitsvertrag muss ausschliesslich der Monatslohn festgehalten werden.",

            "Im Arbeitsvertrag müssen nur der Ferienanspruch und die Feiertage geregelt werden.",

            "Wesentliche Anstellungsbedingungen müssen im Arbeitsvertrag klar festgehalten werden.",

            "Ein Arbeitsvertrag benötigt keine Angaben zu Funktion, Lohn oder Beginn der Anstellung."
        ],

        correct: 2,

        explanation:
            "Im Arbeitsvertrag müssen die wesentlichen Anstellungsbedingungen klar geregelt sein. Dazu gehören beispielsweise Funktion, Lohn und Beginn des Arbeitsverhältnisses."
    },

    {
        title: "Kontrolle des L-GAV",

        shortTitle: "Kontrolle",

        situation:
            "Der Küchenchef erzählt, dass der Betrieb auf die Einhaltung des L-GAV kontrolliert werden kann. Nils möchte wissen, welche Stelle dafür zuständig ist.",

        question:
            "Welche Antwort ist richtig?",

        answers: [
            "Das kantonale Steueramt",

            "Die örtliche Polizei",

            "Die Gemeindeverwaltung",

            "Die Paritätische Landeskommission"
        ],

        correct: 3,

        explanation:
            "Die Paritätische Landeskommission kontrolliert die Einhaltung des L-GAV und kann entsprechende Kontrollen durchführen."
    }
];


/*
-----------------------------------------
SPIELSTAND
-----------------------------------------
*/

let currentQuestionIndex = null;

let attempts =
    new Array(questions.length).fill(0);

let medals =
    new Array(questions.length).fill(null);

let countdownInterval = null;


/*
-----------------------------------------
HTML-ELEMENTE
-----------------------------------------
*/

const startSection =
    document.getElementById("startSection");

const overviewSection =
    document.getElementById("overviewSection");

const questionSection =
    document.getElementById("questionSection");

const resultSection =
    document.getElementById("resultSection");


const startButton =
    document.getElementById("startButton");

const overviewButton =
    document.getElementById("overviewButton");

const continueButton =
    document.getElementById("continueButton");

const evaluationButton =
    document.getElementById("evaluationButton");

const restartButton =
    document.getElementById("restartButton");


const questionList =
    document.getElementById("questionList");

const evaluationArea =
    document.getElementById("evaluationArea");

const progressBar =
    document.getElementById("progressBar");

const progressNumber =
    document.getElementById("progressNumber");

const progressTrack =
    document.querySelector(".progress-track");


const questionNumber =
    document.getElementById("questionNumber");

const attemptDisplay =
    document.getElementById("attemptDisplay");

const questionTitle =
    document.getElementById("questionTitle");

const situationText =
    document.getElementById("situationText");

const questionText =
    document.getElementById("questionText");

const answersContainer =
    document.getElementById("answersContainer");


const timerArea =
    document.getElementById("timerArea");

const timerCircle =
    document.getElementById("timerCircle");

const timerNumber =
    document.getElementById("timerNumber");


const correctArea =
    document.getElementById("correctArea");

const earnedMedal =
    document.getElementById("earnedMedal");

const explanationText =
    document.getElementById("explanationText");

const medalText =
    document.getElementById("medalText");


const goldCount =
    document.getElementById("goldCount");

const silverCount =
    document.getElementById("silverCount");

const bronzeCount =
    document.getElementById("bronzeCount");

const resultTitle =
    document.getElementById("resultTitle");

const resultMessage =
    document.getElementById("resultMessage");


/*
-----------------------------------------
HILFSFUNKTION: ANSICHT WECHSELN
-----------------------------------------
*/

function showScreen(sectionToShow) {

    const allSections = [
        startSection,
        overviewSection,
        questionSection,
        resultSection
    ];

    allSections.forEach(function (section) {
        section.classList.add("hidden");
    });

    sectionToShow.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/*
-----------------------------------------
START
-----------------------------------------
*/

startButton.addEventListener(
    "click",
    function () {
        showOverview();
    }
);


/*
-----------------------------------------
ÜBERSICHT ANZEIGEN
-----------------------------------------
*/

function showOverview() {

    stopCountdown();

    showScreen(overviewSection);

    questionList.innerHTML = "";

    questions.forEach(
        function (question, index) {

            const button =
                document.createElement("button");

            button.type = "button";
            button.className = "question-button";

            const medal =
                medals[index];

            let statusSymbol = "→";
            let statusText = "Noch nicht gelöst";

            if (medal === "gold") {
                statusSymbol = "🥇";
                statusText = "Goldmedaille";
            }

            if (medal === "silver") {
                statusSymbol = "🥈";
                statusText = "Silbermedaille";
            }

            if (medal === "bronze") {
                statusSymbol = "🥉";
                statusText = "Bronzemedaille";
            }

            button.innerHTML = `
                <span class="question-index">
                    ${index + 1}
                </span>

                <span>
                    <strong>${question.shortTitle}</strong>
                    <small>${statusText}</small>
                </span>

                <span class="question-status">
                    ${statusSymbol}
                </span>
            `;

            if (medal !== null) {
                button.disabled = true;
            } else {
                button.addEventListener(
                    "click",
                    function () {
                        openQuestion(index);
                    }
                );
            }

            questionList.appendChild(button);
        }
    );

    updateProgress();
}


/*
-----------------------------------------
FORTSCHRITT
-----------------------------------------
*/

function updateProgress() {

    const solvedQuestions =
        medals.filter(
            function (medal) {
                return medal !== null;
            }
        ).length;

    const progressPercent =
        (solvedQuestions / questions.length) * 100;

    progressBar.style.width =
        progressPercent + "%";

    progressNumber.textContent =
        solvedQuestions +
        " / " +
        questions.length;

    progressTrack.setAttribute(
        "aria-valuenow",
        solvedQuestions
    );

    if (solvedQuestions === questions.length) {
        evaluationArea.classList.remove("hidden");
    } else {
        evaluationArea.classList.add("hidden");
    }
}


/*
-----------------------------------------
FRAGE ÖFFNEN
-----------------------------------------
*/

function openQuestion(index) {

    currentQuestionIndex = index;

    stopCountdown();

    timerArea.classList.add("hidden");
    correctArea.classList.add("hidden");

    showScreen(questionSection);

    const question =
        questions[index];

    questionNumber.textContent =
        "Aufgabe " +
        (index + 1) +
        " von " +
        questions.length;

    updateAttemptDisplay();

    questionTitle.textContent =
        question.title;

    situationText.textContent =
        question.situation;

    questionText.textContent =
        question.question;

    showAnswers();
}


/*
-----------------------------------------
VERSUCHSANZEIGE
-----------------------------------------
*/

function updateAttemptDisplay() {

    const nextAttempt =
        attempts[currentQuestionIndex] + 1;

    attemptDisplay.textContent =
        nextAttempt + ". Versuch";
}


/*
-----------------------------------------
ANTWORTEN ANZEIGEN
-----------------------------------------
*/

function showAnswers() {

    timerArea.classList.add("hidden");
    correctArea.classList.add("hidden");

    answersContainer.classList.remove("hidden");
    answersContainer.innerHTML = "";

    updateAttemptDisplay();

    const question =
        questions[currentQuestionIndex];

    question.answers.forEach(
        function (answer, answerIndex) {

            const button =
                document.createElement("button");

            button.type = "button";
            button.className = "answer-button";

            const answerLetter =
                String.fromCharCode(
                    65 + answerIndex
                );

            button.innerHTML = `
                <span class="answer-letter">
                    ${answerLetter}
                </span>

                <span>
                    ${answer}
                </span>
            `;

            button.addEventListener(
                "click",
                function () {
                    checkAnswer(answerIndex);
                }
            );

            answersContainer.appendChild(button);
        }
    );
}


/*
-----------------------------------------
ANTWORT PRÜFEN
-----------------------------------------
*/

function checkAnswer(selectedAnswerIndex) {

    attempts[currentQuestionIndex] += 1;

    const currentQuestion =
        questions[currentQuestionIndex];

    if (
        selectedAnswerIndex ===
        currentQuestion.correct
    ) {
        handleCorrectAnswer();
    } else {
        handleWrongAnswer();
    }
}


/*
-----------------------------------------
RICHTIGE ANTWORT
-----------------------------------------
*/

function handleCorrectAnswer() {

    stopCountdown();

    const numberOfAttempts =
        attempts[currentQuestionIndex];

    let medalType;
    let medalSymbol;
    let medalName;

    if (numberOfAttempts === 1) {
        medalType = "gold";
        medalSymbol = "🥇";
        medalName = "Goldmedaille";
    } else if (numberOfAttempts === 2) {
        medalType = "silver";
        medalSymbol = "🥈";
        medalName = "Silbermedaille";
    } else {
        medalType = "bronze";
        medalSymbol = "🥉";
        medalName = "Bronzemedaille";
    }

    medals[currentQuestionIndex] =
        medalType;

    answersContainer.classList.add("hidden");

    timerArea.classList.add("hidden");

    earnedMedal.textContent =
        medalSymbol;

    explanationText.textContent =
        questions[currentQuestionIndex]
            .explanation;

    medalText.textContent =
        "Du erhältst eine " +
        medalName +
        ".";

    correctArea.classList.remove("hidden");
}


/*
-----------------------------------------
FALSCHE ANTWORT:
15-SEKUNDEN-COUNTDOWN
-----------------------------------------
*/

function handleWrongAnswer() {

    answersContainer
        .querySelectorAll("button")
        .forEach(
            function (button) {
                button.disabled = true;
            }
        );

    timerArea.classList.remove("hidden");

    startCountdown(15);
}


/*
-----------------------------------------
GRAFISCHER COUNTDOWN
-----------------------------------------
*/

function startCountdown(totalSeconds) {

    stopCountdown();

    let secondsRemaining =
        totalSeconds;

    updateTimerDisplay(
        secondsRemaining,
        totalSeconds
    );

    countdownInterval =
        window.setInterval(
            function () {

                secondsRemaining -= 1;

                updateTimerDisplay(
                    secondsRemaining,
                    totalSeconds
                );

                if (secondsRemaining <= 0) {

                    stopCountdown();

                    showAnswers();
                }

            },
            1000
        );
}


/*
-----------------------------------------
TIMER AKTUALISIEREN
-----------------------------------------
*/

function updateTimerDisplay(
    secondsRemaining,
    totalSeconds
) {

    timerNumber.textContent =
        secondsRemaining;

    const percentage =
        Math.max(
            0,
            (
                secondsRemaining /
                totalSeconds
            ) * 100
        );

    timerCircle.style.setProperty(
        "--timer-progress",
        percentage + "%"
    );
}


/*
-----------------------------------------
COUNTDOWN STOPPEN
-----------------------------------------
*/

function stopCountdown() {

    if (countdownInterval !== null) {

        window.clearInterval(
            countdownInterval
        );

        countdownInterval = null;
    }
}


/*
-----------------------------------------
AUSWERTUNG
-----------------------------------------
*/

function showResult() {

    stopCountdown();

    const gold =
        medals.filter(
            function (medal) {
                return medal === "gold";
            }
        ).length;

    const silver =
        medals.filter(
            function (medal) {
                return medal === "silver";
            }
        ).length;

    const bronze =
        medals.filter(
            function (medal) {
                return medal === "bronze";
            }
        ).length;

    goldCount.textContent = gold;
    silverCount.textContent = silver;
    bronzeCount.textContent = bronze;

    let title;
    let message;

    if (gold >= 9) {

        title = "L-GAV-Profi";

        message =
            "Ausgezeichnet! Du kannst die wichtigsten Bestimmungen des L-GAV sehr sicher auf berufliche Situationen anwenden.";

    } else if (gold >= 6) {

        title = "Gastro-Fachperson";

        message =
            "Sehr gute Arbeit! Du kannst viele typische Situationen aus dem Gastgewerbe korrekt beurteilen.";

    } else {

        title = "L-GAV-Entdeckerin oder L-GAV-Entdecker";

        message =
            "Mission erfüllt! Wiederhole bei Bedarf einzelne Inhalte und nutze den L-GAV weiterhin als Nachschlagewerk.";
    }

    resultTitle.textContent =
        title;

    resultMessage.textContent =
        message;

    showScreen(resultSection);
}


/*
-----------------------------------------
SPIEL NEU STARTEN
-----------------------------------------
*/

function restartGame() {

    const confirmation =
        window.confirm(
            "Möchtest du alle Medaillen löschen und das Lernspiel neu starten?"
        );

    if (!confirmation) {
        return;
    }

    stopCountdown();

    currentQuestionIndex = null;

    attempts =
        new Array(questions.length)
            .fill(0);

    medals =
        new Array(questions.length)
            .fill(null);

    showScreen(startSection);
}


/*
-----------------------------------------
BUTTON-EVENTS
-----------------------------------------
*/

overviewButton.addEventListener(
    "click",
    function () {

        if (
            timerArea.classList
                .contains("hidden")
        ) {
            showOverview();
        }
    }
);


continueButton.addEventListener(
    "click",
    showOverview
);


evaluationButton.addEventListener(
    "click",
    showResult
);


restartButton.addEventListener(
    "click",
    restartGame
);
