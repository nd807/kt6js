const form =
document.getElementById('contactForm');

const message =
document.getElementById('message');

const fields =
document.querySelectorAll(
    'input, textarea'
);

fields.forEach(field=>{

    field.addEventListener(
        'mouseover',
        ()=>{

            field.style.background =
            '#dbeafe';

        }
    );

    field.addEventListener(
        'mouseout',
        ()=>{

            field.style.background =
            'white';

        }
    );

});

form.addEventListener(
    'submit',
    (e)=>{

        e.preventDefault();

        message.textContent =
        'Сообщение отправлено!';

        form.reset();

    }
);

document.addEventListener(
    'keydown',
    (e)=>{

        if(e.key === 'Escape'){

            form.reset();

            message.textContent =
            'Форма очищена';
        }

        if(e.key === 'Enter'){

            message.textContent =
            'Нажата клавиша Enter';
        }

    }
);