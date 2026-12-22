---
hide:
  - navigation
---

# Guía didáctica

## Presentación

El Módulo Profesional de **Programación (`0485`)** constituye la base algorítmica y de desarrollo de software de **1.º de DAW y DAM**. A través de **Java 25 LTS** el alumnado aprende a construir programas estructurados y orientados a objetos limpios, depurar y probar su código, gestionar entrada/salida de ficheros NIO.2 e interfaces gráficas, dominar colecciones, genéricos, expresiones regulares y XML, aplicar herencia y polimorfismo avanzado, y persistir información tanto en bases de datos orientadas a objetos (**ObjectDB / JPA**) como en bases de datos relacionales (**JDBC sobre PostgreSQL / MariaDB**).

## Características del módulo profesional

| Característica | Detalle |
| :--- | :--- |
| **Código oficial** | `0485` — Programación |
| **Normativa de referencia** | Real Decreto 686/2010 (DAW) · Real Decreto 450/2010 (DAM) · Real Decreto 500/2024 · Orden 60/2012 (CV) |
| **Duración curricular** | 256 horas en el currículo de la Comunitat Valenciana (14 créditos ECTS) |
| **Distribución semanal** | 8 sesiones de 55 minutos en 1.º curso |
| **Unidades de competencia asociadas** | *UC0226_3* y *UC0491_3 — Desarrollar elementos software en el entorno servidor / propósito general* |

## Metodología y entregas

El aprendizaje combina explicación conceptual con resolución intensiva de problemas en **OpenJDK 25 LTS**, **IntelliJ IDEA / VS Code**, **Maven** y pruebas unitarias con **JUnit 5**, haciendo énfasis en la legibilidad, encapsulación, manejo correcto de excepciones y control de versiones en Git.

!!! info "Gestión de entregas, plazos y avisos de grupo"
    Las entregas evaluables, plazos concretos, pruebas y avisos específicos de cada grupo se gestionan a través de **Aules**.

## Contenidos del módulo profesional

| Unidad | Título | RA asociado | Peso del RA | Boletín |
| :---: | :--- | :---: | :---: | :---: |
| **UD1** | [Estructura de un programa, tipos y operadores](../temario/ud01/index.md) | [RA1](resultados-aprendizaje/ra1.md) | 8 % | [Boletín UD1](../ejercicios/ud01.md) |
| **UD2** | [Fundamentos de POO y uso de objetos](../temario/ud02/index.md) | [RA2](resultados-aprendizaje/ra2.md) | 10 % | [Boletín UD2](../ejercicios/ud02.md) |
| **UD3** | [Estructuras de control y excepciones](../temario/ud03/index.md) | [RA3](resultados-aprendizaje/ra3.md) | 12 % | [Boletín UD3](../ejercicios/ud03.md) |
| **UD4** | [Desarrollo de clases, encapsulación e interfaces](../temario/ud04/index.md) | [RA4](resultados-aprendizaje/ra4.md) | 14 % | [Boletín UD4](../ejercicios/ud04.md) |
| **UD5** | [Entrada/salida, ficheros NIO.2 e interfaces gráficas](../temario/ud05/index.md) | [RA5](resultados-aprendizaje/ra5.md) | 10 % | [Boletín UD5](../ejercicios/ud05.md) |
| **UD6** | [Arrays, colecciones, genéricos, regex y XML](../temario/ud06/index.md) | [RA6](resultados-aprendizaje/ra6.md) | 12 % | [Boletín UD6](../ejercicios/ud06.md) |
| **UD7** | [Herencia, polimorfismo y clases selladas](../temario/ud07/index.md) | [RA7](resultados-aprendizaje/ra7.md) | 12 % | [Boletín UD7](../ejercicios/ud07.md) |
| **UD8** | [Persistencia en bases de datos orientadas a objetos](../temario/ud08/index.md) | [RA8](resultados-aprendizaje/ra8.md) | 10 % | [Boletín UD8](../ejercicios/ud08.md) |
| **UD9** | [Bases de datos relacionales con JDBC](../temario/ud09/index.md) | [RA9](resultados-aprendizaje/ra9.md) | 12 % | [Boletín UD9](../ejercicios/ud09.md) |

