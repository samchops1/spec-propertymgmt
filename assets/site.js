(function () {
  var btn = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      btn.textContent = open ? "Menu" : "Close";
      document.body.classList.toggle("nav-open", !open);
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 799px)").matches) {
          btn.setAttribute("aria-expanded", "false");
          btn.textContent = "Menu";
          document.body.classList.remove("nav-open");
        }
      });
    });
  }

  document.querySelectorAll("form[data-mailto]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var to = form.getAttribute("data-mailto");
      var name = (form.elements.namedItem("name") || {}).value || "";
      var email = (form.elements.namedItem("email") || {}).value || "";
      var phone = (form.elements.namedItem("phone") || {}).value || "";
      var message = (form.elements.namedItem("message") || {}).value || "";
      var subject = encodeURIComponent("Estimate request — Property Management Solutions");
      var body = encodeURIComponent(
        "Name: " + name + "\nEmail: " + email + "\nPhone: " + phone + "\n\n" + message
      );
      window.location.href = "mailto:" + to + "?subject=" + subject + "&body=" + body;
    });
  });
})();
