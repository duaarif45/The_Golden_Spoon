
// ==========================================
// DAY 6: MENU FILTER
// ==========================================

const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

// Show only menu cards matching the selected category.
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;

    menuCards.forEach(card => {
      const matchesCategory =
        selectedCategory === "all" ||
        card.dataset.category === selectedCategory;

      card.hidden = !matchesCategory;
    });

    // Update the active button and accessibility state.
    filterButtons.forEach(btn => {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed", "false");
    });

    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
  });
});


// ==========================================
// DAY 7: BOOKING FORM VALIDATION
// ==========================================

const bookingForm = document.querySelector("#booking-form");

const nameInput = document.querySelector("#customer-name");
const phoneInput = document.querySelector("#phone");
const dateInput = document.querySelector("#booking-date");
const guestsInput = document.querySelector("#guests");
const noteInput = document.querySelector("#booking-note");

const successMessage = document.querySelector("#booking-success");

// Reuse error elements instead of selecting them repeatedly.
const errorElements = {
  "customer-name": document.querySelector("#name-error"),
  phone: document.querySelector("#phone-error"),
  "booking-date": document.querySelector("#date-error"),
  guests: document.querySelector("#guests-error")
};


// Set today's date as the minimum booking date.
const today = new Date();

const localToday =
  today.getFullYear() + "-" +
  String(today.getMonth() + 1).padStart(2, "0") + "-" +
  String(today.getDate()).padStart(2, "0");

dateInput.min = localToday;


// ==========================================
// ERROR HANDLING
// ==========================================

function showError(input, message) {
  errorElements[input.id].textContent = message;
  input.setAttribute("aria-invalid", "true");
}

function clearError(input) {
  errorElements[input.id].textContent = "";
  input.removeAttribute("aria-invalid");
}


// ==========================================
// INDIVIDUAL FIELD VALIDATION
// ==========================================

function validateName() {
  const name = nameInput.value.trim();

  if (name === "") {
    showError(nameInput, "Please enter your name.");
    return false;
  }

  if (name.length < 2 || !/[a-zA-Z]/.test(name)) {
    showError(nameInput, "Please enter a valid name.");
    return false;
  }

  clearError(nameInput);
  return true;
}


function validatePhone() {
  const phone = phoneInput.value.trim();
  const phonePattern = /^\+?[0-9\s()-]{7,20}$/;
  const digitCount = phone.replace(/\D/g, "").length;

  if (phone === "") {
    showError(phoneInput, "Please enter your phone number.");
    return false;
  }

  if (
    !phonePattern.test(phone) ||
    digitCount < 7 ||
    digitCount > 15
  ) {
    showError(phoneInput, "Please enter a valid phone number.");
    return false;
  }

  clearError(phoneInput);
  return true;
}


function validateDate() {
  const selectedDate = dateInput.value;

  if (selectedDate === "") {
    showError(dateInput, "Please select a booking date.");
    return false;
  }

  if (selectedDate < localToday) {
    showError(dateInput, "Please choose today or a future date.");
    return false;
  }

  clearError(dateInput);
  return true;
}


function validateGuests() {
  const guests = guestsInput.value.trim();
  const guestNumber = Number(guests);

  if (guests === "") {
    showError(guestsInput, "Please enter the number of guests.");
    return false;
  }

  if (
    !Number.isInteger(guestNumber) ||
    guestNumber < 1 ||
    guestNumber > 12
  ) {
    showError(guestsInput, "Please choose between 1 and 12 guests.");
    return false;
  }

  clearError(guestsInput);
  return true;
}


// ==========================================
// REAL-TIME VALIDATION
// ==========================================

nameInput.addEventListener("input", validateName);
phoneInput.addEventListener("input", validatePhone);
dateInput.addEventListener("change", validateDate);
guestsInput.addEventListener("input", validateGuests);


// ==========================================
// BOOKING FORM SUBMISSION
// ==========================================

bookingForm.addEventListener("submit", function(event) {
  event.preventDefault();

  successMessage.hidden = true;

  // Validate all required fields before showing confirmation.
  const isNameValid = validateName();
  const isPhoneValid = validatePhone();
  const isDateValid = validateDate();
  const areGuestsValid = validateGuests();

  if (
    !isNameValid ||
    !isPhoneValid ||
    !isDateValid ||
    !areGuestsValid
  ) {
    const firstInvalidField = bookingForm.querySelector(
      '[aria-invalid="true"]'
    );

    firstInvalidField?.focus();
    return;
  }

  // Collect validated booking information.
  const customerName = nameInput.value.trim();
  const customerPhone = phoneInput.value.trim();
  const bookingDate = dateInput.value;
  const numberOfGuests = guestsInput.value;
  const specialNote = noteInput.value.trim();

  const formattedDate = new Date(
    bookingDate + "T00:00:00"
  ).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  // Build the confirmation using textContent for safe text output.
  successMessage.replaceChildren();

  const heading = document.createElement("h3");
  heading.textContent = "Your booking details are ready!";

  const message = document.createElement("p");
  message.textContent =
    "Thank you, " + customerName +
    "! Your practice booking summary is below.";

  const phone = document.createElement("p");
  phone.textContent = "Phone: " + customerPhone;

  const date = document.createElement("p");
  date.textContent = "Date: " + formattedDate;

  const guests = document.createElement("p");
  guests.textContent = "Guests: " + numberOfGuests;

  successMessage.append(
    heading,
    message,
    phone,
    date,
    guests
  );

  if (specialNote !== "") {
    const note = document.createElement("p");
    note.textContent = "Special note: " + specialNote;
    successMessage.append(note);
  }

  const disclaimer = document.createElement("p");
  disclaimer.textContent =
    "This is a practice demonstration. No booking has been sent.";

  successMessage.append(disclaimer);

  successMessage.hidden = false;
  successMessage.focus();
});