## Contenidos mínimos

| Unidad / RA | Contenidos mínimos exigibles |
| :---: | :--- |
| **UD1 · [RA1](resultados-aprendizaje/ra1.md)** *(8 %)* | Crear proyectos Java 25 en el IDE, distinguir variables, constantes, literales, operadores, conversiones de tipo implícitas/explícitas y comentar código. |
| **UD2 · [RA2](resultados-aprendizaje/ra2.md)** *(10 %)* | Instanciar objetos de clases estándar de la API de Java, invocar métodos de instancia y estáticos, pasar parámetros, usar constructores e importar librerías. |
| **UD3 · [RA3](resultados-aprendizaje/ra3.md)** *(12 %)* | Aplicar selección (`if`/`switch` moderno), bucles (`for`/`while`/`do-while`), saltos controlados, gestión de excepciones (`try-catch-finally`, `throw`) y depuración paso a paso. |
| **UD4 · [RA4](resultados-aprendizaje/ra4.md)** *(14 %)* | Diseñar clases propias encapsuladas, constructores, `records`, miembros `static`, interfaces, paquetes y librerías reutilizables. |
| **UD5 · [RA5](resultados-aprendizaje/ra5.md)** *(10 %)* | Operar entrada/salida formateada por consola, gestionar ficheros de texto, binarios y rutas con `java.nio.file` (`try-with-resources`), y construir GUIs con controladores de eventos. |
| **UD6 · [RA6](resultados-aprendizaje/ra6.md)** *(12 %)* | Manipular arrays uni/multidimensionales, `List`/`Set`/`Map`, iteradores y Streams, clases/métodos genéricos, expresiones regulares (`Pattern`/`Matcher`) y lectura/escritura XML (DOM/StAX). |
| **UD7 · [RA7](resultados-aprendizaje/ra7.md)** *(12 %)* | Diseñar jerarquías con herencia, composición, `abstract`/`final`/`sealed`, constructores `super(...)`, sobreescritura `@Override`, polimorfismo con *pattern matching* y documentación Javadoc. |
| **UD8 · [RA8](resultados-aprendizaje/ra8.md)** *(10 %)* | Instalar y configurar una BDOO (**ObjectDB** con API estándar JPA / JPQL), persistir grafos de objetos compuestos/colecciones y realizar CRUD completo. |
| **UD9 · [RA9](resultados-aprendizaje/ra9.md)** *(12 %)* | Conectar Java 25 con PostgreSQL/MariaDB mediante **JDBC** (`DataSource`/`DriverManager`), ejecutar CRUD parametrizado (`PreparedStatement`), transacciones ACID y patrón DAO. |

## Bibliografía recomendada

| Portada | Título | Autor/es | Editorial | Año | ISBN |
| :---: | :--- | :--- | :--- | :---: | :--- |
| [![Portada Programación](../assets/bibliografia/dorrego-2024.svg){ .book-cover-thumb }](../recursos/bibliografia/dorrego-2024.md) | [**Programación (contenido actualizado)**](../recursos/bibliografia/dorrego-2024.md) | Mario Dorrego Martín | Editorial Síntesis | 2024 | `978-84-1357-365-6` |
| [![Portada Programación Paraninfo](../assets/bibliografia/jimenez-2021.svg){ .book-cover-thumb }](../recursos/bibliografia/jimenez-2021.md) | [**Programación**](../recursos/bibliografia/jimenez-2021.md) | Alfonso Jiménez · Francisco M. Pérez | Ediciones Paraninfo | 2021 | `978-84-283-4286-5` |
| [![Portada Core Java Vol I](../assets/bibliografia/horstmann-2024.svg){ .book-cover-thumb }](../recursos/bibliografia/horstmann-2024.md) | [**Core Java, Volume I (13.ª ed.)**](../recursos/bibliografia/horstmann-2024.md) | Cay S. Horstmann | Pearson / Oracle Press | 2024 | `978-0-13-532837-8` |
| [![Portada Effective Java](../assets/bibliografia/bloch-2018.svg){ .book-cover-thumb }](../recursos/bibliografia/bloch-2018.md) | [**Effective Java (3.ª ed.)**](../recursos/bibliografia/bloch-2018.md) | Joshua Bloch | Addison-Wesley | 2018 | `978-0-13-468599-1` |

