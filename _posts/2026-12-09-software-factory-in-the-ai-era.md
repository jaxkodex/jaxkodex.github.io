---
layout: post
title: "Software factories en la era de la IA"
subtitle: "Si todo lo que haces es escribir prompts, algo va mal."
summary: "En los últimos dos meses he estado usando mi workflow para tener una pequeña fábrica de software a mi disposición y los resultados realmente me han sorprendido. Es importante hacer previamente la investigación y definición correspondiente; pero si se cumple correcgtamente con esto,; un agente autónomo puede constrir y verificar lo que se le pida. No es perfectos y algunos detalles aún necesitan ser revisados, pero loq eu tomaba construir una funcionalidad de calidad en un par de semanas ahora toma un par de horas."
lang: es
image: /assets/images/2026-12-09/feature-review-workflow.png
categories:
  - fabrica-de-software
  - ai
  - opinión
---

# Qué es una fábrica de software

No siento que este tema sea muy popular en Youtube u otros sitios. Pero sí he visto las declaraciones que dicen dejar correr a Claude for 5 horas y muestran un sistema medio hecho. Leer esto da un poco de miedo y te deja pensando, realmente será posible? Puedo dejar que un agente haga todo sin tener nada de control?

Hace un par de meses decidí probar qué tan cierto es esto. Lo que ahora se conoce como una fábrica de software, por cómo lo entiendo, es un workflow (o un conjunto de), que controlan el ciclo de desarrollo del software desde inicio a fin. Este flujo puede abrir PRs automáticamente y mergearlas. Cómo se ve un workflow probablemente dependerá en qué nivel de control quisieras tener.

# El setup

Para comenzar, le pedí a Claude que me configure una, no creo que sea difícil ¿cierto? ya había construído un par de workflows así que tener uno que escriba código sería una cosa fácil. Me equivoqué.

Comencé a probar el workflow en un projecto nuevo. No creo que esto influya much, exceptio por el nivel que quisiera dar al agente en un projecto que ya tenga tiempo en produción. La arquitectura del proyecto era simple, un servicio backend con una web app SPA y Postgres. Todo en railway.

Hasta este momento mi día a día con AI era hacer cambios en repos independientes, uno a uno; y si me sentía arriesgado, podría iniciar el agente apuntando a varios servicios pero siempre manteniendo una separación entre el backend y el frontend. Todo cambio en el frontend probablemente tendría primero los diseños, y luego iría al proyecto y realizaría los cambios. Obviamente esto era un proceso lento.

En el espíritu del experimento quería cambiar la forma de construír estos proyectos. Ya no quería que mi agente solo vea un repositorio a la vez. Pero quería que vaya y me construya toda la funcionalidad. Desde el backend, el front end, los cambios de la landing page y la infra que soporta todo.


# Al inicio todo parecía muy fácil, pero fue frustrante

Pasó una semana, y tenía una demo. No me puedo quejar. Pero no era más que eso, una demo que no pondría a producción. Sentía que los diseños no era consistentes y que la lógica funcionaba pero por pedazos. Tampoco tenía los contoles suficientes en el código que terminé con código duplicado por todos lados.

Hasta este momento sentía que la IA no podrá reemplazar a un equipo, simplemente no se sabe organizar, o sí? Comencé a ver qué cosas creía que había dejado muy laxo. Comencé con una lista corta:

1. Cada token que uso debe ser productivo

Me di cuenta que mis agentes habían escrito varios archivos largos. Creo que en algún momento tuve ficheros con más de 1000 líneas de código con un montón de funciones no relacionadas entre si. Técnicamente este no es un problema, el modelo funcionaba y podía leer archivos grandes; pero si veía cómo el consumo de mis tokens se incrementaba, me quedaba sin horas de uso en mis subscripciones por que mis agentes estaban leyendo código que no necesitaban.

2. Mis agentes deberían poder verificar 'visualmente' los diseños

Probablemente uno de mis principales problas al inicio fue no configurar playwright. Incluso cuando tenía diseños hechos, el agente simplemente no lo creaba como quería. Al parecer mis agentes intentaban configurar CSS para que "cumpla" con la definición en el diseño (i.e. el diseño dice que el padding es 20px, y es 20px), pero no tomaba en cuenta que el componente interactúa con otros que pueden influenciar estos valores.

Luego de implementar playwright y de permitir al agente que compare el código que realmente era renderizado con la definición del diseño, este tipo de problemas disminuyó dramáticamente. Los agentes aún se olvidan de ciertos detalles aquí y allá pero ahora pueden solucionar el problema rápidamente y ya no tengo que pedirles que revisen el mismo diseño 4 veces seguidas.

3. Debo tener diseño detallado y *completo*

Especialemente al inicio, mi proyecto tenía diseños de las pantallas "principales". Obviamente si algún detalle, debería ser fácil completar detalles pequeños cierto? Pues al parecer no, resulta que el agente que escribía el código no leía las reglas de diseño cuándo construía, y como mi flujo es completamente automatizado, decidía tomar el camino más corto y "terminar" su trabajo; después de todo "funciona".

4. Los test deben ser relevantes y eficientes

Esto fue uno de los problemas más frustrantes. Por qué el agente se enseñaba en crear tests de integración. Los agentes habían creado tests de integración para absolutamente todo. Por alguna razón pensé que el LLM podría decidir cuándo escribir un test integración o no, cierto? Después de todo, ellos saben la diferencia.

Al final tuve que pasar un par de días eliminando o migrando tests de integración a unit tests. Incluso ahora creo que esta es la parte que necesita más trabajo en mi workflow.

# Where to next

Ahora que el workflow funciona y lo he probado en un par de proyectos, siento que es el momento de crear más proyectos más rápido. Esta es la única forma de probar los límites de un flujo totalmente automatizado.

# One last thing

Si de curiosidad te preguntas cómo se ve el workflow, aquí está:

![Workflow view](/assets/images/2026-12-09/feature-review-workflow.png)

La base con la que comencé es público en [github](https://github.com/jaxkodex/para-cmd/), aún que hay un tiempo entre que lo pruebo en mis proyectos y actualizo el workflow público.

Some skills you should look at:
-  [Grill me](https://github.com/mattpocock/skills/tree/main/skills/productivity/grill-me)
- [Impeccable](https://impeccable.style/)

By the way I wish AI would've translated this.