"use strict";

const questions = [
  {
    "title": "Geltungsbereich des L-GAV",
    "shortTitle": "Geltungsbereich",
    "situation": "Lusia und Nils beginnen ihre Arbeit in der Küche des Hotels Alpenblick. Nils fragt, ob der L-GAV auch für Mitarbeitende in einer Hotelküche gilt.",
    "question": "Welche Auskunft ist richtig?",
    "answers": [
      "Der L-GAV gilt nur für grosse Hotels mit mehr als 50 Mitarbeitenden.",
      "Der L-GAV gilt grundsätzlich für gastgewerbliche Betriebe und deren Mitarbeitende, sofern keine Ausnahme besteht.",
      "Der L-GAV gilt ausschliesslich für Lernende im Gastgewerbe.",
      "Der L-GAV gilt nur für Mitarbeitende, die im Service tätig sind."
    ],
    "correct": 1,
    "explanation": "Der L-GAV gilt grundsätzlich für gastgewerbliche Betriebe und deren Mitarbeitende. Dazu gehören in der Regel auch Mitarbeitende einer Hotelküche."
  },
  {
    "title": "Mindestlohn",
    "shortTitle": "Mindestlohn",
    "situation": "Lusia hat ihre Ausbildung als Köchin EFZ abgeschlossen. Eine Kollegin behauptet, der Betrieb dürfe den Lohn unabhängig von ihrer Ausbildung frei festlegen.",
    "question": "Wie soll Lusia diese Aussage beurteilen?",
    "answers": [
      "Die Aussage stimmt, weil es im Gastgewerbe keine verbindlichen Mindestlöhne gibt.",
      "Die Aussage stimmt nur bei Mitarbeitenden, die jünger als 25 Jahre sind.",
      "Die Mindestlohnkategorie richtet sich unter anderem nach Ausbildung und beruflicher Qualifikation.",
      "Der Mindestlohn hängt ausschliesslich vom Umsatz des Betriebs ab."
    ],
    "correct": 2,
    "explanation": "Die Mindestlohnkategorie richtet sich insbesondere nach Ausbildung und beruflicher Qualifikation."
  },
  {
    "title": "13. Monatslohn",
    "shortTitle": "13. Monatslohn",
    "situation": "Im Dezember fragt sich Nils, ob er zusätzlich zu den zwölf Monatslöhnen einen 13. Monatslohn erhält. Er arbeitet noch nicht während eines ganzen Jahres im Betrieb.",
    "question": "Welche Aussage trifft grundsätzlich zu?",
    "answers": [
      "Nur Mitarbeitende mit einer Kaderfunktion erhalten einen 13. Monatslohn.",
      "Der 13. Monatslohn ist vollständig freiwillig.",
      "Es besteht grundsätzlich Anspruch auf einen anteilsmässigen 13. Monatslohn.",
      "Der Anspruch entsteht erst nach fünf Dienstjahren."
    ],
    "correct": 2,
    "explanation": "Mitarbeitende haben grundsätzlich Anspruch auf einen 13. Monatslohn. Bei einem unvollständigen Arbeitsjahr wird dieser anteilsmässig berechnet."
  },
  {
    "title": "Ferienanspruch",
    "shortTitle": "Ferien",
    "situation": "Lusia plant ihre Sommerferien. Eine Kollegin erklärt ihr, im Gastgewerbe seien grundsätzlich nur vier Ferienwochen vorgesehen.",
    "question": "Welche Auskunft ist korrekt?",
    "answers": [
      "Vier Wochen",
      "Fünf Wochen",
      "Sechs Wochen",
      "Der Betrieb entscheidet vollständig selbst."
    ],
    "correct": 1,
    "explanation": "Der L-GAV sieht grundsätzlich fünf Wochen Ferien pro Jahr vor."
  },
  {
    "title": "Wöchentliche Arbeitszeit",
    "shortTitle": "Arbeitszeit",
    "situation": "Wegen mehrerer Bankette arbeitet Nils während einiger Wochen besonders lange. Er möchte wissen, von welcher durchschnittlichen Wochenarbeitszeit der L-GAV grundsätzlich ausgeht.",
    "question": "Welche Aussage ist richtig?",
    "answers": [
      "35 Stunden",
      "40 Stunden",
      "42 Stunden",
      "Es gibt keine Regelung zur wöchentlichen Arbeitszeit."
    ],
    "correct": 2,
    "explanation": "Die durchschnittliche wöchentliche Arbeitszeit beträgt grundsätzlich 42 Stunden. Für bestimmte Betriebsarten können besondere Regeln gelten."
  },
  {
    "title": "Überstunden",
    "shortTitle": "Überstunden",
    "situation": "Nach einer grossen Hochzeitsfeier arbeitet Lusia vier Stunden länger als geplant. Der Küchenchef erklärt ihr, diese Stunden würden automatisch verfallen.",
    "question": "Wie ist die Situation grundsätzlich zu beurteilen?",
    "answers": [
      "Der Küchenchef hat recht, einzelne Überstunden verfallen immer.",
      "Überstunden müssen grundsätzlich kompensiert oder gemäss den geltenden Regeln entschädigt werden.",
      "Überstunden werden im Gastgewerbe nie bezahlt oder kompensiert.",
      "Ein Anspruch entsteht erst ab zehn Überstunden."
    ],
    "correct": 1,
    "explanation": "Überstunden müssen grundsätzlich durch Freizeit ausgeglichen oder nach den geltenden Bestimmungen entschädigt werden."
  },
  {
    "title": "Krankheit und Lohn",
    "shortTitle": "Krankheit",
    "situation": "Lusia erkrankt an einer Grippe und kann während mehrerer Tage nicht arbeiten. Sie hat ihre Arbeitsunfähigkeit ordnungsgemäss gemeldet.",
    "question": "Welche Aussage trifft grundsätzlich zu?",
    "answers": [
      "Ab dem ersten Krankheitstag entfällt ihr Lohn vollständig.",
      "Nur Lernende erhalten bei Krankheit weiterhin Leistungen.",
      "Der Betrieb entscheidet ohne Vorgaben, ob er etwas bezahlt.",
      "Es besteht grundsätzlich Anspruch auf Lohnfortzahlung beziehungsweise Leistungen der Krankentaggeldversicherung."
    ],
    "correct": 3,
    "explanation": "Bei unverschuldeter Arbeitsunfähigkeit besteht grundsätzlich Anspruch auf Lohnfortzahlung beziehungsweise Leistungen der Krankentaggeldversicherung."
  },
  {
    "title": "Bezahlte Feiertage",
    "shortTitle": "Feiertage",
    "situation": "Vor Weihnachten vergleichen Lusia und Nils ihre Einsatzpläne. Nils ist unsicher, wie viele bezahlte Feiertage der L-GAV grundsätzlich vorsieht.",
    "question": "Welche Auskunft ist richtig?",
    "answers": [
      "Sechs bezahlte Feiertage pro Jahr.",
      "Zwölf bezahlte Feiertage pro Jahr.",
      "Feiertage werden im Gastgewerbe nie bezahlt.",
      "Bezahlte Feiertage gelten nur für Vollzeitmitarbeitende."
    ],
    "correct": 0,
    "explanation": "Der L-GAV sieht grundsätzlich sechs bezahlte Feiertage pro Jahr vor."
  },
  {
    "title": "Inhalt des Arbeitsvertrags",
    "shortTitle": "Arbeitsvertrag",
    "situation": "Eine neue Kollegin möchte ihren Vertrag unterschreiben, ohne ihn genau zu prüfen. Lusia empfiehlt ihr, zuerst die wesentlichen Anstellungsbedingungen zu kontrollieren.",
    "question": "Welche Aussage ist richtig?",
    "answers": [
      "Im Arbeitsvertrag muss ausschliesslich der Monatslohn stehen.",
      "Im Arbeitsvertrag müssen nur Ferien und Feiertage geregelt sein.",
      "Wesentliche Anstellungsbedingungen müssen im Arbeitsvertrag klar festgehalten werden.",
      "Ein Arbeitsvertrag benötigt keine Angaben zu Funktion, Lohn oder Beginn."
    ],
    "correct": 2,
    "explanation": "Im Arbeitsvertrag müssen wesentliche Anstellungsbedingungen klar geregelt sein, zum Beispiel Funktion, Lohn und Beginn des Arbeitsverhältnisses."
  },
  {
    "title": "Kontrolle des L-GAV",
    "shortTitle": "Kontrolle",
    "situation": "Der Küchenchef erzählt, dass der Betrieb auf die Einhaltung des L-GAV kontrolliert werden kann. Nils möchte wissen, welche Stelle dafür zuständig ist.",
    "question": "Welche Antwort ist richtig?",
    "answers": [
      "Das Steueramt",
      "Die Polizei",
      "Die Gemeindeverwaltung",
      "Die Paritätische Landeskommission"
    ],
    "correct": 3,
    "explanation": "Die Paritätische Landeskommission kontrolliert die Einhaltung des L-GAV."
  }
];

