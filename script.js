// Feste Beispiel-Wechselkurse relativ zu EUR (für Lernzwecke)
const rates = {
    EUR: 1,        // Basis
    USD: 1.1,      // 1 EUR = 1.10 USD (Beispiel)
    TRY: 35,       // 1 EUR = 35 TRY (Beispiel)
    GBP: 0.85      // 1 EUR = 0.85 GBP (Beispiel)
};

function convertCurrency() {
    const amountInput = document.getElementById("amount");
    const fromSelect = document.getElementById("from");
    const toSelect = document.getElementById("to");
    const resultDiv = document.getElementById("result");

    const amount = parseFloat(amountInput.value);
    const from = fromSelect.value;
    const to = toSelect.value;

    if (isNaN(amount) || amount <= 0) {
        resultDiv.textContent = "Bitte einen gültigen Betrag eingeben.";
        return;
    }

    // Betrag zuerst in EUR umrechnen
    const amountInEur = amount / rates[from];

    // Dann von EUR in Zielwährung
    const converted = amountInEur * rates[to];

    resultDiv.textContent = `${amount.toFixed(2)} ${from} ≈ ${converted.toFixed(2)} ${to}`;
}

document.getElementById("convertBtn").addEventListener("click", convertCurrency);

// Optional: Direkt beim Laden einmal rechnen
convertCurrency();
