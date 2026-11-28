(function () {
  var tablero = document.querySelector('.reto-tablero');
  if (!tablero) return;
  var objetivo = Number(tablero.dataset.objetivo);
  var solucion = tablero.dataset.solucion.split(',').map(Number);
  var facturas = Array.prototype.slice.call(document.querySelectorAll('.factura'));
  var suma = document.getElementById('reto-suma');
  var tiempo = document.getElementById('reto-tiempo');
  var estado = document.getElementById('reto-estado');
  var chivato = document.getElementById('chivato');
  var veredicto = document.getElementById('chivato-veredicto');
  var botonComprobar = document.getElementById('chivato-comprobar');
  var inicio = null, reloj = null, intentos = 0, terminado = false, segundosBusqueda = 0;

  function mmss(s) { return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  function transcurrido() { return inicio ? Math.round((Date.now() - inicio) / 1000) : 0; }
  function arrancar() {
    if (inicio) return;
    inicio = Date.now();
    reloj = setInterval(function () { tiempo.textContent = mmss(transcurrido()); }, 500);
  }
  function parar() { clearInterval(reloj); reloj = null; segundosBusqueda = transcurrido(); tiempo.textContent = mmss(segundosBusqueda); }
  function total() {
    return facturas.reduce(function (t, f) { return t + (f.getAttribute('aria-pressed') === 'true' ? Number(f.dataset.valor) : 0); }, 0);
  }
  function pintar() {
    var t = total();
    suma.textContent = t + ' €';
    suma.classList.toggle('pasado', t > objetivo);
    suma.classList.toggle('clavado', t === objetivo);
    if (t === objetivo) return ganar();
    if (t === 0) estado.textContent = 'Pulsa una factura para empezar. El cronómetro no perdona.';
    else if (t > objetivo) estado.textContent = 'Te has pasado por ' + (t - objetivo) + ' €. Quita alguna.';
    else estado.textContent = 'Te faltan ' + (objetivo - t) + ' €. Llevas ' + intentos + (intentos === 1 ? ' pulsación.' : ' pulsaciones.');
  }
  function bloquear() { facturas.forEach(function (f) { f.disabled = true; }); }
  function ganar() {
    if (terminado) return;
    terminado = true; parar(); bloquear();
    estado.textContent = '¡Las tienes! Has tardado ' + mmss(segundosBusqueda) + ' y ' + intentos + ' pulsaciones en ENCONTRARLAS. Ahora mira lo que cuesta comprobar una respuesta ajena.';
    abrirChivato();
  }
  function abrirChivato() {
    chivato.hidden = false;
    chivato.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  facturas.forEach(function (f) {
    f.addEventListener('click', function () {
      if (terminado) return;
      arrancar(); intentos++;
      f.setAttribute('aria-pressed', f.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
      pintar();
    });
  });

  document.getElementById('reto-limpiar').addEventListener('click', function () {
    clearInterval(reloj); reloj = null; inicio = null; intentos = 0; terminado = false; segundosBusqueda = 0;
    facturas.forEach(function (f) { f.disabled = false; f.setAttribute('aria-pressed', 'false'); f.classList.remove('delatada'); });
    tiempo.textContent = '0:00'; chivato.hidden = true; veredicto.textContent = '';
    botonComprobar.disabled = false;
    document.querySelectorAll('#chivato-suma span').forEach(function (s) { s.classList.remove('sumada'); });
    pintar();
  });

  document.getElementById('reto-rendirse').addEventListener('click', function () {
    if (terminado) return abrirChivato();
    terminado = true;
    if (inicio) parar();
    bloquear();
    estado.textContent = segundosBusqueda
      ? 'Te has rendido a los ' + mmss(segundosBusqueda) + '. Sin reproches: de eso va el problema.'
      : 'Te has rendido sin intentarlo. Eficiencia pura.';
    abrirChivato();
  });

  botonComprobar.addEventListener('click', function () {
    botonComprobar.disabled = true;
    var piezas = Array.prototype.slice.call(document.querySelectorAll('#chivato-suma span'));
    var acumulado = 0, i = 0, t0 = Date.now();
    var calmado = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function paso() {
      if (i < piezas.length) {
        acumulado += solucion[i];
        piezas[i].classList.add('sumada');
        facturas.forEach(function (f) { if (Number(f.dataset.valor) === solucion[i]) { f.setAttribute('aria-pressed', 'false'); f.classList.add('delatada'); } });
        veredicto.textContent = acumulado + ' €…';
        i++;
        setTimeout(paso, calmado ? 0 : 260);
      } else {
        var seg = Math.max(1, Math.round((Date.now() - t0) / 1000));
        var cola = segundosBusqueda > seg
          ? ' Comprobarlo: ' + seg + ' s. Encontrarlo te costó ' + mmss(segundosBusqueda) + '.'
          : ' Comprobarlo: ' + seg + ' s y seis sumas.';
        veredicto.textContent = acumulado === objetivo ? '919 €. El chivato dice la verdad.' + cola : 'No cuadra.';
        suma.textContent = acumulado + ' €'; suma.classList.add('clavado'); suma.classList.remove('pasado');
      }
    }
    paso();
  });
})();
