/* =========================================================
   HRFLOW SETTINGS
   ========================================================= */

/* =========================================================
   DEFAULT SETTINGS
   ========================================================= */

const DEFAULT_SETTINGS = {
  companyName: "ModernTech Solutions",
  companyEmail: "hr@moderntechsolutions.com",

  adminName: "HR Administrator",
  adminEmail: "HRFlow Administrator",

  notifications: true,
  darkMode: false,
};

/* =========================================================
   ELEMENTS
   ========================================================= */

const companyNameInput = document.getElementById("companyName");

const companyEmailInput = document.getElementById("companyEmail");

const adminNameInput = document.getElementById("adminName");

const adminEmailInput = document.getElementById("adminEmail");

const newPasswordInput = document.getElementById("newPassword");

const confirmPasswordInput = document.getElementById("confirmPassword");

const notificationsInput = document.getElementById("notifications");

const darkModeInput = document.getElementById("darkMode");

const saveBtn = document.getElementById("saveBtn");

const resetBtn = document.getElementById("resetBtn");

const logoutBtn = document.getElementById("logoutBtn");

const logoutBtnDanger = document.getElementById("logoutBtnDanger");

/* =========================================================
   LOAD SETTINGS
   ========================================================= */

function getSavedSettings() {
  try {
    const saved = localStorage.getItem("hrflowSettings");

    if (!saved) {
      return {
        ...DEFAULT_SETTINGS,
      };
    }

    return {
      ...DEFAULT_SETTINGS,
      ...JSON.parse(saved),
    };
  } catch (error) {
    console.error("Could not load HRFlow settings:", error);

    return {
      ...DEFAULT_SETTINGS,
    };
  }
}

/* =========================================================
   SAVE SETTINGS TO LOCAL STORAGE
   ========================================================= */

function saveSettings(settings) {
  localStorage.setItem("hrflowSettings", JSON.stringify(settings));
}

/* =========================================================
   LOAD SETTINGS INTO FORM
   ========================================================= */

function loadSettings() {
  const settings = getSavedSettings();

  if (companyNameInput) {
    companyNameInput.value = settings.companyName;
  }

  if (companyEmailInput) {
    companyEmailInput.value = settings.companyEmail;
  }

  if (adminNameInput) {
    adminNameInput.value = settings.adminName;
  }

  if (adminEmailInput) {
    adminEmailInput.value = settings.adminEmail;
  }

  if (notificationsInput) {
    notificationsInput.checked = settings.notifications;
  }

  if (darkModeInput) {
    darkModeInput.checked = settings.darkMode;
  }

  applyDarkMode(settings.darkMode, false);

  updateProfileDisplay();
}

/* =========================================================
   GET CURRENT FORM VALUES
   ========================================================= */

function getFormSettings() {
  return {
    companyName: companyNameInput?.value.trim() || DEFAULT_SETTINGS.companyName,

    companyEmail:
      companyEmailInput?.value.trim() || DEFAULT_SETTINGS.companyEmail,

    adminName: adminNameInput?.value.trim() || DEFAULT_SETTINGS.adminName,

    adminEmail: adminEmailInput?.value.trim() || DEFAULT_SETTINGS.adminEmail,

    notifications:
      notificationsInput?.checked ?? DEFAULT_SETTINGS.notifications,

    darkMode: darkModeInput?.checked ?? DEFAULT_SETTINGS.darkMode,
  };
}

/* =========================================================
   PROFILE DISPLAY
   ========================================================= */

function updateProfileDisplay() {
  const nameDisplay = document.getElementById("profileDisplayName");

  const emailDisplay = document.getElementById("profileDisplayEmail");

  if (nameDisplay && adminNameInput) {
    nameDisplay.textContent =
      adminNameInput.value.trim() || DEFAULT_SETTINGS.adminName;
  }

  if (emailDisplay && adminEmailInput) {
    emailDisplay.textContent =
      adminEmailInput.value.trim() || DEFAULT_SETTINGS.adminEmail;
  }
}

/* =========================================================
   DARK MODE
   ========================================================= */

function applyDarkMode(enabled, save = true) {
  document.body.classList.toggle("dark-mode", enabled);

  if (save) {
    localStorage.setItem("darkMode", enabled ? "true" : "false");
  }

  if (darkModeInput) {
    darkModeInput.checked = enabled;
  }

  updateThemeIcon();
}

/* =========================================================
   UPDATE THEME ICON
   ========================================================= */

function updateThemeIcon() {
  const themeButton = document.getElementById("topbarThemeToggle");

  if (!themeButton) {
    return;
  }

  const isDark = document.body.classList.contains("dark-mode");

  themeButton.innerHTML = isDark
    ? '<i class="bi bi-sun-fill"></i>'
    : '<i class="bi bi-moon-fill"></i>';
}

/* =========================================================
   DARK MODE CHECKBOX
   ========================================================= */

darkModeInput?.addEventListener("change", () => {
  applyDarkMode(darkModeInput.checked);
});

/* =========================================================
   PROFILE PREVIEW
   ========================================================= */

adminNameInput?.addEventListener("input", updateProfileDisplay);

adminEmailInput?.addEventListener("input", updateProfileDisplay);

/* =========================================================
   NOTIFICATION SETTING
   ========================================================= */

notificationsInput?.addEventListener("change", () => {
  const enabled = notificationsInput.checked;

  console.log(`HRFlow notifications ${enabled ? "enabled" : "disabled"}.`);
});

/* =========================================================
   PASSWORD VALIDATION
   ========================================================= */

