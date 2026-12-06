document.querySelectorAll(".language-switch").forEach((languageSwitch) => {
    const section = languageSwitch.closest("section");
    const buttons = [...languageSwitch.querySelectorAll("[data-language]")];
    const explanations = [...section.querySelectorAll(".info-explanation")];

    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            const language = button.dataset.language;
            buttons.forEach((choice) => {
                choice.setAttribute("aria-pressed", String(choice === button));
            });
            explanations.forEach((explanation) => {
                explanation.hidden = explanation.dataset.language !== language;
            });
        });
    });
});
