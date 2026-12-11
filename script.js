(function () {
if (!document.querySelector(".question-group")) return;

const STORAGE_KEY = "stonksData";

const defaultData = {
    name: "",
    age: "",
    "leftover-money": "",
    "invest-time": "",
    "saving-style": "",
    "savings-buffer": "",
    experience: "",
    goal: ""
};

function loadFromLocalStorage() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? { ...defaultData, ...JSON.parse(saved) } : { ...defaultData };
    } catch (error) {
        console.error("Failed to parse stonksData from localStorage:", error);
        return { ...defaultData };
    }
}

const userData = loadFromLocalStorage();
const questions = [...document.querySelectorAll(".question-group")];
const categories = questions.map((question) => [...question.classList].find((className) => className !== "question-group"));
const nameInput = document.getElementById("name");
const backButton = document.getElementById("back-btn");
const nextButton = document.getElementById("next-btn");
const errorMessage = document.getElementById("form-error");
const stepLabel = document.getElementById("step-label");
const progressPercent = document.getElementById("progress-percent");
const progressFill = document.getElementById("progress-fill");
const progressTrack = document.querySelector(".progress-track");
const editQuestion = new URLSearchParams(window.location.search).get("edit");
let currentStep = editQuestion ? Math.max(0, categories.indexOf(editQuestion)) : 0;

function saveToLocalStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
}

function hasAnswer(index) {
    const category = categories[index];
    return category === "name" ? userData.name.trim().length > 0 : Boolean(userData[category]);
}

function updateQuestion() {
    questions.forEach((question, index) => {
        question.classList.toggle("is-current", index === currentStep);
        question.setAttribute("aria-hidden", String(index !== currentStep));
    });

    const percent = Math.round((currentStep / questions.length) * 100);
    stepLabel.textContent = `FRAGE ${currentStep + 1} VON ${questions.length}`;
    progressPercent.textContent = `${percent} %`;
    progressFill.style.width = `${percent}%`;
    progressTrack.setAttribute("aria-valuenow", String(percent));
    backButton.disabled = currentStep === 0;
    nextButton.innerHTML = currentStep === questions.length - 1
        ? 'Profil ansehen <span aria-hidden="true">→</span>'
        : 'Weiter <span aria-hidden="true">→</span>';
    nextButton.disabled = !hasAnswer(currentStep);
    errorMessage.textContent = "";

    const currentInput = questions[currentStep].querySelector("input");
    if (currentInput) window.setTimeout(() => currentInput.focus(), 30);
}

function goToStep(index) {
    if (index < 0 || index >= questions.length) return;
    currentStep = index;
    updateQuestion();
}

if (nameInput) {
    nameInput.value = userData.name || "";
    nameInput.addEventListener("input", (event) => {
        userData.name = event.target.value;
        saveToLocalStorage();
        nextButton.disabled = !hasAnswer(currentStep);
        errorMessage.textContent = "";
    });
    nameInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            nextButton.click();
        }
    });
}

categories.forEach((category, index) => {
    if (category === "name") return;
    const container = questions[index];
    const buttons = [...container.querySelectorAll(".button-group button")];

    buttons.forEach((button) => {
        if (userData[category] === button.id) button.classList.add("active");
        button.setAttribute("aria-pressed", String(userData[category] === button.id));
        button.addEventListener("click", () => {
            buttons.forEach((choice) => {
                const isSelected = choice === button;
                choice.classList.toggle("active", isSelected);
                choice.setAttribute("aria-pressed", String(isSelected));
            });
            userData[category] = button.id;
            saveToLocalStorage();
            nextButton.disabled = false;
            errorMessage.textContent = "";
        });
    });

    container.addEventListener("keydown", (event) => {
        if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
        const selectedIndex = buttons.indexOf(document.activeElement);
        if (selectedIndex < 0) return;
        event.preventDefault();
        const direction = event.key === "ArrowDown" ? 1 : -1;
        buttons[(selectedIndex + direction + buttons.length) % buttons.length].focus();
    });
});

backButton.addEventListener("click", () => goToStep(currentStep - 1));
nextButton.addEventListener("click", () => {
    if (!hasAnswer(currentStep)) {
        errorMessage.textContent = currentStep === 0 ? "Gib bitte deinen Vornamen ein, um fortzufahren." : "Wähle bitte eine Antwort aus.";
        return;
    }

    if (currentStep < questions.length - 1) {
        goToStep(currentStep + 1);
        return;
    }

    window.location.href = "invest-opt/invest-opt.html";
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.target.matches("input")) {
        event.preventDefault();
        if (!nextButton.disabled) nextButton.click();
    }
});

document.getElementById("reset-btn").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    location.reload();
});

const splashScreen = document.getElementById("splash-screen");
const continueButton = document.getElementById("continue-btn");

if (splashScreen && continueButton) {
    const hasEntered = sessionStorage.getItem("enteredSite") === "true" || Boolean(editQuestion);

    if (hasEntered) {
        splashScreen.classList.add("hidden");
        document.body.style.overflow = "auto";
    } else {
        document.body.style.overflow = "hidden";
    }

    continueButton.addEventListener("click", () => {
        splashScreen.classList.add("hidden");
        document.body.style.overflow = "auto";
        sessionStorage.setItem("enteredSite", "true");
    });
}

updateQuestion();
})();