function validatePassword() {
  const newPassword = newPasswordInput?.value || "";

  const confirmPassword = confirmPasswordInput?.value || "";

  /*
    Both empty = user does not want
    to change their password.
  */

  if (newPassword === "" && confirmPassword === "") {
    return true;
  }

  /*
    One field filled but the other
    is empty.
  */

  if (newPassword === "" || confirmPassword === "") {
    showModal(
      "Password Required",
      "Please enter and confirm your new password.",
      "warning",
    );

    return false;
  }

  /*
    Passwords don't match.
  */

  if (newPassword !== confirmPassword) {
    showModal(
      "Passwords Do Not Match",
      "Please make sure both password fields contain the same password.",
      "warning",
    );

    return false;
  }

  /*
    Minimum password length.
  */

  if (newPassword.length < 6) {
    showModal(
      "Password Too Short",
      "Your new password must contain at least 6 characters.",
      "warning",
    );

    return false;
  }

  return true;
}

/* =========================================================
   SAVE CHANGES
   ========================================================= */

saveBtn?.addEventListener("click", () => {
  if (!validatePassword()) {
    return;
  }

  const settings = getFormSettings();

  saveSettings(settings);

  /*
      Store password separately only
      because this is a front-end prototype.

      IMPORTANT:
      In the real backend version,
      passwords must NEVER be stored
      in localStorage like this.
    */

  const newPassword = newPasswordInput?.value || "";

  if (newPassword) {
    localStorage.setItem("hrflowPassword", newPassword);
  }

  /*
      Clear password fields after save.
    */

  if (newPasswordInput) {
    newPasswordInput.value = "";
  }

  if (confirmPasswordInput) {
    confirmPasswordInput.value = "";
  }

  applyDarkMode(settings.darkMode);

  updateProfileDisplay();

  showModal(
    "Changes Saved",
    "Your HRFlow settings have been successfully saved.",
    "success",
  );
});

/* =========================================================
   RESET SETTINGS
   ========================================================= */

resetBtn?.addEventListener("click", () => {
  showModal(
    "Reset Settings",
    "Are you sure you want to reset your HRFlow settings to the default values?",
    "warning",
    true,
    () => {
      saveSettings(DEFAULT_SETTINGS);

      loadSettings();

      if (newPasswordInput) {
        newPasswordInput.value = "";
      }

      if (confirmPasswordInput) {
        confirmPasswordInput.value = "";
      }

      localStorage.removeItem("hrflowPassword");

      showModal(
        "Settings Reset",
        "Your HRFlow settings have been restored to their default values.",
        "success",
      );
    },
  );
});

/* =========================================================
   LOGOUT
   ========================================================= */

function logoutUser(event) {
  if (event) {
    event.preventDefault();
  }

  showModal(
    "Log Out",
    "Are you sure you want to log out of HRFlow?",
    "warning",
    true,
    () => {
      sessionStorage.removeItem("isAuthenticated");

      window.location.href = "login (1).html";
    },
  );
}

logoutBtn?.addEventListener("click", logoutUser);

logoutBtnDanger?.addEventListener("click", logoutUser);

/* =========================================================
   PROFESSIONAL MODAL
   ========================================================= */

function showModal(
  title,
  message,
  type = "info",
  showCancel = false,
  confirmAction = null,
) {
  const modalElement = document.getElementById("hrflowModal");

  const modalTitle = document.getElementById("modalTitle");

  const modalMessage = document.getElementById("modalMessage");

  const modalIcon = document.getElementById("modalIcon");

  const modalConfirmBtn = document.getElementById("modalConfirmBtn");

  const modalCancelBtn = document.getElementById("modalCancelBtn");

  /*
    If the modal isn't available,
    use a simple browser alert.
  */

  if (!modalElement || !modalTitle || !modalMessage) {
    alert(`${title}\n\n${message}`);

    return;
  }

  modalTitle.textContent = title;

  modalMessage.textContent = message;

  /* =========================
     ICON
  ========================== */

  if (modalIcon) {
    if (type === "success") {
      modalIcon.innerHTML =
        '<i class="bi bi-check-circle-fill text-success"></i>';
    } else if (type === "warning") {
      modalIcon.innerHTML =
        '<i class="bi bi-exclamation-triangle-fill text-warning"></i>';
    } else if (type === "danger") {
      modalIcon.innerHTML = '<i class="bi bi-x-circle-fill text-danger"></i>';
    } else {
      modalIcon.innerHTML =
        '<i class="bi bi-info-circle-fill text-primary"></i>';
    }
  }

  /* =========================
     CANCEL BUTTON
  ========================== */

  if (modalCancelBtn) {
    modalCancelBtn.classList.toggle("d-none", !showCancel);
  }

  /* =========================
     CONFIRM BUTTON
  ========================== */

  if (modalConfirmBtn) {
    modalConfirmBtn.textContent = showCancel ? "Confirm" : "OK";

    /*
      Remove old click handlers
      by replacing the button.
    */

    const newConfirmButton = modalConfirmBtn.cloneNode(true);

    modalConfirmBtn.parentNode.replaceChild(newConfirmButton, modalConfirmBtn);

    newConfirmButton.addEventListener("click", () => {
      if (typeof confirmAction === "function") {
        confirmAction();
      }
    });
  }

  /*
    Bootstrap modal.
  */

  if (typeof bootstrap !== "undefined") {
    const modal = bootstrap.Modal.getOrCreateInstance(modalElement);

    modal.show();
  } else {
    alert(`${title}\n\n${message}`);
  }
}

/* =========================================================
   TOPBAR THEME BUTTON
   ========================================================= */

const topbarThemeToggle = document.getElementById("topbarThemeToggle");

topbarThemeToggle?.addEventListener("click", () => {
  const isDark = !document.body.classList.contains("dark-mode");

  applyDarkMode(isDark);
});

/* =========================================================
   INITIALISE SETTINGS
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  loadSettings();

  updateThemeIcon();
});
