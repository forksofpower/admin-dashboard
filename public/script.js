let root = document.documentElement;
let nav = document.querySelector('.nav-container');
let menuIcon = document.querySelector('#menu-icon');
let navItems = document.querySelectorAll('.nav-item');
let themeToggle = document.getElementById('theme-toggle-checkbox');


if (localStorage.getItem('navClosed') === "true") {
    nav.classList.add("navclose");
} else {
    nav.classList.remove("navclose");
}

menuIcon.addEventListener("click", () => {
    nav.classList.add("nav-transition");
    nav.classList.toggle("navclose");
    localStorage.setItem('navClosed', nav.classList.contains("navclose"));
});

// Routing logic
const route = (event) => {
    event.preventDefault();
    const href = event.target.closest('a').href;
    const path = new URL(href).pathname;
    
    window.history.pushState({}, "", path);
    handleLocation();
    
    // Update active nav-item
    navItems.forEach(i => i.classList.remove("active"));
    event.target.closest('a').classList.add("active");
}
const routes = {
    "/admin": "/admin/public/home.html",
    "/admin/users": "/admin/public/users.html",
    "/admin/divisions": "/admin/public/divisions.html",
    "/admin/personas": "/admin/public/personas.html"
}

const handleLocation = async () => {
    const path = window.location.pathname;
    const route = routes[path];
    if (route) {
        const html = await fetch(route).then((data) => data.text());
        document.getElementById("content").innerHTML = html;    
    }
}

window.onpopstate = handleLocation;
window.route = route;
handleLocation();


// Theme toggle
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    root.style.colorScheme = savedTheme;
    updateToggler(savedTheme);
} else {
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialScheme = prefersDark ? 'dark' : 'light';
    root.style.colorScheme = initialScheme;
    updateToggler(initialScheme);

    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", ({ matches }) => {
        const newScheme = matches ? 'dark' : 'light';
        root.style.colorScheme = newScheme;
        updateToggler(newScheme);
    });
}

function updateToggler(scheme) {
    themeToggle.checked = scheme === "light";
}

function toggleColorScheme() {
    const currentScheme = getComputedStyle(root).colorScheme;
    const newScheme = currentScheme.trim() === 'dark' ? 'light' : 'dark';
    root.style.colorScheme = newScheme;
    localStorage.setItem('theme', newScheme);
}

themeToggle.addEventListener("change", () => {
    toggleColorScheme();
});

