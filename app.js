// Tumchi Google Apps Script Web App URL ithe paste kara
const API_URL = "https://script.google.com/macros/s/AKfycbxcwI3kIhbBzHIssZ0E82as2k4M_XE3b5UntFtCUqPbtFhauvzvyyZHI4aUVn4ulU9Q/exec";

// Pratyek tab sathi tumchya Apps Script / Google Sheet links ithe taka
const EMBED_URLS = {
  mandhan: "",
  tax: "",
  letterhead: ""
};

// Login Page Logic
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const operatorId = document.getElementById("operatorId").value.trim();
    const password = document.getElementById("password").value;
    const errorEl = document.getElementById("loginError");
    const btn = document.getElementById("loginBtn");

    errorEl.style.display = "none";
    btn.disabled = true;
    btn.textContent = "Tapaasni suru ahe...";

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify({ action: "login", operatorId, password })
      });
      const data = await res.json();

      if (data.success) {
        sessionStorage.setItem("asskUser", JSON.stringify(data.user));
        window.location.href = "dashboard.html";
      } else {
        errorEl.textContent = data.message || "ID kinva password chukicha ahe.";
        errorEl.style.display = "block";
      }
    } catch (err) {
      errorEl.textContent = "Server connection error. API_URL check kara.";
      errorEl.style.display = "block";
    } finally {
      btn.disabled = false;
      btn.textContent = "Surakshit Login Kara";
    }
  });
}

// Dashboard Page Logic
const dashLayout = document.querySelector(".dash-layout");
if (dashLayout) {
  const userRaw = sessionStorage.getItem("asskUser");
  if (!userRaw) {
    window.location.href = "login.html";
  } else {
    const user = JSON.parse(userRaw);
    document.getElementById("userName").textContent = user.name || user.id;
    document.getElementById("userRole").textContent = user.role || "Operator";
    document.getElementById("todayDate").textContent = new Date().toLocaleDateString("en-IN", {
      day: "2-digit", month: "short", year: "numeric"
    });
  }

  // Tab Switching
  document.querySelectorAll(".nav-link[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      document.querySelectorAll(".nav-link[data-tab]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.add("hidden"));
      document.getElementById(`tab-${tab}`).classList.remove("hidden");
      document.getElementById("pageTitle").textContent = btn.textContent;

      if (EMBED_URLS[tab]) {
        const frame = document.getElementById(`iframe-${tab}`);
        if (frame && frame.src === "about:blank") {
          frame.src = EMBED_URLS[tab];
        }
      }
    });
  });

  // Logout
  document.getElementById("logoutBtn").addEventListener("click", () => {
    sessionStorage.removeItem("asskUser");
    window.location.href = "login.html";
  });
}