## Evaluación

### Resultados de aprendizaje

| RA | Resultado de aprendizaje | Unidad | Peso en el módulo |
| :---: | :--- | :---: | :---: |
| [**RA1**](resultados-aprendizaje/ra1.md) | [Reconoce la estructura de un programa informático, identificando y relacionando los elementos propios del lenguaje de programación utilizado.](resultados-aprendizaje/ra1.md) | [UD1](../temario/ud01/index.md) | **8 %** |
| [**RA2**](resultados-aprendizaje/ra2.md) | [Escribe y prueba programas sencillos, reconociendo y aplicando los fundamentos de la programación orientada a objetos.](resultados-aprendizaje/ra2.md) | [UD2](../temario/ud02/index.md) | **10 %** |
| [**RA3**](resultados-aprendizaje/ra3.md) | [Escribe y depura código, analizando y utilizando las estructuras de control del lenguaje.](resultados-aprendizaje/ra3.md) | [UD3](../temario/ud03/index.md) | **12 %** |
| [**RA4**](resultados-aprendizaje/ra4.md) | [Desarrolla programas organizados en clases analizando y aplicando los principios de la programación orientada a objetos.](resultados-aprendizaje/ra4.md) | [UD4](../temario/ud04/index.md) | **14 %** |
| [**RA5**](resultados-aprendizaje/ra5.md) | [Realiza operaciones de entrada y salida de información, utilizando procedimientos específicos del lenguaje y librerías de clases.](resultados-aprendizaje/ra5.md) | [UD5](../temario/ud05/index.md) | **10 %** |
| [**RA6**](resultados-aprendizaje/ra6.md) | [Escribe programas que manipulen información, seleccionando y utilizando tipos avanzados de datos.](resultados-aprendizaje/ra6.md) | [UD6](../temario/ud06/index.md) | **12 %** |
| [**RA7**](resultados-aprendizaje/ra7.md) | [Desarrolla programas, aplicando características avanzadas de los lenguajes orientados a objetos y del entorno de programación.](resultados-aprendizaje/ra7.md) | [UD7](../temario/ud07/index.md) | **12 %** |
| [**RA8**](resultados-aprendizaje/ra8.md) | [Utiliza bases de datos orientadas a objetos, analizando sus características y aplicando técnicas para mantener la persistencia de la información.](resultados-aprendizaje/ra8.md) | [UD8](../temario/ud08/index.md) | **10 %** |
| [**RA9**](resultados-aprendizaje/ra9.md) | [Gestiona información almacenada en bases de datos relacionales manteniendo la integridad y la consistencia de los datos.](resultados-aprendizaje/ra9.md) | [UD9](../temario/ud09/index.md) | **12 %** |
| **Total** | **9 resultados de aprendizaje** | **9 UDs** | **100 %** |

### Criterios de evaluación

Utiliza el filtro por **RA** o el buscador para consultar los **75 criterios de evaluación** oficiales (`RD 686/2010`).

