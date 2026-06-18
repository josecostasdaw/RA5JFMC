// Página principal creada con JavaScript.
// El body del HTML está vacío y los elementos se añaden desde aquí.

document.addEventListener('DOMContentLoaded', function () {
  const main = document.createElement('main');
  main.className = 'pagina inicio';

  const caja = document.createElement('section');
  caja.className = 'caja-inicio';

  const titulo = document.createElement('h1');
  titulo.textContent = 'Tarea RA5 - Unidad 6';

  const texto = document.createElement('p');
  texto.textContent = 'Aplicaciones creadas con JavaScript y métodos del DOM.';

  const enlaces = document.createElement('div');
  enlaces.className = 'enlaces-inicio';

  const enlace1 = document.createElement('a');
  enlace1.href = 'ejercicio1.html';
  enlace1.textContent = 'Ejercicio 1: clave de pago';

  const enlace2 = document.createElement('a');
  enlace2.href = 'ejercicio2.html';
  enlace2.textContent = 'Ejercicio 2: primitiva';

  enlaces.appendChild(enlace1);
  enlaces.appendChild(enlace2);

  caja.appendChild(titulo);
  caja.appendChild(texto);
  caja.appendChild(enlaces);
  main.appendChild(caja);
  document.body.appendChild(main);
});
