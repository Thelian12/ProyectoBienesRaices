// document: es todo el HTML
// addEvenntListener: es un metodo que espera a que ocurra un evento, OYE NAVEGADOR, CUANDO PASE ESTO, HAZ ALGO.
//DOMContentLoaded: Significa cuando el HTML este totalmente cargado.
//Evita errores si JS se ejecuta antesd el HTML
document.addEventListener('DOMContentLoaded', () => {
//querySelector: Busca en el HTML el elemento con esa clase.
    const botonMenu = document.querySelector('.menu-hamburguesa');
//querySelector: Guarda el menu en una variable llamado navegacion.
    const navegacion = document.querySelector('.navegacion');
//addEventListener: Cuando alguien haga CLICK en el boton del menu hamburguesa
    botonMenu.addEventListener('click', () => {
//toggle: si la clase no existe la agrega si si la quita.
        navegacion.classList.toggle('activo');
    });
});


// Mostrar u ocultar campos de contacto según la opción seleccionada

const radioTelefono = document.querySelector(`input[value="telefono"]`);
const readioEmail = document.querySelector(`input[value="correo"]`);
const contactoTelefono = document.querySelector(`#contacto-telefono`);

radioTelefono.addEventListener(`change`, function () {
    contactoTelefono.style.display = `block`;
});

radioEmail.addEventListener('change', function () {
    contactoTelefono.style.display = 'none';
});

