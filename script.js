// task 1

const items = document.querySelectorAll('.item');

items.forEach((item) => {
    item.addEventListener('click', () => {
        item.classList.toggle('active');
    });
})

// task 2

window.addEventListener('load', () => {
    document.body.classList.add('loaded');
})


// task 3

const header = document.querySelector('.header');
const main = document.querySelector('.main');
const footer = document.querySelector('.footer');


if (header && footer) {
    header.addEventListener('mouseenter', () => {
        footer.style.backgroundColor = 'red';
    });

    header.addEventListener('mouseleave', () => {
        footer.style.backgroundColor = '';
    })
}


//task 4

const item = document.querySelector('.item');

const delay = Number(item.dataset.delay);

const max = Number(item.dataset.max);

function startCounter() {
    let current = 1;


    const timerId = setInterval(() => {
        item.textContent = current;
        current++;

        if (current > max) {
            clearInterval(timerId);
        }
     }, delay);
}

const observer = new IntersectionObserver((entries) => {
    const entry = entries[0];

    if (entry.isIntersecting) {
        startCounter();
        observer.unobserve(item);
    }
})

observer.observe(item);