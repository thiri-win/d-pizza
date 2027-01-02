const toggle = document.getElementById('toggle')
const menu = document.querySelector('nav ul')
toggle.onclick = () => {
    menu.classList.toggle('hidden');
}

const slider = tns({
    container: '.my-slider',
    items: 1,
    autoplay: true,
    autoplayButtonOutput: false
})