function maskify(cc) {
    if (cc.length <= 4) {
        return cc; // Return the original string if it's 4 characters or less
    }

    const maskedPart = '#'.repeat(cc.length - 4); // Mask all but the last four characters
    const visiblePart = cc.slice(-4); // Get the last four characters
    return maskedPart + visiblePart; // Concatenate the masked part and the visible part
}

document.addEventListener("DOMContentLoaded", () => {
    const inputField = document.getElementById("inputField");
    const maskifyBtn = document.getElementById("maskifyBtn");
    const resetBtn = document.getElementById("resetBtn");
    const outputResult = document.getElementById("outputResult");

    // Maskify Button Click Event
    maskifyBtn.addEventListener("click", () => {
        const inputValue = inputField.value.trim();
        if (inputValue) {
            const maskedValue = maskify(inputValue);
            outputResult.innerHTML = `<i class="fas fa-shield-alt"></i> ${maskedValue}`;
        } else {
            outputResult.innerHTML = `<i class="fas fa-shield-alt"></i> No result yet.`;
        }
    });

    // Reset Button Click Event
    resetBtn.addEventListener("click", () => {
        inputField.value = ""; // Clear the input field
        outputResult.innerHTML = `<i class="fas fa-shield-alt"></i> No result yet.`; // Reset the output
    });
});