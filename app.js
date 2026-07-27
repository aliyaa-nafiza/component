import { Navbar } from "./components/navbar.js";
import { Footer } from "./components/Footer.js";
// Coba render Navbar saja dulu, anggap halaman yang aktif adalah "home"
const navbar = new Navbar({ activePage: "home" }).render();
const footer = new Footer().render();
document.getElementById("app").innerHTML = navbar + footer;
