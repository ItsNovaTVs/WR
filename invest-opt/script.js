const STORAGE_KEY = "stonksData";

function loadFromLocalStorage() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : {};
    } catch (error) {
        console.error("Failed to parse stonksData:", error);
        return {};
    }
}

const answerLabels = {
    age: { "age-below-20": "Unter 20", "age-20-40": "20 bis 39", "age-40-60": "40 bis 59", "age-over-60": "60 oder älter" },
    "leftover-money": { "budget-below-500": "Unter 500 €", "budget-500-1500": "500 € bis 1.499 €", "budget-1500-3000": "1.500 € bis 2.999 €", "budget-over-3000": "3.000 € oder mehr" },
    "invest-time": { "time-1y": "Bald (in 1–2 Jahren)", "time-3y": "In 3–5 Jahren", "time-5y": "Erst in einigen Jahren", "time-10y": "Ich weiß es noch nicht" },
    "saving-style": { "saving-monthly": "Jeden Monat einen festen Betrag", "saving-once": "Einmalig einen Betrag", "saving-both": "Beides", "saving-unsure": "Ich bin mir noch nicht sicher" },
    "savings-buffer": { "buffer-none": "Nein", "buffer-some": "Ein bisschen", "buffer-months": "Ja, für einige Monate", "buffer-unsure": "Ich weiß nicht" },
    experience: { "experience-new": "Nein, noch nie", "experience-learning": "Nein, aber ich möchte mehr erfahren", "experience-some": "Ja, ein bisschen", "experience-confident": "Ja, schon öfter" },
    goal: { "goal-security": "Mein Geld soll sicher sein", "goal-growth": "Mein Geld soll wachsen", "goal-income": "Ich möchte regelmäßig Geld bekommen", "goal-learning": "Ich möchte erst mehr lernen" }
};

const questionLabels = { name: "Name", age: "Alter", "leftover-money": "Monatlicher Sparbetrag", "invest-time": "Wann du das Geld brauchst", "saving-style": "Sparweise", "savings-buffer": "Geld für Notfälle", experience: "Erfahrung mit Geldanlagen", goal: "Dein Sparziel" };
const data = loadFromLocalStorage();
document.getElementById("display-name").textContent = data.name?.trim() || "Investor";

const answersList = document.getElementById("answers-list");
Object.entries(questionLabels).forEach(([key, label]) => {
    const row = document.createElement("div");
    row.className = "answer-row";
    const term = document.createElement("dt");
    term.textContent = label;
    const answer = document.createElement("dd");
    answer.className = "answer-content";
    const answerText = document.createElement("span");
    answerText.textContent = key === "name" ? data.name?.trim() || "Keine Antwort" : answerLabels[key]?.[data[key]] || "Keine Antwort";
    const editLink = document.createElement("a");
    editLink.className = "edit-answer-link";
    editLink.href = `../index.html?edit=${encodeURIComponent(key)}`;
    editLink.textContent = "Bearbeiten";
    editLink.setAttribute("aria-label", `Antwort zu ${label} bearbeiten`);
    answer.append(answerText, editLink);
    row.append(term, answer);
    answersList.append(row);
});

// Die Werte beschreiben typische Eigenschaften der Anlageform, keine Garantie.
const investments = {
    tagesgeld: { title: "Tagesgeld", file: "Tagesgeld.html", info: "Das Guthaben ist meist täglich verfügbar. Der Zinssatz kann sich ändern.", example: "Notgroschen oder Geld, das du in nächster Zeit brauchst.", stats: { "Rendite": [2, "eher niedrig"], "Sicherheit": [4, "hoch"], "Liquidität": [5, "sehr hoch"], "Nachhaltigkeit": [2, "produktabhängig"] } },
    festgeld: { title: "Festgeld", file: "Festgeld.html", info: "Zins und Laufzeit werden vorab vereinbart. Während der Laufzeit ist das Geld oft gebunden.", example: "Ein Betrag, den du für eine feste Zeit sicher entbehren kannst.", stats: { "Rendite": [2, "eher niedrig"], "Sicherheit": [4, "hoch"], "Liquidität": [1, "niedrig"], "Nachhaltigkeit": [2, "produktabhängig"] } },
    anleihen: { title: "Anleihen", file: "Anleihen.html", info: "Staaten oder Unternehmen leihen sich Geld. Zins, Kurs und Rückzahlung hängen unter anderem vom Herausgeber ab.", example: "Anleihen unterschiedlicher Laufzeiten und Herausgeber – deren Bonität vorher prüfen.", stats: { "Rendite": [3, "mittel"], "Sicherheit": [3, "mittel"], "Liquidität": [3, "mittel"], "Nachhaltigkeit": [3, "produktabhängig"] } },
    etfs: { title: "ETFs", file: "ETFs.html", info: "Viele ETFs bündeln Wertpapiere und bilden einen Index ab. Der Wert kann schwanken und Verluste sind möglich.", example: "Ein breit gestreuter Aktienindex-ETF als langfristiger Sparplan; auf Kosten und Streuung achten.", stats: { "Rendite": [4, "langfristig höhere Chance"], "Sicherheit": [2, "Kursschwankungen"], "Liquidität": [4, "hoch"], "Nachhaltigkeit": [3, "Index entscheidend"] } },
    aktien: { title: "Aktien", file: "Aktien.html", info: "Aktien sind Unternehmensanteile. Kurse und mögliche Dividenden sind nicht sicher; starke Verluste sind möglich.", example: "Einzelne Unternehmen nur als gezielte Beimischung und nach eigener Recherche.", stats: { "Rendite": [5, "hohe Chance und Risiko"], "Sicherheit": [1, "niedrig"], "Liquidität": [4, "hoch"], "Nachhaltigkeit": [3, "Unternehmen entscheidend"] } },
    kryptowerte: { title: "Kryptowerte", file: "Kryptowerte.html", info: "Kryptowerte können extrem im Preis schwanken und haben besondere technische und Verwahrungsrisiken.", example: "Nur als Lernbeispiel: erst Funktionsweise, Verwahrung und mögliche Totalverluste verstehen.", stats: { "Rendite": [5, "sehr hohe Schwankung"], "Sicherheit": [1, "sehr niedrig"], "Liquidität": [3, "abhängig vom Markt"], "Nachhaltigkeit": [1, "Technik entscheidend"] } }
};

