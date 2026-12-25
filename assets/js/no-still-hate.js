// Making lightweight background sparkles
function lines() {
    if (document.hidden) return;
    if (document.querySelectorAll('.circle').length >= 12) return;

    const sizeW = Math.random() * 10 + 6;
    const duration = Math.random() * 2 + 3.2;
    const e = document.createElement('div');
    e.setAttribute('class', 'circle');
    e.style.width = sizeW + 'px';
    e.style.left = Math.random() * window.innerWidth + 'px';
    e.style.animationDuration = duration + 's';
    document.body.appendChild(e);
    setTimeout(function () {
        e.remove();
    }, duration * 1000 + 100);
}

setInterval(lines, 520);

// Linking to next pages
function yesFunction() {
    window.location.href = "no-boyfriend.html";
}
function noFunction() {
    window.location.href = "yes.html";
}