let currentQuestion = null;
let attempts = new Array(questions.length).fill(0);
let medals = new Array(questions.length).fill(null);
let timerId = null;

const byId = id => document.getElementById(id);

const screens = {
  start: byId("startScreen"),
  overview: byId("overviewScreen"),
  question: byId("questionScreen"),
  result: byId("resultScreen")
};

function showScreen(name) {
  Object.values(screens).forEach(screen => screen.classList.add("hidden"));
  screens[name].classList.remove("hidden");
  window.scrollTo({top:0, behavior:"smooth"});
}

function saveGame() {
  localStorage.setItem("g10-lgav-game", JSON.stringify({attempts, medals}));
}

function loadGame() {
  try {
    const saved = JSON.parse(localStorage.getItem("g10-lgav-game"));
    if (saved && Array.isArray(saved.attempts) && Array.isArray(saved.medals)) {
      attempts = saved.attempts;
      medals = saved.medals;
    }
  } catch (error) {
    console.warn("Spielstand konnte nicht geladen werden.");
  }
}

function showOverview() {
  stopTimer();
  showScreen("overview");

  const list = byId("questionList");
  list.innerHTML = "";

  questions.forEach((question, index) => {
    const button = document.createElement("button");
    button.className = "question-button";
    button.type = "button";

    const medal = medals[index];
    let symbol = "→";
    let status = "Noch nicht gelöst";

    if (medal === "gold") { symbol = "🥇"; status = "Goldmedaille"; }
    if (medal === "silver") { symbol = "🥈"; status = "Silbermedaille"; }
    if (medal === "bronze") { symbol = "🥉"; status = "Bronzemedaille"; }

    button.innerHTML = `
      <span class="question-index">${index + 1}</span>
      <span>
        <strong>${question.shortTitle}</strong>
        <small>${status}</small>
      </span>
      <span class="question-status">${symbol}</span>
    `;

    if (medal !== null) {
      button.disabled = true;
    } else {
      button.addEventListener("click", () => openQuestion(index));
    }

    list.appendChild(button);
  });

  updateProgress();
}

