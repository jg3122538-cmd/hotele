
 // Número de WhatsApp del hotel
const whatsapp = '51939189667';

// Menú de navegación
const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');

menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
        nav.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
    });
});

// Sistema de reservaciones
const entrada = document.querySelector('#entrada');
const salida = document.querySelector('#salida');

// Formato de fechas
const iso = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;

entrada.min = iso(new Date());

// Validación de fechas
function updateSalida() {
    const d = entrada.value
        ? new Date(entrada.value + 'T12:00:00')
        : new Date();

    d.setDate(d.getDate() + 1);
    salida.min = iso(d);

    if (salida.value && salida.value < salida.min) {
        salida.value = '';
    }
}

entrada.addEventListener('change', updateSalida);
updateSalida();

// Enviar mensajes por WhatsApp
function send(text, status) {
    if (!/^\d{8,15}$/.test(whatsapp)) {
        status.textContent = 'Modo demostración: ' + text +
            ' Configura el número de WhatsApp del hotel en script.js para enviar la consulta.';
        return;
    }

    window.open(
        'https://wa.me/' + whatsapp + '?text=' +
        encodeURIComponent(text),
        '_blank',
        'noopener,noreferrer'
    );

    status.textContent = 'Se abrió WhatsApp para que envíes tu consulta. La reserva aún no está confirmada.';
}

// Selección de habitaciones
document.querySelectorAll('.choose').forEach(button => {
    button.addEventListener('click', () => {
        document.querySelector('#tipo').value =
            button.dataset.room;

        document.querySelector('#reservas').scrollIntoView({
            behavior: 'smooth'
        });

        entrada.focus({ preventScroll: true });
    });
});

// Formulario de reservaciones
document.querySelector('#booking').addEventListener('submit', e => {
    e.preventDefault();

    const status = document.querySelector('#resultado');

    if (salida.value <= entrada.value) {
        status.textContent = 'La salida debe ser posterior a la entrada.';
        return;
    }

    const tipo = document.querySelector('#tipo').value;
    const huespedes = Number(
        document.querySelector('#huespedes').value
    );

    // Capacidad de las habitaciones
    const capacity = {
        Individual: 1,
        Matrimonial: 2,
        Suite: 4
    };

    if (huespedes > capacity[tipo]) {
        status.textContent = 'Selecciona una habitación con suficiente capacidad.';
        return;
    }

    send(
        `Hola, quisiera consultar disponibilidad de una habitación ${tipo} para ${huespedes} huésped(es), del ${entrada.value} al ${salida.value}.`,
        status
    );
});

// Contacto con el hotel
function contact() {
    send(
        'Hola, quisiera información sobre el hotel.',
        document.querySelector('#contactStatus')
    );

    document.querySelector('#contacto').scrollIntoView({
        behavior: 'smooth'
    });
}

// Botones de contacto
document.querySelector('#contactButton')
    .addEventListener('click', contact);

document.querySelector('#whatsapp')
    .addEventListener('click', contact);



