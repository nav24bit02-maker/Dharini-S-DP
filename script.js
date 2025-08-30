// Smooth scroll for navigation links
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Handle contact form submission
const form = document.querySelector("form");
const response = document.createElement("p");
response.style.color = "green";
response.style.marginTop = "10px";
form.appendChild(response);

form.addEventListener("submit", function(e) {
  e.preventDefault();

  // Get values
  const name = document.querySelector("#name").value;
  const email = document.querySelector("#email").value;
  const message = document.querySelector("#message").value;

  if (name && email && message) {
    response.textContent = `✅ Thank you, ${name}! Your message has been sent.`;
    form.reset();
  } else {
    response.textContent = "⚠️ Please fill in all fields!";
    response.style.color = "red";
  }
});

// Back-to-top button
const topBtn = document.createElement("button");
topBtn.textContent = "⬆ Back to Top";
topBtn.style.position = "fixed";
topBtn.style.bottom = "20px";
topBtn.style.right = "20px";
topBtn.style.padding = "10px 15px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "5px";
topBtn.style.background = "#0077cc";
topBtn.style.color = "white";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});