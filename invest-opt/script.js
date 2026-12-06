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
    age: {
        "age-below-20": "Unter 20",
        "age-20-40": "20 bis 39",
        "age-40-60": "40 bis 59",
        "age-over-60": "60 oder älter"
    },
    "leftover-money": {
        "budget-below-500": "Unter 500 €",
        "budget-500-1500": "500 € bis 1.499 €",
        "budget-1500-3000": "1.500 € bis 2.999 €",
        "budget-over-3000": "3.000 € oder mehr"
    },
    "invest-time": {
        "time-1y": "Bald (in 1–2 Jahren)",
        "time-3y": "In 3–5 Jahren",
        "time-5y": "Erst in einigen Jahren",
        "time-10y": "Ich weiß es noch nicht"
    },
    "risk-comfort": {
        "risk-low": "Ich würde mir Sorgen machen",
        "risk-cautious": "Ich würde abwarten",
        "risk-balanced": "Ich würde ruhig bleiben",
        "risk-high": "Ich würde mehr investieren"
    },
    "savings-buffer": {
        "buffer-none": "Nein",
        "buffer-some": "Ein bisschen",
        "buffer-months": "Ja, für einige Monate",
        "buffer-unsure": "Ich weiß nicht"
    },
    experience: {
        "experience-new": "Nein, noch nie",
        "experience-learning": "Nein, aber ich möchte mehr erfahren",
        "experience-some": "Ja, ein bisschen",
        "experience-confident": "Ja, schon öfter"
    },
    goal: {
        "goal-security": "Mein Geld soll sicher sein",
        "goal-growth": "Mein Geld soll wachsen",
        "goal-income": "Ich möchte regelmäßig Geld bekommen",
        "goal-learning": "Ich möchte erst mehr lernen"
    }
};

const questionLabels = {
    age: "Alter",
    "leftover-money": "Monatlicher Sparbetrag",
    "invest-time": "Wann du das Geld brauchst",
    "risk-comfort": "Umgang mit Wertverlust",
    "savings-buffer": "Geld für Notfälle",
    experience: "Erfahrung mit Geldanlagen",
    goal: "Dein Sparziel"
};

const data = loadFromLocalStorage();
const displayName = document.getElementById("display-name");
displayName.textContent = data.name?.trim() || "Investor";

const answersList = document.getElementById("answers-list");
Object.entries(questionLabels).forEach(([key, label]) => {
    const row = document.createElement("div");
    row.className = "answer-row";
    const term = document.createElement("dt");
    term.textContent = label;
    const answer = document.createElement("dd");
    answer.textContent = answerLabels[key]?.[data[key]] || "Keine Antwort";
    row.append(term, answer);
    answersList.append(row);
});

