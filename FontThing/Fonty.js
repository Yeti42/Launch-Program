function applyDynamicFont() {
    const now = new Date();
    const day = now.getDate();
    const month = now.getMonth();

    // Example condition: Use custom font for the first 181 days (approx. Jan - June)
    // Otherwise, leave it as the default font
    if (day === 1 && month === 3) {
        document.body.classList.add('you_fool');
        console.log("Font applied");
    } else if (day === 13 && month === 11) {
        document.body.classList.add('you_fool')
        console.log("Font applied");
    } else {
        document.body.classList.remove('you_fool');
        console.log("Fish")
    }
}

document.addEventListener("DOMContentLoaded", () => {
    applyDynamicFont();
});