function updateProgress() {
  const solved = medals.filter(medal => medal !== null).length;
  byId("progressText").textContent = `${solved} / ${questions.length}`;
  byId("progressBar").style.width = `${(solved / questions.length) * 100}%`;
  byId("finishArea").classList.toggle("hidden", solved !== questions.length);
}

function openQuestion(index) {
  currentQuestion = index;
  stopTimer();

  byId("timerBox").classList.add("hidden");
  byId("correctBox").classList.add("hidden");
  byId("answers").classList.remove("hidden");

  const question = questions[index];

  byId("questionNumber").textContent = `Aufgabe ${index + 1} von ${questions.length}`;
  byId("attemptText").textContent = `${attempts[index] + 1}. Versuch`;
  byId("questionTitle").textContent = question.title;
  byId("situationText").textContent = question.situation;
  byId("questionText").textContent = question.question;

  showAnswers();
  showScreen("question");
}

function showAnswers() {
  byId("timerBox").classList.add("hidden");
  byId("correctBox").classList.add("hidden");
  byId("answers").classList.remove("hidden");
  byId("attemptText").textContent = `${attempts[currentQuestion] + 1}. Versuch`;

  const container = byId("answers");
  container.innerHTML = "";

  questions[currentQuestion].answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.innerHTML = `
      <span class="answer-letter">${String.fromCharCode(65 + index)}</span>
      <span>${answer}</span>
    `;
    button.addEventListener("click", () => checkAnswer(index));
    container.appendChild(button);
  });
}

