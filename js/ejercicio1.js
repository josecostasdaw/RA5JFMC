// Ejercicio 1.
// Se crea una pantalla para introducir una clave de pago.
// La contraseña correcta es 9999 y se comprueba con una expresión regular.

document.addEventListener('DOMContentLoaded', function () {
  let clave = '';
  const claveCorrecta = /^9999$/;

  const main = document.createElement('main');
  main.className = 'pagina';

  const tarjeta = document.createElement('section');
  tarjeta.className = 'pasarela';

  const titulo = document.createElement('h1');
  titulo.textContent = 'Pasarela de pago';

  const pantalla = document.createElement('input');
  pantalla.className = 'pantalla-clave';
  pantalla.type = 'text';
  pantalla.readOnly = true;
  pantalla.setAttribute('aria-label', 'Clave introducida');

  const teclado = document.createElement('div');
  teclado.className = 'teclado';

  const mensaje = document.createElement('div');
  mensaje.className = 'mensaje';
  mensaje.textContent = 'Introduce la clave de 4 números.';

  function mezclarNumeros() {
    const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    for (let i = numeros.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temporal = numeros[i];
      numeros[i] = numeros[j];
      numeros[j] = temporal;
    }
    return numeros;
  }

  function actualizarPantalla() {
    pantalla.value = '*'.repeat(clave.length);
  }

  function crearBotonNumero(numero) {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'boton-numero';
    boton.textContent = numero;

    boton.addEventListener('click', function () {
      if (clave.length < 8) {
        clave += String(numero);
        actualizarPantalla();
        mensaje.textContent = 'Número introducido.';
        mensaje.className = 'mensaje';
      }
    });

    return boton;
  }

  const numerosAleatorios = mezclarNumeros();
  numerosAleatorios.forEach(function (numero) {
    teclado.appendChild(crearBotonNumero(numero));
  });

  const acciones = document.createElement('div');
  acciones.className = 'acciones-clave';

  const borrar = document.createElement('button');
  borrar.type = 'button';
  borrar.className = 'boton-secundario';
  borrar.textContent = 'C';
  borrar.addEventListener('click', function () {
    clave = clave.slice(0, -1);
    actualizarPantalla();
    mensaje.textContent = 'Se ha borrado el último número.';
    mensaje.className = 'mensaje';
  });

  const validar = document.createElement('button');
  validar.type = 'button';
  validar.className = 'boton-validar';
  validar.textContent = 'VALIDAR';
  validar.addEventListener('click', function () {
    if (clave.length !== 4) {
      mensaje.textContent = 'La clave debe tener exactamente 4 caracteres.';
      mensaje.className = 'mensaje error';
    } else if (claveCorrecta.test(clave)) {
      mensaje.textContent = 'La contraseña es correcta.';
      mensaje.className = 'mensaje correcto';
    } else {
      mensaje.textContent = 'La contraseña es errónea.';
      mensaje.className = 'mensaje error';
    }
  });

  const volver = document.createElement('a');
  volver.href = 'index.html';
  volver.className = 'volver';
  volver.textContent = 'Volver al inicio';

  acciones.appendChild(borrar);
  acciones.appendChild(validar);

  tarjeta.appendChild(titulo);
  tarjeta.appendChild(pantalla);
  tarjeta.appendChild(teclado);
  tarjeta.appendChild(acciones);
  tarjeta.appendChild(mensaje);
  tarjeta.appendChild(volver);

  main.appendChild(tarjeta);
  document.body.appendChild(main);
});
