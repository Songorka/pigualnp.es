---
layout: articulo.njk
permalink: /que-es/
titulo: "Qué es P vs NP, explicado fácil y para gente con prisa"
miga: "Qué es P vs NP"
descripcion: "Qué significa P, qué significa NP y por qué nadie sabe si son lo mismo. Explicado con sudokus, repartidores y horarios, sin una sola fórmula."
sello: "Escándalo"
titular: "Comprobar es fácil. Resolver te arruina el domingo"
entradilla: "Qué es P, qué es NP y por qué la diferencia entre las dos tiene a los matemáticos discutiendo desde 1971."
revisado: 2026-11-28
siguiente:
  url: /si-p-igual-np/
  texto: "Si P = NP, tu banco tiembla"
---

Te dan un sudoku ya resuelto y te preguntan si está bien. Miras las filas, las columnas y los cuadraditos, y en un minuto lo sabes. Ahora te dan uno en blanco. Adiós al domingo.

Esa diferencia, entre **comprobar** una solución y **encontrarla**, es todo el problema. Lo demás son letras para que parezca más difícil.

## P: los problemas que no dan guerra

P es el club de los problemas que un ordenador **resuelve rápido**. Ordenar una lista de nombres. Multiplicar dos números enormes. Encontrar el camino más corto entre tu casa y el aeropuerto.

Si el problema crece, el trabajo crece, pero de forma razonable. El doble de nombres no supone una eternidad más: supone un rato más. Los ordenadores viven felices en P.

## NP: los problemas que se dejan comprobar

NP es el club de los problemas en los que, si alguien te da la solución, **comprobarla es rápido**. Encontrarla ya es otro cantar.

<p class="grito">NP no significa <em>«no se puede»</em>. Significa <b>«si me lo das hecho, lo compruebo enseguida»</b>.</p>

Algunos socios ilustres del club:

- **El sudoku.** Comprobarlo es mirar. Hacerlo es sufrir.
- **El repartidor.** Tiene 30 paradas y quiere una ruta de menos de 100 kilómetros. Si alguien le da una, la mide y listo. Encontrarla él solo es otra historia.
- **Los horarios del instituto.** Que ningún profesor esté en dos aulas a la vez y que nadie tenga Matemáticas a última hora del viernes. Comprobar un horario es fácil. Hacerlo es el motivo por el que el jefe de estudios tiene esa cara en septiembre.

Un detalle importante: todo lo que está en P está también en NP. Si sabes resolver algo rápido, comprobarlo es trivial: lo resuelves otra vez y comparas.

## La pregunta del millón

Ya tenemos dos clubes. P, el de «se resuelve rápido». NP, el de «se comprueba rápido». Y P está dentro de NP.

<p class="grito">¿Son el mismo club? ¿Todo lo que se <em>comprueba</em> rápido se puede también <em>resolver</em> rápido?</p>

- Si la respuesta es **sí**, P = NP. Existe un truco rápido para los sudokus, las rutas y los horarios, y simplemente no lo hemos encontrado. Somos torpes.
- Si la respuesta es **no**, P {% neq %} NP. Hay problemas que son difíciles de verdad, por mucho que nos esforcemos. No somos torpes: es que el universo es así de antipático.

Casi todos los expertos apuestan por lo segundo. Ninguno ha conseguido demostrarlo.

## Qué quiere decir «rápido»

Aquí «rápido» no es «en un segundo». Es que, cuando el problema crece, el trabajo no se dispara. Mira la diferencia entre un problema educado y uno salvaje, con un ordenador que hace mil millones de operaciones por segundo:

<div class="tabla">
<table>
<thead><tr><th>Tamaño</th><th>Problema educado</th><th>Problema salvaje</th></tr></thead>
<tbody>
<tr><th>10 elementos</th><td>Al instante</td><td>Al instante</td></tr>
<tr><th>50 elementos</th><td>Al instante</td><td>Unos 13 días</td></tr>
<tr><th>100 elementos</th><td>Al instante</td><td>Miles de veces la edad del universo</td></tr>
</tbody>
</table>
</div>

