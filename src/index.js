import home from "./home.js";
import menu from "./menu.js";
import contact from "./contact.js";
const content = document.getElementById('content');

function openHome() {
    content.innerHTML = '';
    content.appendChild(home);
}

function openMenu() {
    content.innerHTML = '';
    content.appendChild(menu);
}

function openContact() {
    content.innerHTML = '';
    content.appendChild(contact);
}

document.getElementById('menu').addEventListener('click', () => {
    openMenu();
});

document.getElementById('home').addEventListener('click', () => {
    openHome();
});

document.getElementById('contact').addEventListener('click', () => {
    openContact();
});

content.appendChild(home);
