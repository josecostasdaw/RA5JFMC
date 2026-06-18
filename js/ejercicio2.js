// Ejercicio 2.
// Aplicación de la lotería primitiva creada con métodos del DOM.
// Los números del boleto se controlan con delegación de eventos.

document.addEventListener('DOMContentLoaded', function () {
  const seleccionados = [];
  let ultimoSorteo = [];

  const main = document.createElement('main');
  main.className = 'pagina';

  const contenedor = document.createElement('section');
  contenedor.className = 'primitiva';

  const titulo = document.createElement('h1');
  titulo.textContent = 'Lotería Primitiva';

  const texto = document.createElement('p');
  texto.className = 'texto-ayuda';
  texto.textContent = 'Marca 6 números y pulsa el botón para realizar el sorteo.';

  const boleto = document.createElement('div');
  boleto.className = 'boleto';

  for (let i = 1; i <= 49; i++) {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'numero-boleto';
    boton.textContent = i;
    boton.dataset.numero = i;
    boleto.appendChild(boton);
  }

  // Delegación de eventos: el evento se captura en el contenedor padre.
  boleto.addEventListener('click', function (evento) {
    if (!evento.target.classList.contains('numero-boleto')) {
      return;
    }

    const numero = Number(evento.target.dataset.numero);
    const posicion = seleccionados.indexOf(numero);

    if (posicion >= 0) {
      seleccionados.splice(posicion, 1);
      evento.target.classList.remove('marcado');
    } else {
      if (seleccionados.length === 6) {
        resultado.textContent = 'Solo puedes marcar 6 números.';
        resultado.className = 'resultado aviso';
        return;
      }
      seleccionados.push(numero);
      evento.target.classList.add('marcado');
    }

    resultado.textContent = 'Números marcados: ' + seleccionados.length + ' de 6.';
    resultado.className = 'resultado';
  });

  const zonaSorteo = document.createElement('div');
  zonaSorteo.className = 'zona-sorteo';

  const botonSorteo = document.createElement('button');
  botonSorteo.type = 'button';
  botonSorteo.className = 'boton-sorteo';
  botonSorteo.textContent = 'Realizar sorteo';

  const numerosSorteo = document.createElement('div');
  numerosSorteo.className = 'numeros-sorteo';

  const resultado = document.createElement('div');
  resultado.className = 'resultado';
  resultado.textContent = 'Todavía no se ha realizado el sorteo.';

  function obtenerSorteo() {
    const numeros = [];
    while (numeros.length < 6) {
      const numero = Math.floor(Math.random() * 49) + 1;
      if (!numeros.includes(numero)) {
        numeros.push(numero);
      }
    }
    return numeros.sort(function (a, b) {
      return a - b;
    });
  }

  function limpiarNumerosSorteados() {
    const botones = boleto.querySelectorAll('.numero-boleto');
    botones.forEach(function (boton) {
      boton.classList.remove('sorteado');
    });
  }

  botonSorteo.addEventListener('click', function () {
    if (seleccionados.length !== 6) {
      resultado.textContent = 'Debes marcar exactamente 6 números antes de realizar el sorteo.';
      resultado.className = 'resultado aviso';
      return;
    }

    ultimoSorteo = obtenerSorteo();
    numerosSorteo.textContent = '';
    limpiarNumerosSorteados();

    ultimoSorteo.forEach(function (numero) {
      const span = document.createElement('span');
      span.className = 'bola';
      span.textContent = numero;
      numerosSorteo.appendChild(span);

      const boton = boleto.querySelector('[data-numero="' + numero + '"]');
      if (boton) {
        boton.classList.add('sorteado');
      }
    });

    const aciertos = seleccionados.filter(function (numero) {
      return ultimoSorteo.includes(numero);
    }).length;

    resultado.textContent = 'Has tenido ' + aciertos + ' aciertos.';
    resultado.className = 'resultado correcto';
  });

  const volver = document.createElement('a');
  volver.href = 'index.html';
  volver.className = 'volver';
  volver.textContent = 'Volver al inicio';

  zonaSorteo.appendChild(botonSorteo);
  zonaSorteo.appendChild(numerosSorteo);

  contenedor.appendChild(titulo);
  contenedor.appendChild(texto);
  contenedor.appendChild(boleto);
  contenedor.appendChild(zonaSorteo);
  contenedor.appendChild(resultado);
  contenedor.appendChild(volver);

  main.appendChild(contenedor);
  document.body.appendChild(main);
});
