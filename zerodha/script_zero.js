
const hamburger = document.getElementById('hamburger');
const menu = document.querySelector('.menu');
const closeBtn = document.querySelector('.close-menu');

hamburger.addEventListener('click', () => {
    menu.classList.toggle('hidden');
});

document.addEventListener('click', function(event) {
    const isClickInside = hamburger.contains(event.target) || menu.contains(event.target);
    if (!isClickInside) {
        menu.classList.add('hidden');
    }
});

closeBtn.addEventListener('click', function () {
    menu.classList.add('hidden'); 
});