El problema educado hace un trabajo proporcional al tamaño multiplicado por sí mismo. El salvaje duplica el trabajo cada vez que añades un elemento. No hay ordenador que aguante eso: no es cuestión de comprar uno mejor.

## Los jefes finales: los NP-completos

Dentro de NP hay una familia especial, los **NP-completos**. Son los más difíciles del club, y tienen una propiedad de película: están todos conectados.

<div class="alarma">
<span class="etiqueta">Atención</span>
<h3>Si cae uno, caen todos</h3>
<p>Si alguien encuentra un método rápido para un solo problema NP-completo, ese método sirve, con retoques, para todos los demás problemas de NP. El sudoku, el repartidor y los horarios son de esta familia.</p>
<p>Es decir: quien resuelva bien el sudoku gigante se lleva de regalo la logística mundial.</p>
</div>

Por eso el asunto es tan goloso. No hay que resolver miles de problemas. Basta con uno. Y por eso mismo es tan sospechoso que, con tantísima gente buscando ese truco durante tantos años, no haya aparecido.

<section class="erratas">
<h2>Fe de erratas <small>Lo anterior, dicho con propiedad</small></h2>
<ul>
<li><strong>«Rápido»</strong> significa en tiempo polinómico: el número de pasos crece como una potencia fija del tamaño de la entrada (n², n³…), no de forma exponencial (2ⁿ).</li>
<li><strong>P</strong> es la clase de los problemas de decisión (de respuesta sí o no) que se resuelven en tiempo polinómico. <strong>NP</strong> es la clase de aquellos cuya respuesta afirmativa se puede verificar en tiempo polinómico si te dan un certificado. NP viene de «tiempo polinómico no determinista».</li>
<li><strong>El sudoku</strong> que es NP-completo es el generalizado, con tableros de n²×n² casillas. Lo demostraron Yato y Seta en 2003. El de 9×9 del periódico tiene tamaño fijo, así que un ordenador lo resuelve sin despeinarse.</li>
<li><strong>El repartidor</strong> es el «problema del viajante». Su versión de decisión (¿hay una ruta de longitud menor que L?) es NP-completa. La versión de «dame la ruta más corta» es NP-difícil.</li>
<li><strong>Los horarios:</strong> Even, Itai y Shamir demostraron en 1976 que incluso versiones muy restringidas del problema son NP-completas.</li>
<li><strong>La NP-completitud</strong> la introdujo Stephen Cook en 1971. Richard Karp mostró en 1972 que 21 problemas conocidos eran NP-completos.</li>
<li><strong>La tabla</strong> compara n² operaciones con 2ⁿ operaciones a mil millones por segundo: 2⁵⁰ son unos 13 días y 2¹⁰⁰ unos 40 billones de años.</li>
</ul>
</section>

<section class="fuentes">
<h2>Fuentes</h2>
<ul>
<li>Instituto Clay de Matemáticas, <a href="https://www.claymath.org/millennium/p-vs-np/">P vs NP</a>.</li>
<li>Lance Fortnow, <a href="https://lance.fortnow.com/papers/files/pnp-cacm.pdf">«The Status of the P versus NP Problem»</a>, Communications of the ACM, 2009.</li>
<li>Wikipedia, <a href="https://en.wikipedia.org/wiki/Mathematics_of_Sudoku">Mathematics of Sudoku</a> (referencia a Yato y Seta, 2003).</li>
<li>Wikipedia, <a href="https://en.wikipedia.org/wiki/Travelling_salesman_problem">Travelling salesman problem</a>.</li>
<li>Wikipedia, <a href="https://en.wikipedia.org/wiki/Karp%27s_21_NP-complete_problems">Karp's 21 NP-complete problems</a>.</li>
<li>S. Even, A. Itai y A. Shamir, <a href="https://epubs.siam.org/doi/10.1137/0205048">«On the Complexity of Timetable and Multicommodity Flow Problems»</a>, SIAM Journal on Computing, 1976.</li>
</ul>
</section>
