// Add navigation 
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

// Add footer
var footer = document.getElementById("footer");
footer.innerHTML = "<small>&copy; 2026 Retro Walkman. All rights reserved.</small>";

// Highlight the current page 
var links = document.querySelectorAll("nav a");
var page = window.location.pathname;
page = page.substring(page.lastIndexOf("/") + 1);
if (page == "" ) {
  page = "index.html";
}
if (page == "product1.html" || page == "product2.html" || page == "product3.html") {
  page = "shop.html";
}
// loop through navigation links
for (var i = 0; i < links.length; i++) {
  if (links[i].getAttribute("href") == page) {
    links[i].classList.add("on");
  }
}

// Contact form: show a thank you message 
var form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", function(event) {
    // stop page from reloading
    event.preventDefault();
    document.getElementById("msg").textContent = "Thank you!";
    form.reset();
  });
}

// buy button message
var buy = document.getElementById("buy");
if (buy) {
  buy.addEventListener("click", function() {
    //show thank you message
    document.getElementById("msg").textContent = "Thank you!";
  });
}
