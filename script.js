
// Get HTML elements
const passwordInput = document.getElementById("password");
const lengthInput = document.getElementById("length");
const lengthValue = document.getElementById("length-value");

const uppercaseCheckbox = document.getElementById("uppercase");
const lowercaseCheckbox = document.getElementById("lowercase");
const numbersCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");

const generateBtn = document.getElementById("generate-btn");
const copyBtn = document.getElementById("copy-btn");

const strengthText = document.getElementById("strength-text");
const strengthFill = document.getElementById("strength-fill");

// Character sets
const characterSets = {
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?"
};

// Update password length display
lengthInput.addEventListener("input", () => {
    lengthValue.textContent = lengthInput.value;
});

// Secure random integer
function secureRandom(max) {
    const values = new Uint32Array(1);
    const range = Math.floor(4294967296 / max) * max;

    let value;

    do {
        crypto.getRandomValues(values);
        value = values[0];
    } while (value >= range);

    return value % max;
}

// Shuffle password characters
function shufflePassword(password) {
    const characters = [...password];

    for (let i = characters.length - 1; i > 0; i--) {
        const j = secureRandom(i + 1);
        [characters[i], characters[j]] =
            [characters[j], characters[i]];
    }

    return characters.join("");
}

// Generate password
function generatePassword() {
    const length = Number(lengthInput.value);

    const selectedSets = [];

    if (uppercaseCheckbox.checked) {
        selectedSets.push(characterSets.uppercase);
    }

    if (lowercaseCheckbox.checked) {
        selectedSets.push(characterSets.lowercase);
    }

    if (numbersCheckbox.checked) {
        selectedSets.push(characterSets.numbers);
    }

    if (symbolsCheckbox.checked) {
        selectedSets.push(characterSets.symbols);
    }

    if (selectedSets.length === 0) {
        alert("Please select at least one character type.");
        return;
    }

    let allCharacters = selectedSets.join("");
    let password = "";

    // Include at least one character from each selected set
    selectedSets.forEach(set => {
        password += set[secureRandom(set.length)];
    });

    // Fill remaining positions
    while (password.length < length) {
        password += allCharacters[secureRandom(allCharacters.length)];
    }

    // Shuffle the characters
    password = shufflePassword(password);

    passwordInput.value = password;

    calculateStrength(password, selectedSets.length);
}

// Calculate password strength
function calculateStrength(password, selectedTypes) {
    let score = 0;

    if (password.length >= 12) score++;
    if (password.length >= 16) score++;
    if (selectedTypes >= 3) score++;
    if (selectedTypes === 4) score++;

    if (score <= 1) {
        strengthText.textContent = "Weak";
        strengthFill.style.width = "25%";
        strengthFill.style.background = "#ef4444";
    } else if (score <= 3) {
        strengthText.textContent = "Medium";
        strengthFill.style.width = "60%";
        strengthFill.style.background = "#f59e0b";
    } else {
        strengthText.textContent = "Strong";
        strengthFill.style.width = "100%";
        strengthFill.style.background = "#22c55e";
    }
}

// Copy password
copyBtn.addEventListener("click", async () => {
    const password = passwordInput.value;

    if (!password) {
        alert("Generate a password first!");
        return;
    }

    try {
        await navigator.clipboard.writeText(password);
        copyBtn.textContent = "Copied!";

        setTimeout(() => {
            copyBtn.textContent = "Copy";
        }, 1500);

    } catch (error) {
        alert("Copy failed. Please copy the password manually.");
    }
});

// Generate button event
generateBtn.addEventListener("click", generatePassword);
