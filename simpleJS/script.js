// const button = document.querySelector('#myButton');

//     button.addEventListener('click', () => {
//         alert('Button was clicked!');
//     });
//     console.log('Hello JS!')

const swiper = new Swiper('.swiper', {
    direction: 'horizontal',
    loop: true,
    navigation:{
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
}) 