function score(key) {
    let points = 0;
    const short = ["time-1y", "time-3y"].includes(data["invest-time"]);
    const long = data["invest-time"] === "time-5y";
    const cautious = data.goal === "goal-security" || data["savings-buffer"] === "buffer-none";
    const growth = data.goal === "goal-growth";
    const wantsIncome = data.goal === "goal-income";
    const newInvestor = ["experience-new", "experience-learning"].includes(data.experience);
    if (key === "tagesgeld") {
        points += short ? 5 : 1;
        points += cautious ? 4 : 0;
    }
    if (key === "festgeld") {
        points += short ? 0 : 2;
        points += cautious ? 3 : 0;
        points += wantsIncome ? 2 : 0;
    }
    if (key === "anleihen") {
        points += wantsIncome ? 5 : 0;
        points += cautious ? 1 : 0;
    }
    if (key === "etfs") {
        points += long ? 4 : 0;
        points += growth ? 4 : 0;
        points += newInvestor ? 1 : 0;
    }
    if (key === "aktien") {
        points += growth ? 3 : 0;
        points += data.experience === "experience-confident" ? 3 : 0;
        points += data["invest-time"] === "time-1y" ? -3 : 0;
    }
    if (key === "kryptowerte") points += data.experience === "experience-confident" && growth ? 2 : 0;
    return points;
}

function fitNote(key) {
    if (key === "tagesgeld" && ["time-1y", "time-3y"].includes(data["invest-time"])) return "Passt zu deinem eher kurzen Zeithorizont und bleibt flexibel verfügbar.";
    if (key === "tagesgeld" && data.goal === "goal-security") return "Du hast Sicherheit als wichtigstes Ziel genannt; Tagesgeld ist meist schnell verfügbar.";
    if (key === "festgeld" && data.goal === "goal-income") return "Du möchtest planbare Erträge. Prüfe, ob die Laufzeit zu deinem Zeitplan passt.";
    if (key === "anleihen" && data.goal === "goal-income") return "Regelmäßige Zinszahlungen könnten zu deinem Wunsch nach Erträgen passen.";
    if (key === "etfs" && data.goal === "goal-growth") return "Du möchtest Vermögen aufbauen. Ein langer Anlagezeitraum kann Kursschwankungen besser auffangen.";
    if (key === "aktien" && data.experience === "experience-confident") return "Du hast bereits Erfahrung angegeben; einzelne Aktien bleiben trotzdem riskant.";
    if (key === "kryptowerte") return "Das ist eine sehr spekulative Anlageform mit hohem Verlustrisiko.";
    return "Vergleiche Laufzeit, Schwankungen und mögliche Verluste mit deinen Zielen.";
}

const resultsCard = document.getElementById("results-card");
Object.keys(investments).sort((a, b) => score(b) - score(a)).forEach((key, index) => {
    const option = investments[key];
    const card = document.createElement("article");
    card.className = "option-card";
    const title = document.createElement("h3");
    title.textContent = `${option.title}${index === 0 ? " · passt am ehesten" : ""}`;
    const description = document.createElement("p");
    description.className = "option-description";
    description.textContent = option.info;
    const fit = document.createElement("p");
    fit.className = "fit-note";
    fit.textContent = fitNote(key);
    const example = document.createElement("p");
    example.className = "example-note";
    example.innerHTML = "<strong>Beispiel:</strong> ";
    example.append(document.createTextNode(option.example));
    const statsHeading = document.createElement("h4");
    statsHeading.className = "stats-heading";
    statsHeading.textContent = "Stats der Anlageform · Skala 1–5";
    const stats = document.createElement("dl");
    stats.className = "stats-list";
    Object.entries(option.stats).forEach(([label, [rating, text]]) => {
        const item = document.createElement("div");
        item.className = "stat-row";
        const name = document.createElement("dt");
        name.textContent = label;
        const value = document.createElement("dd");
        value.className = "stat-value";
        value.setAttribute("aria-label", `${label}: ${text}, ${rating} von 5`);
        const meter = document.createElement("span");
        meter.className = "stat-meter";
        meter.setAttribute("aria-hidden", "true");
        for (let i = 1; i <= 5; i += 1) {
            const segment = document.createElement("i");
            if (i <= rating) segment.className = "filled";
            meter.append(segment);
        }
        const caption = document.createElement("span");
        caption.textContent = text;
        value.append(meter, caption);
        item.append(name, value);
        stats.append(item);
    });
    const infoLink = document.createElement("a");
    infoLink.href = `../info/${option.file}`;
    infoLink.className = "info-link";
    infoLink.textContent = `Zum Infoscreen: ${option.title} →`;
    card.append(title, description, fit, example, statsHeading, stats, infoLink);
    resultsCard.append(card);
});

document.getElementById("print-btn").addEventListener("click", () => window.print());
