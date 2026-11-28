---
layout: articulo.njk
permalink: /datos-rapidos/
titulo: "P vs NP: datos rápidos, fechas y fuentes para prensa y estudiantes"
miga: "Datos rápidos"
descripcion: "Ficha del problema P vs NP sin adornos: definición, fechas, nombres, premio, estado actual y fuentes verificables. Pensada para periodistas y trabajos de clase."
sello: "Sin chistes"
tono: blanco
titular: "Lo mismo, pero sin chistes"
entradilla: "La ficha del problema para periodistas, estudiantes y gente seria en general. Todo con su fuente."
revisado: 2026-11-28
siguiente:
  url: /que-es/
  texto: "Vuelve a la versión con chistes"
---

Esta página resume lo que se sabe de P vs NP, sin exageraciones. Si vas a citar algo de esta web, cítalo de aquí.

## El problema, en dos frases

P vs NP pregunta si todo problema cuya solución puede **verificarse** en tiempo polinómico puede también **resolverse** en tiempo polinómico. Es un problema abierto de la informática teórica y de las matemáticas.

## Ficha

<div class="tabla">
<table>
<tbody>
<tr><th>Formulado por</th><td>Stephen Cook (1971) y, de forma independiente, Leonid Levin (publicado en 1973)</td></tr>
<tr><th>Artículo original</th><td>S. Cook, «The Complexity of Theorem-Proving Procedures», STOC 1971</td></tr>
<tr><th>Antecedente</th><td>Carta de Kurt Gödel a John von Neumann, 1956</td></tr>
<tr><th>Estado</th><td>No resuelto</td></tr>
<tr><th>Premio</th><td>Un millón de dólares, Instituto Clay de Matemáticas</td></tr>
<tr><th>Anuncio del premio</th><td>24 de mayo de 2000, Collège de France, París</td></tr>
<tr><th>Opinión mayoritaria</th><td>P ≠ NP (88 % de los encuestados por W. Gasarch en 2019)</td></tr>
</tbody>
</table>
</div>

## Definiciones

- **P:** problemas de decisión que un algoritmo resuelve en tiempo polinómico respecto al tamaño de la entrada.
- **NP:** problemas de decisión cuyas soluciones afirmativas pueden verificarse en tiempo polinómico. Las siglas vienen de «tiempo polinómico no determinista».
- **NP-completo:** problema de NP al que puede reducirse cualquier otro problema de NP en tiempo polinómico. Si uno solo tuviera un algoritmo polinómico, entonces P = NP.
- **NP-difícil:** problema al menos tan difícil como los NP-completos, aunque no pertenezca necesariamente a NP.

## Cronología

<div class="tabla">
<table>
<tbody>
<tr><th>1956</th><td>Gödel pregunta por carta a von Neumann si la búsqueda de demostraciones puede hacerse de forma eficiente.</td></tr>
<tr><th>1971</th><td>Cook introduce la NP-completitud y demuestra que SAT es NP-completo.</td></tr>
<tr><th>1972</th><td>Richard Karp demuestra que 21 problemas clásicos son NP-completos.</td></tr>
<tr><th>1973</th><td>Levin publica resultados equivalentes en la URSS.</td></tr>
<tr><th>1975</th><td>Baker, Gill y Solovay: barrera de la relativización.</td></tr>
<tr><th>1982</th><td>Cook recibe el Premio Turing.</td></tr>
<tr><th>1994</th><td>Razborov y Rudich: barrera de las demostraciones naturales.</td></tr>
<tr><th>2000</th><td>El Instituto Clay anuncia los siete Problemas del Milenio.</td></tr>
<tr><th>2008</th><td>Aaronson y Wigderson: barrera de la algebrización.</td></tr>
<tr><th>2010</th><td>Vinay Deolalikar difunde una demostración de P ≠ NP; no supera la revisión de los expertos.</td></tr>
<tr><th>2019</th><td>Tercera encuesta de Gasarch: 88 % cree que P ≠ NP.</td></tr>
</tbody>
</table>
</div>

## Ejemplos de problemas NP-completos

- Satisfacibilidad booleana (SAT).
- Problema del viajante, en su versión de decisión.
- Sudoku generalizado a tableros de n²×n².
- Suma de subconjuntos.
- Planificación de horarios, incluso en versiones muy restringidas.

## Consecuencias, sin exagerar

- **Si P = NP con un algoritmo eficiente en la práctica:** la criptografía de clave pública actual dejaría de ser segura y muchos problemas de optimización tendrían solución exacta y rápida.
- **Si P = NP sin algoritmo práctico:** las consecuencias inmediatas serían sobre todo teóricas.
- **Si P ≠ NP:** se confirmaría lo que ya se da por supuesto. No garantizaría por sí solo que la criptografía sea segura.

## El premio

- Lo concede el Instituto Clay de Matemáticas.
- Vale una resolución en cualquiera de los dos sentidos.
- La solución debe publicarse en un medio cualificado, deben transcurrir al menos dos años y debe contar con aceptación general de la comunidad matemática.
- El Instituto no acepta envíos directos de soluciones.
- De los siete Problemas del Milenio solo se ha resuelto la conjetura de Poincaré (Grigori Perelman), cuyo premio fue concedido en 2010 y rechazado.

## Sobre esta web

pigualnp.es es una web divulgativa independiente. No está vinculada al Instituto Clay ni a ninguna universidad. El resto de páginas usan el humor y la exageración; esta no.

<section class="fuentes">
<h2>Fuentes</h2>
<ul>
<li>Instituto Clay de Matemáticas, <a href="https://www.claymath.org/millennium/p-vs-np/">P vs NP</a>, <a href="https://www.claymath.org/millennium-problems/">Millennium Problems</a> y <a href="https://www.claymath.org/wp-content/uploads/2022/03/millennium_prize_rules_0.pdf">reglamento</a>.</li>
<li>Lance Fortnow, <a href="https://lance.fortnow.com/papers/files/pnp-cacm.pdf">«The Status of the P versus NP Problem»</a>, Communications of the ACM, 2009.</li>
<li>William Gasarch, <a href="https://www.cs.umd.edu/users/gasarch/BLOGPAPERS/pollpaper3.pdf">«The Third P=?NP Poll»</a>, SIGACT News, 2019.</li>
<li>Gerhard Woeginger, <a href="https://wscor.win.tue.nl/woeginger/P-versus-NP.htm">The P-versus-NP page</a>.</li>
<li>Richard Lipton, <a href="https://rjlipton.com/2010/08/12/fatal-flaws-in-deolalikars-proof/">«Fatal Flaws in Deolalikar's Proof?»</a>, 2010.</li>
<li>Wikipedia, <a href="https://en.wikipedia.org/wiki/P_versus_NP_problem">P versus NP problem</a>, <a href="https://en.wikipedia.org/wiki/Cook%E2%80%93Levin_theorem">Cook–Levin theorem</a>, <a href="https://en.wikipedia.org/wiki/Karp%27s_21_NP-complete_problems">Karp's 21 NP-complete problems</a> y <a href="https://en.wikipedia.org/wiki/Mathematics_of_Sudoku">Mathematics of Sudoku</a>.</li>
</ul>
</section>
