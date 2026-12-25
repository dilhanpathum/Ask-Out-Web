// Integrating Flagsmith
function enabledarkmode() {
    document.body.style.filter = "invert(1)";
}
async function checkDark() {
    await flagsmith.init({
        environmentID: environment_id
    });
    const is_dark = flagsmith.getValue("dark_mode", {
        fallback: false
    });
    if (!is_dark) return;
    enabledarkmode();
}
checkDark();

var pos = document.documentElement;
var rafPending = false;
var lastX = 0;
var lastY = 0;

function updateSpot(x, y) {
    lastX = x;
    lastY = y;
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(function () {
        pos.style.setProperty('--x', lastX + 'px');
        pos.style.setProperty('--y', lastY + 'px');
        rafPending = false;
    });
}

pos.addEventListener('mousemove', function (e) {
    updateSpot(e.clientX, e.clientY);
}, { passive: true });

pos.addEventListener('touchmove', function (e) {
    var t = e.touches[0];
    if (t) updateSpot(t.clientX, t.clientY);
}, { passive: true });

window.addEventListener('DOMContentLoaded', function () {
    if (!window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
    var btn = document.querySelector('section .btn');
    var r = btn.getBoundingClientRect();
    pos.style.setProperty('--x', r.left + r.width / 2 + 'px');
    pos.style.setProperty('--y', r.top + r.height / 2 + 'px');
});

// Linking to next page
function myFunction() {
    window.location.href = "no-final.html";
}
