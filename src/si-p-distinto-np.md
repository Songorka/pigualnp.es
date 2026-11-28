---
layout: articulo.njk
permalink: /si-p-distinto-np/
titulo: "Qué pasaría si P ≠ NP: lo que casi todos los expertos esperan"
miga: "Si P ≠ NP"
descripcion: "Qué significaría demostrar que P es distinto de NP, por qué casi todos los expertos creen que es así y por qué, aun así, nadie lo ha conseguido."
sello: "Decepción"
tono: blanco
titular: 'Y si P <span class="neq"><span aria-hidden="true">=</span><span class="oculto">≠</span></span> NP, todo sigue igual, pero con certificado'
entradilla: "La opción aburrida. La que casi todo el mundo espera. Y aun así, quien la demuestre se lleva el millón."
revisado: 2026-11-28
siguiente:
  url: /historia-y-premio/
  texto: "Un millón de dólares que nadie cobra desde el año 2000"
---

Imagina el día en que por fin se demuestra que P {% neq %} NP. Rueda de prensa. Nervios. El mayor problema de la informática, resuelto. Y la conclusión oficial es esta:

<p class="grito">«Lo difícil era difícil. <em>Pueden seguir con sus vidas.</em>»</p>

Tu contraseña seguiría funcionando. El repartidor seguiría dando alguna vuelta de más. El sudoku seguiría arruinando domingos. No cambiaría absolutamente nada, salvo que ahora lo sabríamos seguro.

## Entonces, ¿para qué tanto lío?

Porque hoy vivimos **como si** P {% neq %} NP, sin tener ni idea de si es verdad. Toda la seguridad de internet descansa sobre una sospecha. Una sospecha muy razonable, compartida por casi todos los expertos, pero una sospecha.

Es como llevar medio siglo cruzando un puente que nadie ha inspeccionado. No se ha caído. Tiene buena pinta. Pero estaría bien que alguien mirara los pilares.

## Lo que opina la gente que sabe

El investigador William Gasarch ha preguntado tres veces a sus colegas qué creen. No es una votación oficial ni una muestra científica: contesta quien quiere. Pero da una idea de por dónde van los tiros.

<div class="tabla">
<table>
<thead><tr><th>Encuesta</th><th>Respuestas</th><th>Creen que P ≠ NP</th><th>Creen que P = NP</th></tr></thead>
<tbody>
<tr><th>2002</th><td>100</td><td>61 %</td><td>9 %</td></tr>
<tr><th>2012</th><td>152</td><td>83 %</td><td>9 %</td></tr>
<tr><th>2019</th><td>124</td><td>88 %</td><td>12 %</td></tr>
</tbody>
</table>
</div>

<p class="cifra"><b>88&nbsp;%</b><span>de quienes respondieron en 2019 cree que P ≠ NP. Entre los considerados expertos en el tema, el 99 %.</span></p>

Cada vez hay más consenso. Y cada vez hay la misma cantidad de demostraciones: cero.

## Por qué lo creen, si no lo pueden demostrar

- **Porque llevamos décadas buscando el truco y no aparece.** Miles de personas muy listas, con mucho que ganar, y nada.
- **Porque los problemas difíciles están conectados.** Hay miles de problemas NP-completos, de campos que no tienen nada que ver entre sí. Bastaría un atajo para uno solo. Que no haya caído ninguno es muy sospechoso.
- **Porque sería raro que crear no costara más que reconocer.** Reconocer una buena canción no te convierte en compositor. La intuición dice que encontrar es más difícil que comprobar.

Nada de esto es una demostración. En matemáticas, «llevamos mucho tiempo buscando y no lo encontramos» vale exactamente lo mismo que «me lo ha dicho mi cuñado».

## Y encima, tampoco sería una fiesta para la seguridad

Demostrar que P {% neq %} NP no pondría un sello de garantía a tu banco. Solo diría que existen casos difíciles, no que tu contraseña sea uno de ellos. Para dormir tranquilos del todo harían falta resultados más fuertes todavía.

<div class="alarma negra">
<span class="etiqueta">Consuelo</span>
<h3>Los problemas difíciles se resuelven a diario</h3>
<p>Que un problema sea NP-completo no impide trabajar con él. Significa que no hay un método rápido que funcione <em>siempre</em>. En la práctica, las empresas usan aproximaciones y programas especializados que resuelven casos enormes porque los casos reales suelen tener estructura. Tu paquete llega por una ruta que no es la perfecta, pero sí lo bastante buena.</p>
</div>

<section class="erratas">
<h2>Fe de erratas <small>Lo anterior, con sus matices</small></h2>
<ul>
<li><strong>Las encuestas de Gasarch</strong> se publicaron en 2002, 2012 y 2019 en SIGACT News. Son informales y de participación voluntaria; los porcentajes se refieren a quienes contestaron, no a toda la comunidad. En 2002, un 22 % respondió que no lo sabía.</li>
<li><strong>P ≠ NP no garantiza criptografía segura.</strong> La criptografía necesita problemas difíciles en el caso típico, no solo en el peor caso, y eso es una afirmación más fuerte que P ≠ NP.</li>
<li><strong>Los resolutores SAT</strong>, programas para un problema NP-completo, resuelven con frecuencia casos industriales con cerca de un millón de variables. En cambio, ciertos casos difíciles con unos pocos cientos de variables siguen fuera de su alcance.</li>
<li><strong>El premio</strong> se concede por resolver el problema en cualquiera de los dos sentidos. Demostrar que P ≠ NP vale el mismo millón.</li>
</ul>
</section>

<section class="fuentes">
<h2>Fuentes</h2>
<ul>
<li>William Gasarch, <a href="https://www.cs.umd.edu/users/gasarch/BLOGPAPERS/pollpaper3.pdf">«Guest Column: The Third P=?NP Poll»</a>, SIGACT News 50(1), 2019.</li>
<li>Lance Fortnow, <a href="https://lance.fortnow.com/papers/files/pnp-cacm.pdf">«The Status of the P versus NP Problem»</a>, Communications of the ACM, 2009.</li>
<li>Instituto Clay de Matemáticas, <a href="https://www.claymath.org/wp-content/uploads/2022/03/millennium_prize_rules_0.pdf">reglamento de los Premios del Milenio</a>.</li>
<li>Wikipedia, <a href="https://en.wikipedia.org/wiki/SAT_solver">SAT solver</a>.</li>
</ul>
</section>