<div class="ce-filter-widget" data-ce-filter-widget>
  <div class="ce-filter-controls">
    <div class="ce-filter-pills" role="group" aria-label="Filtrar criterios por Resultado de Aprendizaje">
      <button type="button" class="ce-pill is-active" data-ra="ALL" aria-pressed="true">Todos (75)</button>
      <button type="button" class="ce-pill" data-ra="RA1" aria-pressed="false">RA1 (8 %)</button>
      <button type="button" class="ce-pill" data-ra="RA2" aria-pressed="false">RA2 (10 %)</button>
      <button type="button" class="ce-pill" data-ra="RA3" aria-pressed="false">RA3 (12 %)</button>
      <button type="button" class="ce-pill" data-ra="RA4" aria-pressed="false">RA4 (14 %)</button>
      <button type="button" class="ce-pill" data-ra="RA5" aria-pressed="false">RA5 (10 %)</button>
      <button type="button" class="ce-pill" data-ra="RA6" aria-pressed="false">RA6 (12 %)</button>
      <button type="button" class="ce-pill" data-ra="RA7" aria-pressed="false">RA7 (12 %)</button>
      <button type="button" class="ce-pill" data-ra="RA8" aria-pressed="false">RA8 (10 %)</button>
      <button type="button" class="ce-pill" data-ra="RA9" aria-pressed="false">RA9 (12 %)</button>
    </div>
    <div class="ce-filter-row">
      <input type="search" class="ce-search-input" placeholder="Buscar por código (ej. CE6f) o palabra clave..." aria-label="Buscar criterio de evaluación" />
      <div class="ce-summary" aria-live="polite">
        <span class="ce-badge">Criterios: <strong data-ce-count>75</strong></span>
        <span class="ce-badge">Peso en RA: <strong data-ce-ra-sum>—</strong></span>
        <span class="ce-badge">Peso global: <strong data-ce-global-sum>100,00 %</strong></span>
      </div>
    </div>
  </div>
  <div class="ce-ra-banner" hidden></div>
  <div class="ce-table-wrap">
    <table class="ce-table">
      <thead>
        <tr>
          <th>RA</th>
          <th>Código</th>
          <th>Criterio de evaluación</th>
          <th class="num">Peso en RA</th>
          <th class="num">Peso global</th>
        </tr>
      </thead>
      <tbody>
        <tr data-ra="RA1" data-peso-ra="12.00" data-peso-global="0.96"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1a</td><td>Se han identificado los bloques que componen la estructura de un programa informático.</td><td class="num">12 %</td><td class="num">0,96 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="10.00" data-peso-global="0.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1b</td><td>Se han creado proyectos de desarrollo de aplicaciones.</td><td class="num">10 %</td><td class="num">0,80 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="10.00" data-peso-global="0.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1c</td><td>Se han utilizado entornos integrados de desarrollo.</td><td class="num">10 %</td><td class="num">0,80 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="12.00" data-peso-global="0.96"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1d</td><td>Se han identificado los distintos tipos de variables y la utilidad específica de cada uno.</td><td class="num">12 %</td><td class="num">0,96 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="14.00" data-peso-global="1.12"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1e</td><td>Se ha modificado el código de un programa para crear y utilizar variables.</td><td class="num">14 %</td><td class="num">1,12 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="10.00" data-peso-global="0.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1f</td><td>Se han creado y utilizado constantes y literales.</td><td class="num">10 %</td><td class="num">0,80 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="12.00" data-peso-global="0.96"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1g</td><td>Se han clasificado, reconocido y utilizado en expresiones los operadores del lenguaje.</td><td class="num">12 %</td><td class="num">0,96 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="12.00" data-peso-global="0.96"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1h</td><td>Se ha comprobado el funcionamiento de las conversiones de tipo explícitas e implícitas.</td><td class="num">12 %</td><td class="num">0,96 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="8.00" data-peso-global="0.64"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1i</td><td>Se han introducido comentarios en el código.</td><td class="num">8 %</td><td class="num">0,64 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="12.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2a</td><td>Se han identificado los fundamentos de la programación orientada a objetos.</td><td class="num">12 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="12.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2b</td><td>Se han escrito programas simples.</td><td class="num">12 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="12.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2c</td><td>Se han instanciado objetos a partir de clases predefinidas.</td><td class="num">12 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="12.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2d</td><td>Se han utilizado métodos y propiedades de los objetos.</td><td class="num">12 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="10.00" data-peso-global="1.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2e</td><td>Se han escrito llamadas a métodos estáticos.</td><td class="num">10 %</td><td class="num">1,00 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="12.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2f</td><td>Se han utilizado parámetros en la llamada a métodos.</td><td class="num">12 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="10.00" data-peso-global="1.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2g</td><td>Se han incorporado y utilizado librerías de objetos.</td><td class="num">10 %</td><td class="num">1,00 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="10.00" data-peso-global="1.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2h</td><td>Se han utilizado constructores.</td><td class="num">10 %</td><td class="num">1,00 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="10.00" data-peso-global="1.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2i</td><td>Se ha utilizado el entorno integrado de desarrollo en la creación y compilación de programas simples.</td><td class="num">10 %</td><td class="num">1,00 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="16.00" data-peso-global="1.92"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3a</td><td>Se ha escrito y probado código que haga uso de estructuras de selección.</td><td class="num">16 %</td><td class="num">1,92 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="18.00" data-peso-global="2.16"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3b</td><td>Se han utilizado estructuras de repetición.</td><td class="num">18 %</td><td class="num">2,16 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="10.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3c</td><td>Se han reconocido las posibilidades de las sentencias de salto.</td><td class="num">10 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="18.00" data-peso-global="2.16"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3d</td><td>Se ha escrito código utilizando control de excepciones.</td><td class="num">18 %</td><td class="num">2,16 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="16.00" data-peso-global="1.92"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3e</td><td>Se han creado programas ejecutables utilizando diferentes estructuras de control.</td><td class="num">16 %</td><td class="num">1,92 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="12.00" data-peso-global="1.44"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3f</td><td>Se han probado y depurado los programas.</td><td class="num">12 %</td><td class="num">1,44 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="10.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3g</td><td>Se ha comentado y documentado el código.</td><td class="num">10 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="8.00" data-peso-global="1.12"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4a</td><td>Se ha reconocido la sintaxis, estructura y componentes típicos de una clase.</td><td class="num">8 %</td><td class="num">1,12 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="12.00" data-peso-global="1.68"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4b</td><td>Se han definido clases.</td><td class="num">12 %</td><td class="num">1,68 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="12.00" data-peso-global="1.68"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4c</td><td>Se han definido propiedades y métodos.</td><td class="num">12 %</td><td class="num">1,68 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="10.00" data-peso-global="1.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4d</td><td>Se han creado constructores.</td><td class="num">10 %</td><td class="num">1,40 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="10.00" data-peso-global="1.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4e</td><td>Se han desarrollado programas que instancien y utilicen objetos de las clases creadas anteriormente.</td><td class="num">10 %</td><td class="num">1,40 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="10.00" data-peso-global="1.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4f</td><td>Se han utilizado mecanismos para controlar la visibilidad de las clases y de sus miembros.</td><td class="num">10 %</td><td class="num">1,40 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="10.00" data-peso-global="1.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4g</td><td>Se han definido y utilizado clases heredadas.</td><td class="num">10 %</td><td class="num">1,40 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="8.00" data-peso-global="1.12"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4h</td><td>Se han creado y utilizado métodos estáticos.</td><td class="num">8 %</td><td class="num">1,12 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="12.00" data-peso-global="1.68"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4i</td><td>Se han definido y utilizado interfaces.</td><td class="num">12 %</td><td class="num">1,68 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="8.00" data-peso-global="1.12"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4j</td><td>Se han creado y utilizado conjuntos y librerías de clases.</td><td class="num">8 %</td><td class="num">1,12 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="10.00" data-peso-global="1.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5a</td><td>Se ha utilizado la consola para realizar operaciones de entrada y salida de información.</td><td class="num">10 %</td><td class="num">1,00 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="10.00" data-peso-global="1.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5b</td><td>Se han aplicado formatos en la visualización de la información.</td><td class="num">10 %</td><td class="num">1,00 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="10.00" data-peso-global="1.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5c</td><td>Se han reconocido las posibilidades de entrada / salida del lenguaje y las librerías asociadas.</td><td class="num">10 %</td><td class="num">1,00 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="16.00" data-peso-global="1.60"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5d</td><td>Se han utilizado ficheros para almacenar y recuperar información.</td><td class="num">16 %</td><td class="num">1,60 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="16.00" data-peso-global="1.60"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5e</td><td>Se han creado programas que utilicen diversos métodos de acceso al contenido de los ficheros.</td><td class="num">16 %</td><td class="num">1,60 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="12.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5f</td><td>Se han utilizado las herramientas del entorno de desarrollo para crear interfaces gráficos de usuario simples.</td><td class="num">12 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="14.00" data-peso-global="1.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5g</td><td>Se han programado controladores de eventos.</td><td class="num">14 %</td><td class="num">1,40 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="12.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5h</td><td>Se han escrito programas que utilicen interfaces gráficos para la entrada y salida de información.</td><td class="num">12 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="12.00" data-peso-global="1.44"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6a</td><td>Se han escrito programas que utilicen arrays.</td><td class="num">12 %</td><td class="num">1,44 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="10.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6b</td><td>Se han reconocido las librerías de clases relacionadas con tipos de datos avanzados.</td><td class="num">10 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="12.00" data-peso-global="1.44"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6c</td><td>Se han utilizado listas para almacenar y procesar información.</td><td class="num">12 %</td><td class="num">1,44 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="10.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6d</td><td>Se han utilizado iteradores para recorrer los elementos de las listas.</td><td class="num">10 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="12.00" data-peso-global="1.44"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6e</td><td>Se han reconocido las características y ventajas de cada una de las colecciones de datos disponibles.</td><td class="num">12 %</td><td class="num">1,44 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="12.00" data-peso-global="1.44"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6f</td><td>Se han creado clases y métodos genéricos.</td><td class="num">12 %</td><td class="num">1,44 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="10.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6g</td><td>Se han utilizado expresiones regulares en la búsqueda de patrones en cadenas de texto.</td><td class="num">10 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="10.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6h</td><td>Se han identificado las clases relacionadas con el tratamiento de documentos XML.</td><td class="num">10 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="12.00" data-peso-global="1.44"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6i</td><td>Se han realizado programas que realicen manipulaciones sobre documentos XML.</td><td class="num">12 %</td><td class="num">1,44 %</td></tr>
        <tr data-ra="RA7" data-peso-ra="12.00" data-peso-global="1.44"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra7/">RA7</a></td><td class="ce-code">CE7a</td><td>Se han identificado los conceptos de herencia, superclase y subclase.</td><td class="num">12 %</td><td class="num">1,44 %</td></tr>
        <tr data-ra="RA7" data-peso-ra="12.00" data-peso-global="1.44"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra7/">RA7</a></td><td class="ce-code">CE7b</td><td>Se han utilizado modificadores para bloquear y forzar la herencia de clases y métodos.</td><td class="num">12 %</td><td class="num">1,44 %</td></tr>
        <tr data-ra="RA7" data-peso-ra="12.00" data-peso-global="1.44"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra7/">RA7</a></td><td class="ce-code">CE7c</td><td>Se ha reconocido la incidencia de los constructores en la herencia.</td><td class="num">12 %</td><td class="num">1,44 %</td></tr>
        <tr data-ra="RA7" data-peso-ra="14.00" data-peso-global="1.68"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra7/">RA7</a></td><td class="ce-code">CE7d</td><td>Se han creado clases heredadas que sobrescriban la implementación de métodos de la superclase.</td><td class="num">14 %</td><td class="num">1,68 %</td></tr>
        <tr data-ra="RA7" data-peso-ra="14.00" data-peso-global="1.68"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra7/">RA7</a></td><td class="ce-code">CE7e</td><td>Se han diseñado y aplicado jerarquías de clases.</td><td class="num">14 %</td><td class="num">1,68 %</td></tr>
        <tr data-ra="RA7" data-peso-ra="12.00" data-peso-global="1.44"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra7/">RA7</a></td><td class="ce-code">CE7f</td><td>Se han probado y depurado las jerarquías de clases.</td><td class="num">12 %</td><td class="num">1,44 %</td></tr>
        <tr data-ra="RA7" data-peso-ra="14.00" data-peso-global="1.68"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra7/">RA7</a></td><td class="ce-code">CE7g</td><td>Se han realizado programas que implementen y utilicen jerarquías de clases.</td><td class="num">14 %</td><td class="num">1,68 %</td></tr>
        <tr data-ra="RA7" data-peso-ra="10.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra7/">RA7</a></td><td class="ce-code">CE7h</td><td>Se ha comentado y documentado el código.</td><td class="num">10 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA8" data-peso-ra="12.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra8/">RA8</a></td><td class="ce-code">CE8a</td><td>Se han identificado las características de las bases de datos orientadas a objetos.</td><td class="num">12 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA8" data-peso-ra="10.00" data-peso-global="1.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra8/">RA8</a></td><td class="ce-code">CE8b</td><td>Se ha analizado su aplicación en el desarrollo de aplicaciones mediante lenguajes orientados a objetos.</td><td class="num">10 %</td><td class="num">1,00 %</td></tr>
        <tr data-ra="RA8" data-peso-ra="10.00" data-peso-global="1.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra8/">RA8</a></td><td class="ce-code">CE8c</td><td>Se han instalado sistemas gestores de bases de datos orientados a objetos.</td><td class="num">10 %</td><td class="num">1,00 %</td></tr>
        <tr data-ra="RA8" data-peso-ra="12.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra8/">RA8</a></td><td class="ce-code">CE8d</td><td>Se han clasificado y analizado los distintos métodos soportados por los sistemas gestores para la gestión de la información almacenada.</td><td class="num">12 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA8" data-peso-ra="12.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra8/">RA8</a></td><td class="ce-code">CE8e</td><td>Se han creado bases de datos y las estructuras necesarias para el almacenamiento de objetos.</td><td class="num">12 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA8" data-peso-ra="14.00" data-peso-global="1.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra8/">RA8</a></td><td class="ce-code">CE8f</td><td>Se han programado aplicaciones que almacenen objetos en las bases de datos creadas.</td><td class="num">14 %</td><td class="num">1,40 %</td></tr>
        <tr data-ra="RA8" data-peso-ra="16.00" data-peso-global="1.60"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra8/">RA8</a></td><td class="ce-code">CE8g</td><td>Se han realizado programas para recuperar, actualizar y eliminar objetos de las bases de datos.</td><td class="num">16 %</td><td class="num">1,60 %</td></tr>
        <tr data-ra="RA8" data-peso-ra="14.00" data-peso-global="1.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra8/">RA8</a></td><td class="ce-code">CE8h</td><td>Se han realizado programas para almacenar y gestionar tipos de datos estructurados, compuestos y relacionados.</td><td class="num">14 %</td><td class="num">1,40 %</td></tr>
        <tr data-ra="RA9" data-peso-ra="12.00" data-peso-global="1.44"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra9/">RA9</a></td><td class="ce-code">CE9a</td><td>Se han identificado las características y métodos de acceso a sistemas gestores de bases de datos relacionales.</td><td class="num">12 %</td><td class="num">1,44 %</td></tr>
        <tr data-ra="RA9" data-peso-ra="14.00" data-peso-global="1.68"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra9/">RA9</a></td><td class="ce-code">CE9b</td><td>Se han programado conexiones con bases de datos.</td><td class="num">14 %</td><td class="num">1,68 %</td></tr>
        <tr data-ra="RA9" data-peso-ra="14.00" data-peso-global="1.68"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra9/">RA9</a></td><td class="ce-code">CE9c</td><td>Se ha escrito código para almacenar información en bases de datos.</td><td class="num">14 %</td><td class="num">1,68 %</td></tr>
        <tr data-ra="RA9" data-peso-ra="14.00" data-peso-global="1.68"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra9/">RA9</a></td><td class="ce-code">CE9d</td><td>Se han creado programas para recuperar y mostrar información almacenada en bases de datos.</td><td class="num">14 %</td><td class="num">1,68 %</td></tr>
        <tr data-ra="RA9" data-peso-ra="14.00" data-peso-global="1.68"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra9/">RA9</a></td><td class="ce-code">CE9e</td><td>Se han efectuado borrados y modificaciones sobre la información almacenada.</td><td class="num">14 %</td><td class="num">1,68 %</td></tr>
        <tr data-ra="RA9" data-peso-ra="16.00" data-peso-global="1.92"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra9/">RA9</a></td><td class="ce-code">CE9f</td><td>Se han creado aplicaciones que ejecuten consultas sobre bases de datos.</td><td class="num">16 %</td><td class="num">1,92 %</td></tr>
        <tr data-ra="RA9" data-peso-ra="16.00" data-peso-global="1.92"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra9/">RA9</a></td><td class="ce-code">CE9g</td><td>Se han creado aplicaciones para posibilitar la gestión de información presente en bases de datos relacionales.</td><td class="num">16 %</td><td class="num">1,92 %</td></tr>
        <tr class="ce-empty-row" hidden>
          <td colspan="5">No hay criterios de evaluación que coincidan con el filtro seleccionado.</td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <td colspan="3">Total visible</td>
          <td class="num" data-ce-foot-ra>—</td>
          <td class="num" data-ce-foot-global>100,00 %</td>
        </tr>
      </tfoot>
    </table>
  </div>
