// Time + Date Update
function updateClock() {
  const t = new Date();
  document.getElementById("time").textContent =
    t.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  document.getElementById("date").textContent = t.toLocaleDateString([], {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
setInterval(updateClock, 1000);
updateClock();

// Demo credentials
const USER = "admin";
const PASS = "SecurePass123";

// Handle login
document.getElementById("login-btn").addEventListener("click", () => {
  const user = document.getElementById("user").value.trim();
  const pass = document.getElementById("pass").value.trim();
  const otp = document.getElementById("otp").value.trim();
  const msg = document.getElementById("msg");

  msg.textContent = "";

  // Basic Validation
  if (!user || !pass || !otp) {
    msg.textContent = "Please fill all fields.";
    msg.style.color = "red";
    return;
  }

  if (user !== USER || pass !== PASS) {
    msg.textContent = "Invalid username or password.";
    msg.style.color = "red";
    return;
  }

  // OTP demo (fake verification)
  if (otp.length !== 6) {
    msg.textContent = "Invalid OTP. Must be 6 digits.";
    msg.style.color = "red";
    return;
  }

  // SUCCESS → Redirect to dashboard.html
  msg.textContent = "Login successful! Redirecting…";
  msg.style.color = "limegreen";

  setTimeout(() => {
    window.location.href = "dashboard.html"; // <-- IMPORTANT
  }, 1000);
});

// Show OTP Button
document.getElementById("show-otp").addEventListener("click", () => {
  const demoOTP = Math.floor(100000 + Math.random() * 900000);
  document.getElementById("otp").value = demoOTP;
});
