const cards =
document.querySelectorAll('.card');

cards.forEach(card=>{

    card.addEventListener('mouseover',()=>{

        card.style.transform =
            'scale(1.1)';

    });

    card.addEventListener('mouseout',()=>{

        card.style.transform =
            'scale(1)';

    });

    card.addEventListener('click',()=>{

        card.style.transform =
            'rotate(10deg)';
    });

});

const text =
document.getElementById('featureText');

document.addEventListener('keydown',(e)=>{

    if(e.key === '1'){
        text.textContent =
        '108 МП камера';
    }

    if(e.key === '2'){
        text.textContent =
        'Snapdragon 8 Gen';
    }

    if(e.key === '3'){
        text.textContent =
        '5000 mAh батарея';
    }

    if(e.key.toLowerCase() === 'r'){
        text.textContent =
        'Нажмите 1, 2 или 3';
    }

});