function checkAnswer(answerIndex) {
  attempts[currentQuestion] += 1;
  saveGame();

  if (answerIndex === questions[currentQuestion].correct) {
    handleCorrect();
  } else {
    handleWrong();
  }
}

function handleCorrect() {
  stopTimer();

  const attempt = attempts[currentQuestion];
  let medal = "bronze";
  let symbol = "🥉";
  let name = "Bronzemedaille";

  if (attempt === 1) {
    medal = "gold";
    symbol = "🥇";
    name = "Goldmedaille";
  } else if (attempt === 2) {
    medal = "silver";
    symbol = "🥈";
    name = "Silbermedaille";
  }

  medals[currentQuestion] = medal;
  saveGame();

  byId("answers").classList.add("hidden");
  byId("timerBox").classList.add("hidden");
  byId("medalSymbol").textContent = symbol;
  byId("explanationText").textContent = questions[currentQuestion].explanation;
  byId("medalText").textContent = `Du erhältst eine ${name}.`;
  byId("correctBox").classList.remove("hidden");
}

function handleWrong() {
  byId("answers").querySelectorAll("button").forEach(button => {
    button.disabled = true;
  });

  byId("timerBox").classList.remove("hidden");
  startTimer(15);
}

function startTimer(totalSeconds) {
  stopTimer();

  let remaining = totalSeconds;
  updateTimer(remaining, totalSeconds);

  timerId = window.setInterval(() => {
    remaining -= 1;
    updateTimer(remaining, totalSeconds);

    if (remaining <= 0) {
      stopTimer();
      showAnswers();
    }
  }, 1000);
}

function updateTimer(remaining, total) {
  byId("timerNumber").textContent = remaining;
  const percent = Math.max(0, (remaining / total) * 100);
  byId("timerCircle").style.setProperty("--progress", `${percent}%`);
}

function stopTimer() {
  if (timerId !== null) {
    window.clearInterval(timerId);
    timerId = null;
  }
}

function showResult() {
  const gold = medals.filter(medal => medal === "gold").length;
  const silver = medals.filter(medal => medal === "silver").length;
  const bronze = medals.filter(medal => medal === "bronze").length;

  byId("goldCount").textContent = gold;
  byId("silverCount").textContent = silver;
  byId("bronzeCount").textContent = bronze;

  if (gold >= 9) {
    byId("resultTitle").textContent = "L-GAV-Profi";
    byId("resultMessage").textContent =
      "Ausgezeichnet! Du kannst die wichtigsten Bestimmungen sehr sicher anwenden.";
  } else if (gold >= 6) {
    byId("resultTitle").textContent = "Gastro-Fachperson";
    byId("resultMessage").textContent =
      "Sehr gute Arbeit! Du beurteilst viele typische Situationen korrekt.";
  } else {
    byId("resultTitle").textContent = "L-GAV-Entdecker/in";
    byId("resultMessage").textContent =
      "Mission erfüllt! Wiederhole bei Bedarf einzelne Inhalte.";
  }

  showScreen("result");
}

function restartGame() {
  const confirmed = window.confirm(
    "Möchtest du alle Medaillen löschen und das Lernspiel neu starten?"
  );

  if (!confirmed) return;

  attempts = new Array(questions.length).fill(0);
  medals = new Array(questions.length).fill(null);
  localStorage.removeItem("g10-lgav-game");
  showScreen("start");
}

byId("startButton").addEventListener("click", showOverview);
byId("backButton").addEventListener("click", () => {
  if (byId("timerBox").classList.contains("hidden")) showOverview();
});
byId("continueButton").addEventListener("click", showOverview);
byId("showResultButton").addEventListener("click", showResult);
byId("restartButton").addEventListener("click", restartGame);

loadGame();
