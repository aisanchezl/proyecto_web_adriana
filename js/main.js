
///PARA LA PAGINA "PRODUCTOS.HTML" animacion de filtrar///
document.addEventListener('DOMContentLoaded', () => {
    const botonesFiltro = document.querySelectorAll('.btn-filtro');
    const productos = document.querySelectorAll('.item-producto');

    botonesFiltro.forEach(boton => {
        boton.addEventListener('click', () => {
            const activoActual = document.querySelector('.btn-filtro.activo');
            if (activoActual) {
                activoActual.classList.remove('activo');
            }
            boton.classList.add('activo');

            const categoria = boton.getAttribute('data-filtro');

            productos.forEach(producto => {
                if (categoria === 'todos' || producto.getAttribute('data-categoria') === categoria) {
                    producto.classList.remove('d-none');
                } else {
                    producto.classList.add('d-none');
                }
            });
        });
    });
});
///PARA LA PAGINA "PRODUCTOS.HTML", efecto de ver y ocultar ///
$(document).ready(function () {
    $('#btnGuiaCafe').on('click', function () {
        $('#contenidoGuiaCafe').collapse('toggle');
        $(this).toggleClass('activo-guia');

        if ($(this).hasClass('activo-guia')) {
            $(this).html('<i class="fa-solid fa-chevron-up me-2"></i>Ocultar guía de sabores');
        } else {
            $(this).html('<i class="fa-solid fa-mug-hot me-2"></i>Ver guía de sabores');
        }
    });
});


///ANIMACION PARA "INDEX.HTML", efecto de "nuestros numeros"///
const numeros = document.querySelectorAll('[data-limite]');

if (numeros.length > 0) {
    const vigilarNumeros = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                const caja = entrada.target;
                const final = Number(caja.getAttribute('data-limite'));
                const extra = caja.getAttribute('data-extra') || '';
                let inicio = 0;
                const salto = Math.max(1, Math.ceil(final / 50));

                const reloj = setInterval(() => {
                    inicio += salto;
                    if (inicio >= final) {
                        inicio = final;
                        clearInterval(reloj);
                    }
                    caja.textContent = inicio.toLocaleString('es-PE') + extra;
                }, 30);

                vigilarNumeros.unobserve(caja);
            }
        });
    }, { threshold: 0.4 });

    numeros.forEach((item) => vigilarNumeros.observe(item));
}

///PARA AÑADIR PEDIDOS EN LA PAGINA PRODUCTOS.HTML///
const botonesPedir = document.querySelectorAll('.btn-pedir');
const cajaAviso = document.getElementById('avisoPedido');
const contadorPedido = document.getElementById('cantidadPedido');
let itemsSeleccionados = 0;

botonesPedir.forEach((boton) => {
    boton.addEventListener('click', () => {
        itemsSeleccionados++;
        if (contadorPedido) contadorPedido.textContent = itemsSeleccionados;

        if (cajaAviso) {
            const producto = boton.getAttribute('data-producto');
            cajaAviso.innerHTML = `
                <div class="alert alerta-cafe alert-dismissible fade show mb-0 py-2" role="alert">
                    <i class="fa-solid fa-check-circle text-warning me-2"></i>
                    Añadiste <strong>${producto}</strong> a tu orden.
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="alert" aria-label="Cerrar"></button>
                </div>`;
        }
    });
});

///MENSAJE DE VALIDACION EN PAGINA CONTACTOS.HTML///
const formularioCafe = document.getElementById('formularioCafe');

if (formularioCafe) {
    formularioCafe.addEventListener('submit', (evento) => {
        evento.preventDefault();
        evento.stopPropagation();
        formularioCafe.classList.add('was-validated');

        const cajaRespuesta = document.getElementById('respuestaFormulario');

        if (formularioCafe.checkValidity()) {
            const cliente = document.getElementById('nombre').value.trim();
            cajaRespuesta.innerHTML = `
                <div class="alert alert-success alert-dismissible fade show" role="alert">
                    <strong>¡Mensaje enviado, ${cliente}!</strong> Te responderemos muy pronto desde Café Caliente.
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
                </div>`;
            formularioCafe.reset();
            formularioCafe.classList.remove('was-validated');
        } else {
            cajaRespuesta.innerHTML = `
                <div class="alert alert-warning" role="alert">
                    Por favor, completa correctamente los campos resaltados.
                </div>`;
        }
    });
}