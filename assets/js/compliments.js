function hearts() {
    if (document.hidden) return;
    if (document.querySelectorAll('.hearts').length >= 10) return;

    const creat = document.createElement('div');
    creat.classList.add('hearts');
    creat.textContent = '💓';

    creat.style.left = Math.random() * 94 + 'vw';
    const dur = Math.random() * 1.8 + 2.6;
    creat.style.animationDuration = dur + 's';

    document.body.appendChild(creat);
    setTimeout(() => {
        creat.remove();
    }, dur * 1000 + 100);
}

setInterval(hearts, 480);

function scrollToBottom() {
    document.querySelector('.screens__track').classList.add('is-revealed');
}

function myFunction() {
    window.location.href = "loading.html";
}
