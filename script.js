const formEl = document.querySelector(".form-content");
const inputEls = document.querySelectorAll("input");
const labelEls = document.querySelectorAll("label");
const errorMessEls = document.querySelectorAll(".error-message");

// Final data spans
const yearsSpan = document.querySelector(".years-count");
const monthsSpan = document.querySelector(".mounths-count");
const daysSpan = document.querySelector(".days-count");

formEl.addEventListener("submit", (e) => {
  let isEmpty = false;
  e.preventDefault();

  // Clearing error style
  removeErrorStyle();

  // Getting data from form
  const formData = new FormData(formEl);
  const dataObj = Object.fromEntries(formData);

  // Creating current date
  const currentDate = new Date();

  // Creating date based on the input data
  const formDate = `${dataObj.year}-${dataObj.month}-${dataObj.day}`;
  const createdFormDate = new Date(formDate);

  // Checking for empty
  for (let key in dataObj) {
    if (dataObj[key].length === 0) {
      addError();
      showErrorInfo(key, "This field is required");
      isEmpty = true;
    }
  }

  // Checking for special cases
  if (!isEmpty) {
    if (dataObj.year >= currentDate.getFullYear()) {
      addError();
      showErrorInfo("year", "Must be in the past");
    } else if (Number(dataObj.month) > 12 || Number(dataObj.month) <= 0) {
      addError();
      showErrorInfo("month", "Must be a valid month");
    } else if (Number(dataObj.day) !== createdFormDate.getDate()) {
      addError();
      showErrorInfo("day", "Must be a valid day");
    } else {
      // Clearing error style
      removeErrorStyle();

      // Calculate years,months, days
      const { years, months, days } = calculateAge(
        currentDate,
        createdFormDate,
      );

      // Inserting data to the span
      yearsSpan.textContent = years;
      monthsSpan.textContent = months;
      daysSpan.textContent = days;
    }
  }
});

function calculateAge(today, birthDate) {
  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  // Adjust if birth month/day hasn't occurred yet this year
  if (months < 0 || (months === 0 && days < 0)) {
    years--;
    months = (months + 12) % 12;
    if (days < 0) {
      // Calculate days remaining from last month
      const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days = lastMonth.getDate() - birthDate.getDate() + today.getDate();
    }
  }

  return { years, months, days };
}

function addError() {
  inputEls.forEach((input) => {
    !input.classList.contains("error") ? input.classList.add("error") : null;
  });

  labelEls.forEach((label) => {
    !label.classList.contains("error") ? label.classList.add("error") : null;
  });
}

function showErrorInfo(element, errorText) {
  const errorP = document.querySelector(`.${element}-p`);
  errorP.textContent = errorText;

  !errorP.classList.contains("error") ? errorP.classList.add("error") : null;
}

function removeErrorStyle() {
  inputEls.forEach((input) => input.classList.remove("error"));
  labelEls.forEach((label) => label.classList.remove("error"));
  errorMessEls.forEach((message) => message.classList.remove("error"));
}
