const STORAGE_KEY = "stonksData";

function loadFromLocalStorage() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : null;
    } catch (error) {
        console.error("Failed to parse stonksData:", error);
        return null;
    }
}

