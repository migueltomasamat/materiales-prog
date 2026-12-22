---
hide:
  - navigation
---

# UD2 · Fundamentos de POO y uso de objetos

## Objetivos y criterios de evaluación

Esta unidad desarrolla el **[RA2](../../guia/resultados-aprendizaje/ra2.md)** (*Escribe y prueba programas sencillos, reconociendo y aplicando los fundamentos de la programación orientada a objetos*, **10 %** del módulo) cubriendo `CE2a`–`CE2i`. Aprenderás a distinguir clase y objeto, comprender la memoria **Stack vs. Heap**, instanciar clases de la librería estándar de Java 25 mediante constructores, invocar métodos de instancia y estáticos con parámetros e importar librerías externas.

---

## 1. Fundamentos de la Programación Orientada a Objetos (`CE2a`, `CE2b`)

La **Programación Orientada a Objetos (POO)** modela un problema como un conjunto de **objetos** que colaboran enviándose mensajes (llamadas a métodos):

- **Clase:** plantilla o plano que define qué **estado** (atributos/propiedades) y qué **comportamiento** (métodos) tendrán sus ejemplares.
- **Objeto (instancia):** entidad concreta creada en memoria (*Heap*) a partir de una clase, con su propia identidad y valores de estado.
- **Pilares de la POO:** **abstracción** (modelar solo lo relevante), **encapsulación** (proteger el estado interno), **herencia** y **polimorfismo** (profundizados en UD4 y UD7).

---

## 2. Instanciación, constructores y memoria Stack/Heap (`CE2c`, `CE2h`)

Al ejecutar `new Clase(argumentos)` se reserva memoria en el **Heap**, se ejecuta el **constructor** para inicializar el objeto en un estado válido y se devuelve su referencia a la variable en el **Stack**.

<iframe class="anatomy-embed" src="../../assets/ud02/stack-heap-instanciacion.html" loading="lazy"></iframe>

```java
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Random;

public class UsoObjetosDemo {
    public static void main(String[] args) {
        // Instanciación mediante constructores (new)
        StringBuilder saludo = new StringBuilder("Módulo: ");
        saludo.append("Programación");
        BigDecimal precio = new BigDecimal("19.95");
        Random generador = new Random(42L);

        // Instanciación mediante métodos fábrica estáticos
        LocalDate hoy = LocalDate.now();
        LocalDate finCurso = LocalDate.of(2026, 6, 19);

        IO.println(saludo + " | Precio: " + precio + " | Dado: " + (generador.nextInt(6) + 1));
        IO.println("Hoy: " + hoy + " | Fin de curso: " + finCurso);
    }
}
```

!!! warning "Igualdad de objetos (`==` frente a `.equals()`)"
    El operador `==` compara si dos variables apuntan a la **misma dirección de memoria**. Para comprobar si dos objetos (`String`, `BigDecimal`, `LocalDate`) tienen el **mismo contenido**, utiliza siempre `.equals(...)` (o `Objects.equals(a, b)` para evitar `NullPointerException`).

---

## 3. Métodos de instancia, parámetros y métodos estáticos (`CE2d`, `CE2e`, `CE2f`)

<iframe class="anatomy-embed" src="../../assets/ud02/estaticos-vs-instancia.html" loading="lazy"></iframe>

- **Métodos de instancia:** se invocan sobre una referencia (`cadena.trim()`, `fecha.plusDays(15)`). Reciben argumentos (**paso por valor**: en primitivos se copia el valor; en objetos se copia la referencia).
- **Métodos estáticos (`static`):** pertenecen a la clase y se invocan sin `new` (`Math.pow(2, 10)`, `Integer.parseInt("25")`, `LocalDate.parse("2026-09-15")`).

| Clase estándar de Java | Paquete | Métodos clave de instancia / estáticos |
| :--- | :--- | :--- |
| `String` | `java.lang` *(implícito)* | `length()`, `substring()`, `isBlank()`, `replace()`, `String.format()` |
| `StringBuilder` | `java.lang` | `append()`, `insert()`, `reverse()`, `toString()` |
| `Math` | `java.lang` | `Math.max()`, `Math.sqrt()`, `Math.round()`, `Math.abs()` |
| `LocalDate` / `LocalDateTime` | `java.time` | `LocalDate.now()`, `LocalDate.of()`, `plusMonths()`, `isBefore()`, `ChronoUnit.DAYS.between()` |
| `BigDecimal` | `java.math` | `add()`, `multiply()`, `setScale(2, RoundingMode.HALF_UP)` |

---

## 4. Importación de librerías y trabajo en el IDE (`CE2g`, `CE2i`)

- **Paquetes estándar (`import`):** solo `java.lang.*` se importa automáticamente; el resto (`java.time.*`, `java.util.*`, `java.math.BigDecimal`) se declara al inicio del archivo.
- **Librerías externas con Maven:** basta añadir la dependencia en `pom.xml` (por ejemplo `junit-jupiter` o `gson`) para que el IDE descargue el `.jar` y habilite autocompletado y compilación integrada.
- **Destrucción de objetos:** Java no tiene `delete` ni `free()`; cuando un objeto deja de ser alcanzable desde el *Stack*, el **Garbage Collector** libera automáticamente su memoria.

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD2](../../ejercicios/ud02.md)
  - [Ejercicio 1 · Fundamentos de POO, referencias Stack/Heap e instanciación](../../ejercicios/ud02.md#ej1-fundamentos-poo-instanciacion) (`CE2a`, `CE2b`, `CE2c`)
  - [Ejercicio 2 · Uso de métodos y propiedades sobre String, StringBuilder y BigDecimal](../../ejercicios/ud02.md#ej2-metodos-propiedades-objetos) (`CE2d`, `CE2f`)
  - [Ejercicio 3 · Llamadas a métodos estáticos con Math y java.time](../../ejercicios/ud02.md#ej3-metodos-estaticos-math-time) (`CE2e`, `CE2g`)
  - [Ejercicio 4 · Constructores, importación de librerías y compilación en el IDE](../../ejercicios/ud02.md#ej4-constructores-librerias-ide) (`CE2g`, `CE2h`, `CE2i`)
- **Manual complementario:** [OpenJDK 25 LTS, IDE y proyectos Maven](../../recursos/manuales/jdk25-maven-setup.md)
- **Vídeo recomendado:** [UD2 · Fundamentos de POO y uso de objetos](../../recursos/videos.md#ud2-fundamentos-de-poo-y-uso-de-objetos)
