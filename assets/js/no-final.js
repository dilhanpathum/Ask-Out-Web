//Changing gif while hovering on a button
const img = document.getElementById('image');

const images = {
    depressed: '../assets/img/attitude.webp',
    ori: "../assets/img/angry.webp"
};

function ChangeImage(giphy) {
    img.src = images[giphy];
}
function ResetImage() {
    img.src = images.ori;
};

//BG image change while hovering on a button
var body = document.body;

function bg2() {
	body.className = 'noo';
};

function resetBG(){
	body.className = '';
};

//Moving button
const buttonHeight = 50;
const buttonWidth = 150;

//Making bg
function lines(){
    if (document.hidden) return;
    if (document.querySelectorAll('.circle').length >= 12) return;
    let sizeW = Math.random() * 10 + 6;
    let duration = Math.random() * 2 + 3.2;
    let e = document.createElement('div');
    e.setAttribute('class', 'circle');
    e.style.width = sizeW + 'px';
    e.style.left = Math.random() * window.innerWidth + 'px';
    e.style.animationDuration = duration + 's';
    document.body.appendChild(e);
    setTimeout(function(){
        e.remove();
    }, duration * 1000 + 100);
}

setInterval(lines, 520);


function moveButton() {
    const button = document.getElementById('yes');
    if (!button) return;
    if (button.parentElement !== document.body) document.body.appendChild(button);
    const pad = 12;
    const maxX = Math.max(0, window.innerWidth - button.offsetWidth - pad * 2);
    const maxY = Math.max(0, window.innerHeight - button.offsetHeight - pad * 2);
    button.style.position = 'fixed';
    button.style.margin = '0';
    button.style.left = pad + Math.floor(Math.random() * (maxX + 1)) + 'px';
    button.style.bottom = pad + Math.floor(Math.random() * (maxY + 1)) + 'px';
}

window.addEventListener('DOMContentLoaded', () =>{
    const button = document.getElementById('yes');
    button.addEventListener('touchstart', function (e) {
        e.preventDefault();
        moveButton();
    }, { passive: false });
    window.addEventListener('resize', () => {
        if (button.style.position === 'fixed') moveButton();
    });
});

//BG image change while hovering on a button
var body = document.body;

function bg() {
	body.className = 'noo';
};

function resetBG(){
	body.className = '';
};

//Linking to no page
function noFunction() {
    window.location.href = "yes.html";
}