</div>

### Instrumentos de evaluación

| Instrumento | Descripción | Ficha |
| :--- | :--- | :---: |
| [**Pruebas objetivas**](instrumentos/pruebas-objetivas.md) | Exámenes prácticos de programación en Java 25 y cuestiones teóricas sobre POO, estructuras y persistencia | [Ver detalle](instrumentos/pruebas-objetivas.md) |
| [**Actividades entregables**](instrumentos/actividades-entregables.md) | Boletines prácticos, proyectos Maven con JUnit 5 y aplicaciones de consola/GUI/BD entregados en Aules/GitHub | [Ver detalle](instrumentos/actividades-entregables.md) |
| [**Observación directa**](instrumentos/observacion-directa.md) | Seguimiento diario en el aula del uso del depurador, diseño limpio de clases y resolución autónoma de errores | [Ver detalle](instrumentos/observacion-directa.md) |
| [**Exposiciones y defensa**](instrumentos/exposiciones.md) | Defensa técnica oral y demostración en vivo del código, pruebas unitarias y arquitectura de clases diseñada | [Ver detalle](instrumentos/exposiciones.md) |

## Contacto del profesor

| Campo | Información |
| :--- | :--- |
| **Docente** | Miguel Ángel Tomás Amat |
| **Centro** | IES Poeta Paco Mollà (Petrer) |
| **Correo electrónico** | `migueltomas.informatica@iespacomolla.es` |
| **GitHub** | [github.com/migueltomasamat](https://github.com/migueltomasamat) |
| **Tutorías y avisos de grupo** | Consultar horarios y convocatorias actualizadas en **Aules** |
