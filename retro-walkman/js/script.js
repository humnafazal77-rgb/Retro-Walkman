// Create the same navigation on every page
var header = document.getElementById("header");
header.innerHTML = `
  <p class="logo"><a href="index.html">RETRO WALKMAN.</a></p>
  <nav aria-label="Main navigation">
    <ul>
      <li><a href="index.html">Home</a></li>
      <li><a href="about.html">About</a></li>
      <li><a href="shop.html">Shop</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
  </nav>`;

// Create the shared footer
var footer = document.getElementById("footer");
footer.innerHTML = "<small>&copy; 2026 Retro Walkman. All rights reserved.</small>";

// Highlight the current page in the navigation
var links = document.querySelectorAll("nav a");
var page = window.location.pathname;
page = page.substring(page.lastIndexOf("/") + 1);
if (page == "" ) {
  page = "index.html";
}
if (page == "product1.html" || page == "product2.html" || page == "product3.html") {
  page = "shop.html";
}
for (var i = 0; i < links.length; i++) {
  if (links[i].getAttribute("href") == page) {
    links[i].classList.add("on");
  }
}

// Contact form: show a thank you message and clear the fields
var form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", function(event) {
    event.preventDefault();
    document.getElementById("msg").textContent = "Thank you!";
    form.reset();
  });
}

// Show a thank you message if a buy button exists
var buy = document.getElementById("buy");
if (buy) {
  buy.addEventListener("click", function() {
    document.getElementById("msg").textContent = "Thank you!";
  });
}
