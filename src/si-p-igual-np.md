---
layout: articulo.njk
permalink: /si-p-igual-np/
titulo: "Qué pasaría si P = NP: consecuencias, de la criptografía a tu banco"
miga: "Si P = NP"
descripcion: "Qué ocurriría si alguien demostrara que P = NP: contraseñas, bancos, logística y matemáticas. Las consecuencias exageradas y, debajo, las reales."
sello: "Alarma"
tono: azul
titular: "Si P = NP, tu banco tiembla"
entradilla: "Contraseñas de adorno, repartidores perfectos y matemáticos en la cola del paro. El apocalipsis, versión matemática."
revisado: 2026-11-28
siguiente:
  url: /si-p-distinto-np/
  texto: 'Y si P <span class="neq"><span aria-hidden="true">=</span><span class="oculto">≠</span></span> NP, todo sigue igual, pero con certificado'
---

Imagina que mañana alguien demuestra que P = NP y, además, enseña cómo. Un método rápido para resolver todo lo que hasta ahora solo sabíamos comprobar. Esto es lo que pasaría, contado por alguien con tendencia al drama.

## Tu contraseña duraría lo que un bombón en una reunión

Buena parte de la seguridad de internet se apoya en una idea muy simple: hay cuentas fáciles de hacer en un sentido y carísimas en el contrario. Multiplicar dos números primos enormes es fácil. Averiguar cuáles eran, a partir del resultado, no.

Con P = NP y un método práctico, lo difícil pasaría a ser fácil. El candado de tu banco, el de tus mensajes y el de la tienda donde compraste aquello que no quieres que nadie sepa, todos abiertos.

<p class="grito">Titular del día siguiente: <em>«La banca mundial recomienda guardar el dinero en un calcetín».</em></p>

## Los repartidores no volverían a dar vueltas

La ruta perfecta para cada furgoneta, calculada al instante. Los horarios de trenes, aviones y hospitales, cuadrados sin una sola reunión. El calendario de la liga sin que ningún equipo proteste. Bueno, eso último no: protestarían igual.

Las fábricas, las redes eléctricas y los almacenes funcionarían con el mínimo gasto posible. Billones de euros ahorrados. Tu paquete llegaría cuando dice la aplicación. Ciencia ficción.

## Los matemáticos, a la cola del paro

Esta es la consecuencia más bestia y la menos conocida. Comprobar que una demostración matemática es correcta, paso a paso, es un problema de los de «comprobar rápido». Si P = NP, **encontrar** demostraciones también sería rápido.

Un ordenador podría resolver los otros problemas del millón de dólares mientras tú desayunas. El informático Scott Aaronson lo resumió así: en un mundo con P = NP, cualquiera capaz de apreciar una sinfonía sería Mozart, y cualquiera capaz de seguir un razonamiento paso a paso sería Gauss. Crear no costaría más que reconocer.

<div class="alarma amarilla">
<span class="etiqueta">Última hora</span>
<h3>El descubridor cobra el millón, y luego los otros cinco</h3>
<p>Quedan seis Problemas del Milenio sin resolver, a un millón de dólares cada uno. Con un método rápido para encontrar demostraciones, el autor podría pedirle a su ordenador las otras cinco. Sería el mayor atraco legal de la historia de las matemáticas.</p>
</div>

## La letra pequeña que estropea el apocalipsis

Aquí viene el jarro de agua fría. Que P = NP no significa que el truco sea **útil**.

- **Puede ser «rápido» solo sobre el papel.** En matemáticas, un método que tarda el tamaño del problema elevado a cien cuenta como rápido. En la práctica no terminaría antes de que se apague el Sol.
- **Puede que se demuestre que existe, sin saber cuál es.** Hay demostraciones que prueban que algo existe sin decir dónde está. Donald Knuth, uno de los padres de la informática, cree precisamente esto: que P = NP, pero que la demostración no nos dará un método que sirva para nada.

En ese caso el titular sería mucho más triste: «Demuestran que tu contraseña es insegura en teoría. En la práctica, todo sigue igual».

<section class="erratas">
<h2>Fe de erratas <small>Las consecuencias reales, sin dramatizar</small></h2>
<ul>
<li><strong>Criptografía de clave pública.</strong> Sistemas como RSA dependen de que factorizar números grandes sea difícil. Si P = NP con un algoritmo eficiente, la criptografía de clave pública tal como la conocemos sería imposible, y también se verían amenazados los cifrados simétricos y las funciones hash.</li>
<li><strong>Un matiz importante:</strong> factorizar está en NP, pero no se sabe que sea NP-completo, y se cree que no lo es. Podría romperse sin que P = NP. De hecho, un ordenador cuántico suficientemente grande lo haría con el algoritmo de Shor, y eso no tiene nada que ver con P vs NP.</li>
<li><strong>No todo caería.</strong> El cifrado de libreta de un solo uso es seguro incluso frente a un adversario con capacidad de cálculo infinita, así que P = NP no le afecta.</li>
<li><strong>Optimización.</strong> Problemas de rutas, horarios y planificación que hoy se resuelven de forma aproximada tendrían solución exacta y eficiente.</li>
<li><strong>Demostraciones matemáticas.</strong> Encontrar una demostración de longitud razonable pasaría a ser un problema tratable. Ya lo intuyó Kurt Gödel en una carta a John von Neumann en 1956.</li>
<li><strong>Knuth</strong> declaró en 2014 que había llegado a creer que P = NP, y que esa demostración sería «casi con seguridad» no constructiva.</li>
<li><strong>La mayoría de los expertos cree que P {% neq %} NP</strong> y que nada de esto va a ocurrir.</li>
</ul>
</section>

<section class="fuentes">
<h2>Fuentes</h2>
<ul>
<li>Lance Fortnow, <a href="https://lance.fortnow.com/papers/files/pnp-cacm.pdf">«The Status of the P versus NP Problem»</a>, Communications of the ACM, 2009.</li>
<li>Scott Aaronson, <a href="https://scottaaronson.blog/?p=122">«Reasons to believe»</a>, 4 de septiembre de 2006.</li>
<li>InformIT, <a href="https://www.informit.com/articles/article.aspx?p=2213858">«Twenty Questions for Donald Knuth»</a>, 20 de mayo de 2014.</li>
<li>Wikipedia, <a href="https://en.wikipedia.org/wiki/P_versus_NP_problem">P versus NP problem</a> (consecuencias y carta de Gödel).</li>
<li>Wikipedia, <a href="https://en.wikipedia.org/wiki/One-time_pad">One-time pad</a>.</li>
</ul>
</section>
