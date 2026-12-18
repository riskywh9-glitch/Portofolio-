const loader = document.getElementById("loader");
window.addEventListener("load", () => {
setTimeout(() => loader.classList.add("hide"), 450);
});

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
navigation.classList.toggle("open");
menuToggle.textContent = navigation.classList.contains("open") ? "✕" : "☰";
});

document.querySelectorAll("#navigation a").forEach(link => {
link.addEventListener("click", () => {
navigation.classList.remove("open");
menuToggle.textContent = "☰";
});
});

document.getElementById("year").textContent = new Date().getFullYear();

if (typeof CONFIG !== "undefined") {
document.title = CONFIG.name + " | Portfolio";
document.querySelector(".logo").textContent = "RH.";
document.getElementById("instagramLink").href = CONFIG.instagram;
}

const observer = new IntersectionObserver(entries => {
entries.forEach(entry => {
if (entry.isIntersecting) {
entry.target.classList.add("visible");
observer.unobserve(entry.target);
}
});
}, {threshold: 0.12});

document.querySelectorAll(".section-heading, .about-content, .skill-card, .project-card, .contact").forEach(el => {
el.classList.add("reveal");
observer.observe(el);
});
