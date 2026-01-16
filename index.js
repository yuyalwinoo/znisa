
function toggleMenu() {
    console.log("test")
    document.getElementById("mobileMenu").classList.toggle("show");
}

const mobileLinks = document.querySelectorAll(".mobile-link");

mobileLinks.forEach(link => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("show");
  });
});