const investmentInfo = {
    tagesgeld: {
        title: "Tagesgeld",
        file: "Tagesgeld.html",
        factual: "Tagesgeld ist ein verzinstes Bankguthaben ohne feste Laufzeit. Das Geld ist üblicherweise täglich verfügbar, sodass Ein- und Auszahlungen flexibel möglich sind. Der Zinssatz ist variabel und kann sich während der Anlage ändern. Wie bei anderen Bankeinlagen gelten die jeweiligen Bedingungen der Bank und der Einlagensicherung.",
        simple: "Tagesgeld ist Geld, das du auf einem Sparkonto bei einer Bank parkst. Meist kannst du es jederzeit abheben oder einzahlen. Die Bank kann den Zinssatz ändern, deshalb bleibt er nicht immer gleich."
    },
    festgeld: {
        title: "Festgeld",
        file: "Festgeld.html",
        factual: "Festgeld ist eine Bankeinlage mit einer vorher vereinbarten Laufzeit und einem festgelegten Zinssatz. Häufig steht der Zinsertrag dadurch für diese Zeit fest. Im Gegenzug ist das Guthaben normalerweise bis zum Ende der Laufzeit gebunden; ob eine vorzeitige Verfügung möglich ist, richtet sich nach dem Vertrag. Auch hier sind die Bedingungen des Anbieters und der Einlagensicherung zu beachten.",
        simple: "Bei Festgeld vereinbarst du mit einer Bank, dass dein Geld für eine feste Zeit dort bleibt. Der Zinssatz steht meistens vorher fest. Du kommst während dieser Zeit oft nicht an das Geld, also solltest du nur Geld wählen, das du nicht bald brauchst."
    },
    anleihen: {
        title: "Anleihen",
        file: "Anleihen.html",
        factual: "Eine Anleihe ist ein Wertpapier, mit dem sich zum Beispiel ein Staat oder ein Unternehmen Geld leiht. Die Bedingungen legen unter anderem Laufzeit, Zinszahlungen und Rückzahlung fest. Wird die Anleihe vor dem Laufzeitende verkauft, kann ihr Börsenpreis über oder unter dem Kaufpreis liegen. Außerdem hängt die Rückzahlung davon ab, ob der Herausgeber seine Verpflichtungen erfüllen kann.",
        simple: "Mit einer Anleihe leihst du einem Staat oder einer Firma Geld. Dafür bekommst du nach den vereinbarten Regeln oft Zinsen und am Ende soll das Geld zurückgezahlt werden. Wenn du die Anleihe vorher verkaufst, kann sie weniger wert sein. Es besteht auch das Risiko, dass der Herausgeber nicht zurückzahlen kann."
    },
    etfs: {
        title: "ETFs",
        file: "ETFs.html",
        factual: "Ein ETF ist ein Investmentfonds, dessen Anteile an der Börse gehandelt werden. Viele ETFs bilden einen Index nach und investieren dadurch gleichzeitig in mehrere Wertpapiere; wie breit gestreut wird, hängt vom jeweiligen Index ab. Der Börsenkurs schwankt und kann auch deutlich fallen. Zusätzlich fallen je nach Produkt laufende Kosten und möglicherweise weitere Gebühren an.",
        simple: "Ein ETF ist wie ein Korb, in dem viele verschiedene Anlagen liegen. Viele ETFs versuchen, einen Börsenindex nachzumachen. Wenn die Anlagen im Korb an Wert verlieren, sinkt auch der ETF. Für den ETF können außerdem Gebühren anfallen."
    },
    aktien: {
        title: "Aktien",
        file: "Aktien.html",
        factual: "Eine Aktie verbrieft einen Anteil an einer Aktiengesellschaft. Je nach Aktienart können damit Rechte wie die Teilnahme an der Hauptversammlung oder ein Stimmrecht verbunden sein. Anleger können durch steigende Kurse oder mögliche Dividenden Erträge erzielen; Dividenden sind jedoch nicht garantiert. Der Aktienkurs kann fallen, und bei einer Insolvenz kann ein großer Teil oder das gesamte eingesetzte Kapital verloren gehen.",
        simple: "Wenn du eine Aktie kaufst, gehört dir ein sehr kleiner Teil einer Firma. Du kannst Geld verdienen, wenn die Aktie im Preis steigt oder die Firma eine Dividende zahlt. Beides ist nicht sicher: Der Preis kann fallen und du kannst Geld verlieren."
    },
    kryptowerte: {
        title: "Kryptowerte",
        file: "Kryptowerte.html",
        factual: "Kryptowerte sind digitale Vermögenswerte, die häufig mithilfe einer Distributed-Ledger-Technologie wie einer Blockchain übertragen oder gespeichert werden. Sie sind keine einheitliche Anlageklasse und unterscheiden sich stark in ihrer Funktion und Ausgestaltung. Die Preise können sehr stark schwanken; zudem können technische, betrügerische, rechtliche und Verwahrungsrisiken bestehen. Kryptowerten ist in der Regel keine gesetzliche Einlagensicherung zugeordnet.",
        simple: "Kryptowerte sind digitale Werte, zum Beispiel Bitcoin. Man kauft und verkauft sie über digitale Dienste. Ihr Preis kann sehr schnell steigen oder fallen, und es gibt besondere Risiken: Man kann den Zugang verlieren oder auf Betrug hereinfallen. Dein Geld ist dabei normalerweise nicht wie ein Bankguthaben durch eine Einlagensicherung geschützt."
    }
};

function getOptions() {
    const shortTime = data["invest-time"] === "time-1y" || data["invest-time"] === "time-3y";
    const lowRisk = data["risk-comfort"] === "risk-low" || data["risk-comfort"] === "risk-cautious";
    const prioritySecurity = data.goal === "goal-security";
    const priorityIncome = data.goal === "goal-income";
    const options = [];

    if (shortTime || lowRisk || prioritySecurity) {
        options.push("tagesgeld");
        if (!shortTime) options.push("festgeld");
    } else if (priorityIncome) {
        options.push("anleihen", "festgeld");
    } else if (data.goal === "goal-learning" || data.experience === "experience-new" || data.experience === "experience-learning") {
        options.push("tagesgeld", "etfs");
    } else {
        options.push("etfs");
        if (data["risk-comfort"] === "risk-high") options.push("aktien");
    }

    return options;
}

const resultsCard = document.getElementById("results-card");
getOptions().forEach((key) => {
    const option = investmentInfo[key];
    const card = document.createElement("article");
    card.className = "option-card";
    const title = document.createElement("h3");
    title.textContent = option.title;
    const description = document.createElement("p");
    description.className = "option-description";
    description.textContent = option.factual;
    const languageControls = document.createElement("div");
    languageControls.className = "language-controls";
    [
        ["factual", "Fachlich"],
        ["simple", "Einfach"]
    ].forEach(([language, label]) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = label;
        button.className = "language-button";
        button.setAttribute("aria-pressed", String(language === "factual"));
        button.addEventListener("click", () => {
            description.textContent = option[language];
            languageControls.querySelectorAll("button").forEach((control) => {
                control.setAttribute("aria-pressed", String(control === button));
            });
        });
        languageControls.append(button);
    });
    const infoLink = document.createElement("a");
    infoLink.href = `../info/${option.file}`;
    infoLink.className = "info-link";
    infoLink.textContent = `Mehr über ${option.title} erfahren →`;
    card.append(title, languageControls, description, infoLink);
    resultsCard.append(card);
});
