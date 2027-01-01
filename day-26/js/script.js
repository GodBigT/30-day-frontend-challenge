const customerInfoForm = document.querySelector(".customer-info");
const billAmountInput = document.getElementById("bill-amount");
const subtotalOutput = document.getElementById("subtotal-amount");
const taxOutput = document.getElementById("tax-amount");
const totalOutput = document.getElementById("total-amount");
const tipPercentageInput = document.getElementById("tip-percentage");
const tipAmountOutput = document.getElementById("tip-amount");
const totalWithTipOutput = document.getElementById("total-with-tip");
const guestsInput = document.getElementById("guests");
const splitGuestCountOutput = document.getElementById("split-guest-count");
const totalPerGuestOutput = document.getElementById("total-per-guest");
const generatedTicket = document.getElementById("generated-ticket");
const ticketNumberOutput = document.getElementById("ticket-number");
const ticketDetailsOutput = document.getElementById("ticket-output");
const currencyFormatter = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
});

// Update the split bill section based on the total with tip and number of guests
function updateSplitBill(totalWithTip) {
    splitGuestCountOutput.textContent = guestsInput.value || "Not entered";

    if (typeof totalWithTip !== "number") {
        totalPerGuestOutput.textContent = totalWithTip;
        return;
    }

    if (!guestsInput.value) {
        totalPerGuestOutput.textContent = "Enter number of guests";
        return;
    }

    if (!guestsInput.validity.valid) {
        totalPerGuestOutput.textContent = "Enter a valid number of guests";
        return;
    }

    totalPerGuestOutput.textContent = currencyFormatter.format(totalWithTip / Number(guestsInput.value));
}

// Update the bill summary section based on the bill amount and tip percentage
function updateBillSummary() {
    if (billAmountInput.value !== "" && !billAmountInput.validity.valid) {
        subtotalOutput.textContent = "Enter a valid amount";
        taxOutput.textContent = "Enter a valid amount";
        totalOutput.textContent = "Enter a valid amount";
        tipAmountOutput.textContent = "Enter a valid amount";
        totalWithTipOutput.textContent = "Enter a valid amount";
        updateSplitBill("Enter a valid bill amount");
        return;
    }

// Calculate subtotal, tax, and total
    const subtotal = Number(billAmountInput.value) || 0;
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    subtotalOutput.textContent = currencyFormatter.format(subtotal);
    taxOutput.textContent = currencyFormatter.format(tax);
    totalOutput.textContent = currencyFormatter.format(total);

    if (tipPercentageInput.value !== "" && !tipPercentageInput.validity.valid) {
        tipAmountOutput.textContent = "Enter a valid tip percentage";
        totalWithTipOutput.textContent = "Enter a valid tip percentage";
        updateSplitBill("Enter a valid tip percentage");
        return;
    }

// Calculate tip and total with tip
    const tip = subtotal * (Number(tipPercentageInput.value) || 0) / 100;
    const totalWithTip = total + tip;
    tipAmountOutput.textContent = currencyFormatter.format(tip);
    totalWithTipOutput.textContent = currencyFormatter.format(totalWithTip);
    updateSplitBill(totalWithTip);
}

// Update the customer information section based on the form inputs
function updateCustomerInfo() {
    customerInfoForm.querySelectorAll("input").forEach((input) => {
        const output = document.getElementById(`${input.id}-output`);
        if (output) {
            output.textContent = input.value || "Not entered";
        }
    });
}

// Reset the printed information to default values
function resetPrintedInfo() {
    customerInfoForm.querySelectorAll("input").forEach((input) => {
        const output = document.getElementById(`${input.id}-output`);
        if (output) {
            output.textContent = "Not entered";
        }
    });

    ticketDetailsOutput.textContent = "Not entered";
    ticketNumberOutput.textContent = "";
    generatedTicket.hidden = true;
    subtotalOutput.textContent = currencyFormatter.format(0);
    taxOutput.textContent = currencyFormatter.format(0);
    totalOutput.textContent = currencyFormatter.format(0);
    tipAmountOutput.textContent = currencyFormatter.format(0);
    totalWithTipOutput.textContent = currencyFormatter.format(0);
    splitGuestCountOutput.textContent = "Not entered";
    totalPerGuestOutput.textContent = "Enter number of guests";
}

// Event listeners for form submission and reset
customerInfoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    updateCustomerInfo();
    const ticketNumber = Math.floor(100000 + Math.random() * 900000).toString();
    ticketNumberOutput.textContent = ticketNumber;
    ticketDetailsOutput.textContent = ticketNumber;
    generatedTicket.hidden = false;
    updateBillSummary();
});

customerInfoForm.addEventListener("reset", () => {
    resetPrintedInfo();
});

updateBillSummary();