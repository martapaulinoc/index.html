if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {

    const cursor = document.createElement('div');
    cursor.className = 'cursor';
    cursor.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cursor);

    let alvoX = 0, alvoY = 0, x = 0, y = 0, primeiro = true;

    window.addEventListener('mousemove', (e) => {
        alvoX = e.clientX;
        alvoY = e.clientY;

        if (primeiro) {   // começa já no lugar do mouse
            x = alvoX;
            y = alvoY;
            primeiro = false;
        }
        cursor.classList.add('visivel');
    });

    document.addEventListener('mouseleave', () => cursor.classList.remove('visivel'));

    // cresce sobre links e botões
    document.addEventListener('mouseover', (e) => {
        cursor.classList.toggle('grande', !!e.target.closest('a, button, summary, input[type="submit"]'));
    });

    function mover() {
        x += (alvoX - x) * 0.18;   // menor = mais atraso
        y += (alvoY - y) * 0.18;
        cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        requestAnimationFrame(mover);
    }
    mover();
}