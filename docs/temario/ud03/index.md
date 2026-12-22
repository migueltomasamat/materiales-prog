---
hide:
  - navigation
---

# UD3 · Estructuras de control y excepciones

## Objetivos y criterios de evaluación

Esta unidad cubre el **[RA3](../../guia/resultados-aprendizaje/ra3.md)** (*Escribe y depura código, analizando y utilizando las estructuras de control del lenguaje*, **12 %** del módulo) y sus criterios `CE3a`–`CE3g`. Aprenderás a controlar el flujo de ejecución con selección moderna (`if`, `switch` expressions), bucles (`for`, `for-each`, `while`, `do-while`), sentencias de salto, manejo robusto de excepciones y depuración paso a paso en el IDE.

---

## 1. Estructuras de selección, repetición y salto (`CE3a`, `CE3b`, `CE3c`, `CE3e`)

<iframe class="anatomy-embed" src="../../assets/ud03/flujo-seleccion-bucles.html" loading="lazy"></iframe>

### Selección (`if / else if / else` y `switch` moderno)

```java
// Switch expression en Java 25: limpio, sin break y con retorno directo
int diasMes = switch (mes) {
    case 1, 3, 5, 7, 8, 10, 12 -> 31;
    case 4, 6, 9, 11           -> 30;
    case 2                     -> esBisiesto ? 29 : 28;
    default                    -> throw new IllegalArgumentException("Mes inválido: " + mes);
};
```

### Repetición y saltos controlados

- **`for` clásico:** cuando conocemos el rango o necesitamos índice (`for (int i = 0; i < n; i++)`).
- **`for-each`:** para recorrer colecciones o arrays sin errores de índice (`for (String nombre : nombres)`).
- **`while`:** evalúa condición **antes** de cada vuelta (0 o más ejecuciones).
- **`do-while`:** evalúa condición **al final** (mínimo 1 ejecución; ideal para menús o pedir datos válidos).
- **Saltos (`break`, `continue`, `return`):** `break` abandona el bucle actual; `continue` salta a la siguiente iteración; `return` termina el método actual devolviendo el resultado.

---

## 2. Control de excepciones (`CE3d`)

Las **excepciones** separan el flujo normal del programa del tratamiento de errores en tiempo de ejecución, evitando códigos de retorno crípticos y fallos silenciosos.

<iframe class="anatomy-embed" src="../../assets/ud03/jerarquia-excepciones-java.html" loading="lazy"></iframe>

```java
public static double dividir(double numerador, double denominador) {
    if (denominador == 0.0) {
        throw new IllegalArgumentException("El divisor no puede ser cero.");
    }
    return numerador / denominador;
}

public static void main(String[] args) {
    try (var sc = new java.util.Scanner(System.in)) {
        IO.print("Introduce un divisor entero: ");
        int divisor = Integer.parseInt(sc.nextLine().trim());
        IO.println("Resultado: " + dividir(100, divisor));
    } catch (NumberFormatException e) {
        System.err.println("Debes introducir un número entero válido.");
    } catch (IllegalArgumentException e) {
        System.err.println("Error de cálculo: " + e.getMessage());
    }
}
```

### Buenas prácticas con excepciones

1. Captura **siempre del tipo más específico al más general**.
2. Utiliza **`try-with-resources`** para todo recurso `AutoCloseable` (`Scanner`, ficheros, conexiones).
3. No dejes bloques `catch` vacíos: muestra un mensaje claro, registra el fallo o relanza con contexto.
4. Crea excepciones de dominio propias cuando representen reglas de negocio (ej. `SaldoInsuficienteException`).

---

## 3. Pruebas, depuración paso a paso y documentación (`CE3f`, `CE3g`)

Depurar no consiste en llenar el código de `System.out.println`: el **depurador del IDE** permite inspeccionar el estado exacto del programa sin alterar la salida:

| Acción del depurador | Atajo habitual (IntelliJ / VS Code) | Para qué sirve |
| :--- | :---: | :--- |
| **Breakpoint** (y condicional) | Clic en margen / `F9` | Detener ejecución en una línea (o solo si `i == 50`) |
| **Step Over** | `F8` / `F10` | Avanzar a la siguiente línea sin entrar en llamadas |
| **Step Into** | `F7` / `F11` | Entrar dentro del método invocado |
| **Evaluate Expression / Watches** | `Alt+F8` | Evaluar expresiones y observar variables en vivo |

Acompaña cada algoritmo no trivial con **pruebas unitarias JUnit 5** (casos normales, bordes como `0`, negativos o cadenas vacías, y casos que deben lanzar excepción con `assertThrows`) y comentarios **Javadoc** claros.

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD3](../../ejercicios/ud03.md)
  - [Ejercicio 1 · Clasificador de tarifas con if/else y switch expressions](../../ejercicios/ud03.md#ej1-seleccion-if-switch) (`CE3a`, `CE3e`)
  - [Ejercicio 2 · Estadísticas, menú interactivo y bucles con break/continue](../../ejercicios/ud03.md#ej2-bucles-saltos) (`CE3b`, `CE3c`, `CE3e`)
  - [Ejercicio 3 · Validación robusta con try-catch, multi-catch y excepción propia](../../ejercicios/ud03.md#ej3-excepciones-try-catch) (`CE3d`, `CE3e`)
  - [Ejercicio 4 · Depuración de errores lógicos, pruebas JUnit 5 y Javadoc](../../ejercicios/ud03.md#ej4-depuracion-documentacion) (`CE3f`, `CE3g`)
- **Manual complementario:** [OpenJDK 25 LTS, IDE y proyectos Maven](../../recursos/manuales/jdk25-maven-setup.md)
- **Vídeo recomendado:** [UD3 · Estructuras de control y excepciones](../../recursos/videos.md#ud3-estructuras-de-control-y-excepciones)
