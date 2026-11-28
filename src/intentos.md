---
layout: articulo.njk
permalink: /intentos/
titulo: "Intentos de demostrar P vs NP: los famosos y por qué fallaron"
miga: "Intentos de demostración"
descripcion: "Más de cien demostraciones fallidas de P vs NP, el caso Deolalikar de 2010 y las tres barreras que explican por qué es tan difícil resolverlo."
sello: "Sucesos"
titular: "«Ya lo tengo»: demostraciones que duraron menos que la euforia"
entradilla: "Crónica de gente muy lista equivocándose en público. Más de cien veces."
revisado: 2026-11-28
siguiente:
  url: /ia/
  texto: "Cumbre de emergencia: las IA intentan resolverlo"
---

Cada cierto tiempo alguien anuncia que ha resuelto P vs NP. Hay nervios, hay titulares y hay un PDF. A los pocos días, otra persona encuentra el fallo en la página 37. Fin de la fiesta.

## El hombre que llevaba la cuenta

El matemático Gerhard Woeginger mantuvo durante años una página web con una lista de todas las supuestas demostraciones que iban apareciendo. Un registro de bajas, por orden de llegada.

<p class="cifra"><b>116</b><span>demostraciones recogió entre 1986 y 2016. Unas 60 decían que P = NP. Unas 50, que P ≠ NP. El resto, cosas más raras.</span></p>

Fíjate en el detalle: las dos mitades no pueden tener razón a la vez. Con solo mirar la lista ya sabes que, como mínimo, medio centenar de genios se equivocaron. La cifra real es más sencilla de recordar: todos.

## Agosto de 2010: el verano en que casi

El caso más sonado fue el de Vinay Deolalikar, un investigador de los laboratorios de HP. En agosto de 2010 hizo circular un trabajo que aseguraba demostrar que P {% neq %} NP. No era un aficionado ni un chalado: era un científico serio, con una idea elaborada.

Internet se volvió loco. Los mejores especialistas del mundo dejaron lo que estaban haciendo y se pusieron a leerlo en público, en blogs y en una página compartida. Pocas veces un trabajo científico se ha revisado tan deprisa y con tanto público mirando.

<div class="alarma">
<span class="etiqueta">Apuestas</span>
<h3>200.000 dólares a que estaba mal</h3>
<p>El informático Scott Aaronson se jugó públicamente 200.000 dólares de su bolsillo a que la demostración no aguantaría. No tuvo que pagar. En cuestión de días, varios expertos señalaron errores de fondo y el consenso fue que, tal como estaba, la demostración no funcionaba.</p>
</div>

Nunca llegó a publicarse en una revista. Pero dejó una lección curiosa: el mundo de las matemáticas, cuando quiere, lee muy deprisa.

## Por qué fallan todos: las tres barreras

Lo más interesante no son los fracasos, sino que los matemáticos han conseguido demostrar **por qué** fracasan. No saben resolver el problema, pero saben qué caminos no llevan a ninguna parte. Es como no encontrar las llaves, pero tener certificado notarial de que no están en el salón.

### Primera barrera: el truco de la máquina mágica (1975)

Muchas técnicas clásicas funcionan igual si a todos los ordenadores les regalas una máquina mágica que responde ciertas preguntas al instante. El problema es que existen máquinas mágicas con las que P = NP y otras con las que P {% neq %} NP. Una técnica a la que le da igual la máquina no puede decidir quién gana.

### Segunda barrera: las demostraciones «naturales» (1994)

Hay toda una familia de estrategias, las más intuitivas, que tienen un defecto ridículo: si funcionaran para demostrar que P {% neq %} NP, servirían también para romper la criptografía que esa misma demostración pretendía declarar segura. La demostración se muerde la cola.

### Tercera barrera: la versión ampliada (2008)

Cuando alguien encontró técnicas que saltaban la primera barrera, dos investigadores demostraron que esas tampoco bastaban. Mismo muro, un poco más alto.

<p class="grito">Resumen: sabemos con todo rigor que <em>casi todo lo que se nos ocurre</em> no sirve.</p>

## Cómo saber si tu demostración está mal

Guía rápida para el aficionado con una idea genial:

- **Ocupa menos de diez páginas.** Está mal.
- **Usa solo matemáticas del instituto.** Está mal.
- **Resuelve de paso otros dos problemas famosos.** Está mal, y además deberías descansar.
- **El programa funciona con los veinte ejemplos que has probado.** Enhorabuena, has resuelto veinte ejemplos.
- **Nadie quiere leerla porque «el sistema te tiene miedo».** Está mal.

<section class="erratas">
<h2>Fe de erratas <small>Lo anterior, con nombres y fechas</small></h2>
<ul>
<li><strong>La página de Woeginger</strong> («The P-versus-NP page») tiene 116 entradas numeradas, de 1986 a septiembre de 2016. Gerhard Woeginger murió el 1 de abril de 2022.</li>
<li><strong>Deolalikar</strong> difundió su trabajo a principios de agosto de 2010. Neil Immerman, entre otros, señaló errores en la parte de teoría de modelos finitos; Terence Tao y Ryan Williams, entre otros, objetaron la otra mitad del argumento. La discusión se desarrolló sobre todo en el blog de Richard Lipton.</li>
<li><strong>Relativización:</strong> Baker, Gill y Solovay, 1975. Existen oráculos A y B tales que P = NP relativo a A y P ≠ NP relativo a B.</li>
<li><strong>Demostraciones naturales:</strong> Razborov y Rudich, presentado en 1994 y publicado en revista en 1997; Premio Gödel en 2007. La barrera depende de que existan funciones pseudoaleatorias, algo que se cree cierto.</li>
<li><strong>Algebrización:</strong> Aaronson y Wigderson, 2008.</li>
<li><strong>La lista de «cómo saber si está mal»</strong> es una broma, no un criterio matemático.</li>
<li><strong>Siguen apareciendo</strong> supuestas demostraciones autopublicadas. Ninguna ha sido aceptada.</li>
</ul>
</section>

<section class="fuentes">
<h2>Fuentes</h2>
<ul>
<li>Gerhard Woeginger, <a href="https://wscor.win.tue.nl/woeginger/P-versus-NP.htm">The P-versus-NP page</a>.</li>
<li>Richard Lipton, <a href="https://rjlipton.com/2010/08/12/fatal-flaws-in-deolalikars-proof/">«Fatal Flaws in Deolalikar's Proof?»</a>, 12 de agosto de 2010.</li>
<li>Scott Aaronson, <a href="https://scottaaronson.blog/?p=458">entrada de su blog sobre la demostración de Deolalikar</a>, agosto de 2010.</li>
<li>Wikipedia, <a href="https://en.wikipedia.org/wiki/Natural_proof">Natural proof</a> y <a href="https://en.wikipedia.org/wiki/P_versus_NP_problem">P versus NP problem</a>.</li>
<li>Lance Fortnow, <a href="https://lance.fortnow.com/papers/files/pnp-cacm.pdf">«The Status of the P versus NP Problem»</a>, Communications of the ACM, 2009.</li>
</ul>
</section>
