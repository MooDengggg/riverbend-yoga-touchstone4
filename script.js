// Riverbend Yoga classes list
const studioClasses = [
  {
    id: "gentle-yoga",
    title: "Gentle Yoga (60 Min)",
    category: "Gentle & Mobility",
    instructor: "MooDeng",
    summary: "Centered on joint mobility and gentle stretching with chairs and straps available."
  },
  {
    id: "mindful-vinyasa",
    title: "Mindful Vinyasa (60 Min)",
    category: "Strength & Flow",
    instructor: "Tony Pyppo",
    summary: "Connects steady breathing and strength poses to release mental stress."
  },
  {
    id: "restorative-yoga",
    title: "Restorative Yoga (60 Min)",
    category: "Stress & Restorative",
    instructor: "Tony Pyppo",
    summary: "Uses props to support your body during floor poses for calm grounding."
  }
];

// Show classes on services.html based on selected category
function showClasses(category) {
  const container = document.getElementById("interactiveClassGrid");
  if (!container) return;

  container.innerHTML = "";

  for (let i = 0; i < studioClasses.length; i++) {
    const item = studioClasses[i];
    if (category === "All" || item.category === category) {
      const card = document.createElement("article");
      card.innerHTML =
        "<h3>" + item.title + "</h3>" +
        "<p><strong>Focus:</strong> " + item.category + " | <strong>Instructor:</strong> " + item.instructor + "</p>" +
        "<p>" + item.summary + "</p>" +
        "<button type='button' class='plan-btn' data-title='" + item.title + "'>Save Favorite Class</button>";
      container.appendChild(card);
    }
  }

  // Attach click events to Save Favorite buttons
  const buttons = document.querySelectorAll(".plan-btn");
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
      const className = this.getAttribute("data-title");
      localStorage.setItem("riverbendFavorite", className);
      displaySavedFavorite();
    });
  }
}

// Load saved favorite class from localStorage
function displaySavedFavorite() {
  const statusEl = document.getElementById("planStatusMessage");
  const savedClass = localStorage.getItem("riverbendFavorite");

  if (statusEl) {
    if (savedClass) {
      statusEl.textContent = "Saved Favorite Class: " + savedClass;
    } else {
      statusEl.textContent = "No favorite class saved yet.";
    }
  }
}

// Validate the Request a Spot form on events.html
function validateForm(event) {
  event.preventDefault();

  const nameInput = document.getElementById("student-name");
  const emailInput = document.getElementById("student-email");
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const successBanner = document.getElementById("formSuccessBanner");

  nameError.textContent = "";
  emailError.textContent = "";
  successBanner.textContent = "";

  let isValid = true;

  // Check 1: Name is required
  if (nameInput.value.trim() === "") {
    nameError.textContent = "Please enter your name.";
    isValid = false;
  }

  // Check 2: Email format check
  const emailVal = emailInput.value.trim();
  if (emailVal === "" || emailVal.indexOf("@") === -1 || emailVal.indexOf(".") === -1) {
    emailError.textContent = "Please enter a valid email address.";
    isValid = false;
  }

  if (!isValid) return;

  successBanner.textContent = "Thank you, " + nameInput.value.trim() + "! We received your request.";
  event.target.reset();
}

// Run when page loads
document.addEventListener("DOMContentLoaded", function () {
  const filterSelect = document.getElementById("categoryFilter");
  if (filterSelect) {
    const savedFilter = localStorage.getItem("riverbendFilter") || "All";
    filterSelect.value = savedFilter;
    showClasses(savedFilter);

    filterSelect.addEventListener("change", function () {
      localStorage.setItem("riverbendFilter", filterSelect.value);
      showClasses(filterSelect.value);
    });
  }

  displaySavedFavorite();

  const clearBtn = document.getElementById("clearPlanBtn");
  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      localStorage.removeItem("riverbendFavorite");
      displaySavedFavorite();
    });
  }

  const requestForm = document.getElementById("spotRequestForm");
  if (requestForm) {
    requestForm.addEventListener("submit", validateForm);
  }
});
