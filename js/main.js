

const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    const selectedCategory = button.dataset.filter;

    menuCards.forEach(card => {

      const cardCategory = card.dataset.category;

      if (
        selectedCategory === "all" ||
        cardCategory === selectedCategory
      ) {
        card.hidden = false;
      } else {
        card.hidden = true;
      }

    });

    filterButtons.forEach(btn => {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed", "false");
    });

    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

  });

});



const bookingForm = document.querySelector("#booking-form");

const nameInput = document.querySelector("#customer-name");
const phoneInput = document.querySelector("#phone");
const dateInput = document.querySelector("#booking-date");
const guestsInput = document.querySelector("#guests");
const noteInput = document.querySelector("#booking-note");

const successMessage = document.querySelector("#booking-success");



const today = new Date();

const localToday =
  today.getFullYear() + "-" +
  String(today.getMonth() + 1).padStart(2, "0") + "-" +
  String(today.getDate()).padStart(2, "0");

dateInput.min = localToday;



function showError(input, message) {

  const errorElement = document.querySelector(
    "#" + input.id.replace("customer-name", "name") +
    (input.id === "phone" ? "-error" :
    input.id === "booking-date" ? "-error" :
    input.id === "guests" ? "-error" : "-error")
  );

  errorElement.textContent = message;
  input.setAttribute("aria-invalid", "true");

}



function clearError(input) {

  const errorId = {
    "customer-name": "name-error",
    "phone": "phone-error",
    "booking-date": "date-error",
    "guests": "guests-error"
  };

  document.querySelector("#" + errorId[input.id]).textContent = "";

  input.removeAttribute("aria-invalid");

}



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

  if (!phonePattern.test(phone) || digitCount < 7 || digitCount > 15) {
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



nameInput.addEventListener("input", validateName);
phoneInput.addEventListener("input", validatePhone);
dateInput.addEventListener("change", validateDate);
guestsInput.addEventListener("input", validateGuests);



bookingForm.addEventListener("submit", function(event) {

  event.preventDefault();

  successMessage.hidden = true;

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

    if (firstInvalidField) {
      firstInvalidField.focus();
    }

    return;

  }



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
