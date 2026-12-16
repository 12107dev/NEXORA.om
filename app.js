// NEXORA contact form — Gmail compose only.
// Replace this placeholder with the real company inbox before publishing.
const NEXORA_EMAIL = "m78632520@gmail.com";
const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(NEXORA_EMAIL);

document.getElementById("year").textContent = new Date().getFullYear();
const navLinks = document.querySelector(".nav-links");
document.querySelector(".hamb").addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

document.getElementById("leadForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const business = document.getElementById("business").value.trim() || "غير محدد";
  const need = document.getElementById("need").value;
  const details = document.getElementById("details").value.trim() || "لا توجد تفاصيل إضافية";
  const body = `مرحبًا NEXORA، أنا ${name}.\nالنشاط: ${business}\nالخدمة المطلوبة: ${need}\nالتفاصيل: ${details}\nأرغب بمناقشة مشروعي.`;

  if (!validEmail) {
    alert("يرجى ضبط بريد إلكتروني صحيح للشركة داخل app.js.");
    return;
  }
  // Opens Gmail's compose screen. The visitor must be signed in and click Send.
  const gmailUrl = "https://mail.google.com/mail/?view=cm&fs=1"
    + "&to=" + encodeURIComponent(NEXORA_EMAIL)
    + "&su=" + encodeURIComponent("استفسار مشروع — NEXORA")
    + "&body=" + encodeURIComponent(body);
  window.open(gmailUrl, "_blank");
});
