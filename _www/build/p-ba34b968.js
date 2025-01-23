const lightMode = 'calcite-mode-light';
const darkMode = 'calcite-mode-dark';
function getMode(el) {
    const closestEl = el === null || el === void 0 ? void 0 : el.closest(`.${darkMode}, .${lightMode}`);
    if (closestEl == null) {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        return prefersDark ? 'dark' : 'light';
    }
    return (closestEl === null || closestEl === void 0 ? void 0 : closestEl.classList.contains(darkMode)) ? 'dark' : 'light';
}

export { getMode as g };

//# sourceMappingURL=p-ba34b968.js.map