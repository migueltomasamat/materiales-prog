---
hide:
  - navigation
---

# UD1 · Estructura de un programa, tipos y operadores

## Objetivos y criterios de evaluación

Esta unidad cubre el **[RA1](../../guia/resultados-aprendizaje/ra1.md)** (*Reconoce la estructura de un programa informático, identificando y relacionando los elementos propios del lenguaje de programación utilizado*, **8 %** del módulo) y sus criterios `CE1a`–`CE1i`. Aprenderás a crear proyectos en **Java 25 LTS** dentro de un IDE, identificar la anatomía de un programa, declarar variables, literales y constantes, construir expresiones con operadores, aplicar conversiones de tipo y documentar el código.

---

## 1. Estructura de un programa Java y ciclo de compilación (`CE1a`, `CE1b`, `CE1c`)

Un programa Java se organiza en **paquetes**, **clases** y **métodos**, compilándose con `javac` a **bytecode** portable (`.class`) que ejecuta la **JVM** (*Java Virtual Machine*).

<iframe class="anatomy-embed" src="../../assets/ud01/ciclo-compilacion-jvm.html" loading="lazy"></iframe>

=== "Estructura clásica completa (proyectos Maven)"
    ```java
    package es.iespacomolla.prog.ud01;

    /**
     * Calcula el precio final con IVA aplicado.
     */
    public class CalculadoraIva {
        public static final double IVA_GENERAL = 0.21;

        public static void main(String[] args) {
            double baseImponible = 120.0;
            double total = baseImponible * (1 + IVA_GENERAL);
            System.out.printf("Total con IVA: %.2f EUR%n", total);
        }
    }
    ```

=== "Sintaxis compacta en Java 25 (JEP 512 — scripts y primeros programas)"
    ```java
    // Ejecutable directamente con: java Hola.java
    void main() {
        String modulo = "Programación (0485)";
        IO.println("Bienvenido a " + modulo + " con Java 25 LTS");
    }
    ```

Consulta la guía [OpenJDK 25 LTS, IDE y proyectos Maven](../../recursos/manuales/jdk25-maven-setup.md) para crear proyectos con **IntelliJ IDEA**, **VS Code** y **Maven**.

---

## 2. Variables, tipos de datos, constantes y literales (`CE1d`, `CE1e`, `CE1f`)

Java es un lenguaje **fuertemente y estáticamente tipado**: cada variable declara un tipo concreto que el compilador verifica antes de ejecutar.

| Tipo primitivo | Tamaño | Rango / formato | Literal de ejemplo | Uso habitual |
| :--- | :---: | :--- | :--- | :--- |
| `byte` | 8 bits | `-128` a `127` | `(byte) 100` | Flujos binarios, protocolos |
| `short` | 16 bits | `-32 768` a `32 767` | `(short) 1000` | Datos compactos heredados |
| `int` | 32 bits | `-2 147 483 648` a `2 147 483 647` | `42`, `1_000_000`, `0xFF` | Entero por defecto |
| `long` | 64 bits | `±9,22 × 10¹⁸` | `9_000_000_000L` | Identificadores, marcas de tiempo |
| `float` | 32 bits | IEEE 754 simple | `3.14f` | Gráficos, sensores |
| `double` | 64 bits | IEEE 754 doble | `3.14159265` | Decimales científicos (en dinero usa `BigDecimal`) |
| `char` | 16 bits | Carácter Unicode UTF-16 | `'A'`, `'\n'`, `'\u20AC'` | Símbolos individuales |
| `boolean` | 1 bit lógico | `true` / `false` | `true` | Condiciones y banderas |

- **Constantes (`final`):** una variable marcada con `final` solo puede asignarse una vez (`public static final double PI = 3.14159265;`).
- **Inferencia local con `var`:** dentro de métodos, `var contador = 0;` infiere `int` en tiempo de compilación sin perder tipado estático.
- **Literales de texto modernos:** bloques de texto multilínea con `""" ... """` (*Text Blocks*).

---

## 3. Operadores y expresiones (`CE1g`)

| Categoría | Operadores | Detalles importantes |
| :--- | :--- | :--- |
| **Aritméticos** | `+`, `-`, `*`, `/`, `%`, `++`, `--` | `7 / 2` devuelve `3` (división entera); `7.0 / 2` devuelve `3.5` |
| **Asignación compuesta** | `=`, `+=`, `-=`, `*=`, `/=`, `%=` | `total += precio;` equivale a `total = total + precio;` |
| **Relacionales** | `==`, `!=`, `<`, `<=`, `>`, `>=` | Devuelven `boolean`; para `String` usa `.equals()` |
| **Lógicos** | `&&` (AND), `\|\|` (OR), `!` (NOT) | `&&` y `\|\|` evalúan en **cortocircuito** |
| **Ternario** | `cond ? valorSi : valorNo` | Expresión compacta para asignaciones simples |

---

## 4. Conversiones de tipo implícitas y explícitas (`CE1h`)

<iframe class="anatomy-embed" src="../../assets/ud01/tipos-primitivos-conversiones.html" loading="lazy"></iframe>

- **Implícita (*widening*):** `byte → short → int → long → float → double` (y `char → int`). No requiere cast porque no se pierde magnitud.
- **Explícita (*narrowing / casting*):** `(int) 9.85` produce `9` (trunca la parte decimal). Si el valor excede el rango del tipo destino, se produce desbordamiento (*overflow*).
- **Conversión desde/hacia `String`:** `Integer.parseInt("123")`, `Double.parseDouble("9.5")`, `String.valueOf(42)`.

---

## 5. Comentarios y documentación básica (`CE1i`)

- `// Comentario de una línea`: explica *por qué* se toma una decisión no evidente (no repitas lo obvio).
- `/* Comentario multilínea */`: notas de bloque.
- `/** Comentario Javadoc */`: documenta clases, métodos y constantes con etiquetas `@param`, `@return`, `@throws`.

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD1](../../ejercicios/ud01.md)
  - [Ejercicio 1 · Estructura de un programa y creación de proyecto Maven en el IDE](../../ejercicios/ud01.md#ej1-estructura-proyecto-ide) (`CE1a`, `CE1b`, `CE1c`)
  - [Ejercicio 2 · Declaración de variables, tipos primitivos, literales y constantes](../../ejercicios/ud01.md#ej2-variables-tipos-constantes) (`CE1d`, `CE1e`, `CE1f`)
  - [Ejercicio 3 · Expresiones aritméticas, relacionales y lógicas en cortocircuito](../../ejercicios/ud01.md#ej3-operadores-expresiones) (`CE1g`)
  - [Ejercicio 4 · Conversiones implícitas, casting explícito y análisis de precisión](../../ejercicios/ud01.md#ej4-conversiones-casting) (`CE1h`)
  - [Ejercicio 5 · Programa de facturación comentado con Javadoc](../../ejercicios/ud01.md#ej5-programa-comentado-javadoc) (`CE1e`, `CE1g`, `CE1i`)
- **Manual complementario:** [OpenJDK 25 LTS, IDE y proyectos Maven](../../recursos/manuales/jdk25-maven-setup.md)
- **Vídeo recomendado:** [UD1 · Estructura de un programa, tipos y operadores](../../recursos/videos.md#ud1-estructura-de-un-programa-tipos-y-operadores)
