const btnAbrirMenuMobile = document.querySelector('#btn-menu-mobile');
const menuMobile = document.querySelector('#menu-mobile');

btnAbrirMenuMobile.addEventListener('click', () => {
    menuMobile.classList.add('aberto');
    document.body.classList.add('menu-aberto');
});

// clicar em qualquer parte do menu (X ou um link) fecha
menuMobile.addEventListener('click', () => {
    menuMobile.classList.remove('aberto');
    document.body.classList.remove('menu-aberto');
});