const STORAGE_KEY = "stonksData";

const defaultData = {
    name: "",
    age: "",
    "leftover-money": "",
    "invest-time": ""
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

function saveToLocalStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
}

// Handle name input
const nameInput = document.getElementById("name");
if (nameInput) {
    nameInput.value = userData.name;

    nameInput.addEventListener("input", (event) => {
        userData.name = event.target.value;
        saveToLocalStorage();
    });
}

// Handle button groups with locking
const questionCategories = ["age", "leftover-money", "invest-time"];

questionCategories.forEach((category) => {
    const container = document.querySelector(`.${category}`);
    if (!container) return;

    const buttons = container.querySelectorAll("button");

    const lockButtons = () => {
        buttons.forEach((btn) => {
            btn.disabled = true;
        });
    };

    if (userData[category]) {
        buttons.forEach((button) => {
            if (userData[category] === button.id) {
                button.classList.add("active");
            }
        });
        lockButtons();
    }

    container.addEventListener("click", (event) => {
        const clickedButton = event.target.closest("button");
        if (!clickedButton || clickedButton.disabled) return;

        buttons.forEach((btn) => btn.classList.remove("active"));
        clickedButton.classList.add("active");

        userData[category] = clickedButton.id;
        saveToLocalStorage();
        lockButtons();
    });
});

// Handle Reset Button
const resetButton = document.getElementById("reset-btn");
if (resetButton) {
    resetButton.addEventListener("click", () => {
        localStorage.removeItem(STORAGE_KEY);
        location.reload();
    });
}


// Splash Screen
const splashScreen = document.getElementById("splash-screen");
const continueButton = document.getElementById("continue-btn");

if (splashScreen && continueButton) {
    const hasEntered = sessionStorage.getItem("enteredSite") === "true";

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
