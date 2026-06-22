const phone = document.querySelector('.phone');
const btn = document.getElementById('moreBtn');

document.addEventListener('mousemove',(e)=>{

    const x =
        (e.clientX/window.innerWidth-0.5)*30;

    phone.style.transform =
        `rotateY(${x}deg)`;

});

btn.addEventListener('mouseover',()=>{

    btn.style.transform='scale(1.2)';

});

btn.addEventListener('mouseout',()=>{

    btn.style.transform='scale(1)';

});

const colors = [
    '#111827',
    '#1e3a8a',
    '#7c3aed',
    '#065f46'
];

let current = 0;

document.addEventListener('keydown',(e)=>{

    if(e.code === 'Space'){

        current++;

        if(current >= colors.length){
            current = 0;
        }

        document.body.style.background =
            colors[current];
    }

});