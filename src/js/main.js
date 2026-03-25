const toggle = document.getElementById("darkMode");
const htmlElement = document.documentElement;

toggle.addEventListener('change', function () {
    if (this.checked) {
        htmlElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    } else {
        htmlElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    }
});

if (localStorage.getItem('theme') === 'dark') {
    htmlElement.classList.add('dark');
    toggle.checked = true;
}