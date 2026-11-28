(function () {
  var sala = document.getElementById('hemiciclo');
  if (!sala) return;
  var atril = document.getElementById('atril');
  var retrato = document.getElementById('atril-retrato');
  var nombre = document.getElementById('atril-nombre');
  var frase = document.getElementById('atril-frase');
  var escanos = Array.prototype.slice.call(sala.querySelectorAll('.escano'));
  document.documentElement.classList.add('js-congreso');

  function hablar(boton) {
    escanos.forEach(function (b) { b.setAttribute('aria-pressed', b === boton ? 'true' : 'false'); });
    retrato.innerHTML = boton.querySelector('.escano-icono').innerHTML;
    nombre.textContent = boton.querySelector('.escano-nombre').textContent + ' · ' + boton.querySelector('.escano-cargo').textContent;
    frase.textContent = boton.parentNode.querySelector('.escano-frase').textContent;
    atril.hidden = false;
    atril.classList.remove('cambia');
    void atril.offsetWidth;
    atril.classList.add('cambia');
  }
  escanos.forEach(function (b) { b.addEventListener('click', function () { hablar(b); }); });
  if (escanos.length) hablar(escanos[0]);
})();
