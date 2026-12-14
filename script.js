$(document).ready(function() {

    // ----- EFECTO DE CARGA: las tarjetas aparecen con fadeIn -----
    $('.tarjeta').hide().each(function(index) {
        $(this).delay(index * 200).fadeIn(500);
    });

    // ----- EVENTO HOVER: mostrar detalle al pasar el mouse -----
    $('.tarjeta').hover(
        function() {
            // mouseenter: mostrar el detalle
            var detalle = $(this).data('detalle');
            $('#texto-detalle').text(detalle);
            $('#detalle-tarjeta').stop(true, true).slideDown(200);
        },
        function() {
            // mouseleave: ocultar el detalle
            $('#detalle-tarjeta').stop(true, true).slideUp(200);
        }
    );

    // ----- EVENTO CLICK: fijar el detalle al hacer clic -----
    $('.tarjeta').click(function() {
        var detalle = $(this).data('detalle');
        $('#texto-detalle').text(detalle);
        $('#detalle-tarjeta').stop(true, true).slideDown(200);
        // Efecto visual: borde temporal en la tarjeta clickeada
        $(this).css('border-color', '#3b82f6');
        var $tarjeta = $(this);
        setTimeout(function() {
            $tarjeta.css('border-color', 'transparent');
        }, 800);
    });

    // ----- EVENTO KEYUP: buscar secciones al soltar tecla -----
    $('#buscador').on('keyup', function(e) {
        var texto = $(this).val().toLowerCase().trim();
        if (texto === '') {
            $('#resultado-busqueda').text('');
            return;
        }
        if (e.key === 'Enter') {
            // Al presionar Enter, hacer scroll a la sección correspondiente
            if (texto.includes('venta')) {
                $('html, body').animate({ scrollTop: $('.tarjetas').offset().top - 20 }, 400);
                $('#resultado-busqueda').text('Mostrando sección de ventas');
            } else if (texto.includes('inventario')) {
                $('html, body').animate({ scrollTop: $('.tarjetas').offset().top - 20 }, 400);
                $('#resultado-busqueda').text('Mostrando sección de inventario');
            } else if (texto.includes('empleado')) {
                $('html, body').animate({ scrollTop: $('.tabla-contenedor').offset().top - 20 }, 400);
                $('#resultado-busqueda').text('Mostrando tabla de empleados');
            } else {
                $('#resultado-busqueda').text('No se encontró esa sección');
            }
        } else {
            // Mientras escribe, mostrar sugerencia
            if ('ventas'.includes(texto) || 'inventario'.includes(texto) || 'empleados'.includes(texto)) {
                $('#resultado-busqueda').text('Presiona Enter para ir a la sección');
            } else {
                $('#resultado-busqueda').text('Escribe ventas, inventario o empleados');
            }
        }
    });

    // ----- EVENTO KEYDOWN: resaltar con Enter (funcionalidad extra) -----
    $('#buscador').on('keydown', function(e) {
        if (e.key === 'Escape') {
            $(this).val('');
            $('#resultado-busqueda').text('');
        }
    });

    // ----- GRÁFICO CON CHART.JS -----
    var ctx = document.getElementById('graficoVentas').getContext('2d');
    var grafico = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio'],
            datasets: [{
                label: 'Ventas ($)',
                data: [7200, 8100, 6900, 9400, 8600, 8300],
                backgroundColor: '#3b82f6',
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            onClick: function(event, elements) {
                if (elements.length > 0) {
                    var index = elements[0].index;
                    var mes = this.data.labels[index];
                    var valor = this.data.datasets[0].data[index];
                    alert('Ventas de ' + mes + ': $' + valor);
                }
            },
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return 'Ventas: $' + context.parsed.y;
                        }
                    }
                }
            }
        }
    });

});