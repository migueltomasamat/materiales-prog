---
hide:
  - navigation
---

# UD7 · Herencia, polimorfismo y clases selladas

## Objetivos y criterios de evaluación

Esta unidad cubre el **[RA7](../../guia/resultados-aprendizaje/ra7.md)** (*Desarrolla programas, aplicando características avanzadas de los lenguajes orientados a objetos y del entorno de programación*, **12 %** del módulo) y sus criterios `CE7a`–`CE7h`. Profundizarás en el diseño de jerarquías limpias, constructores con `super(...)`, sobreescritura `@Override`, polimorfismo en tiempo de ejecución, modificadores `abstract`/`final`/`sealed`, *pattern matching*, pruebas unitarias de jerarquías y documentación Javadoc.

---

## 1. Herencia, constructores `super(...)` y polimorfismo (`CE7a`, `CE7c`, `CE7d`, `CE7g`)

La herencia modela relaciones genuinas **«es un»** (*Liskov Substitution Principle*): cualquier instancia de una subclase debe poder usarse allí donde se espera la superclase sin romper las expectativas del programa.

<iframe class="anatomy-embed" src="../../assets/ud07/polimorfismo-dispatch-dinamico.html" loading="lazy"></iframe>

- **Encadenamiento de constructores:** la primera instrucción de un constructor de subclase invoca a su padre (`super(...)`). Si no se escribe, el compilador inserta `super()` sin argumentos (fallando si el padre no tiene constructor vacío).
- **Sobreescritura (`@Override`):** redefine un método heredado respetando nombre, parámetros y tipo de retorno (o subtipo covariante), sin restringir su visibilidad.
- **Enlace dinámico (*dynamic dispatch*):** al invocar `empleado.calcularNomina()` sobre una `List<Empleado>`, la JVM ejecuta el método correspondiente al **tipo real** en el Heap.

---

## 2. Forzar y bloquear herencia: `abstract`, `final` y `sealed` (`CE7b`, `CE7e`)

<iframe class="anatomy-embed" src="../../assets/ud07/clases-abstractas-sealed.html" loading="lazy"></iframe>

| Modificador | Aplicado a clase / interfaz | Aplicado a método | Objetivo de diseño |
| :--- | :--- | :--- | :--- |
| **`abstract`** | No instanciable; obliga a extender | Sin cuerpo; obliga a implementar en subclases concretas | Definir plantilla parcial compartida |
| **`final`** | Impide crear subclases | Impide sobrescribir el método en subclases | Proteger invariantes y seguridad |
| **`sealed` + `permits`** | Lista explícita y cerrada de subtipos permitidos | — | Jerarquías cerradas + `switch` exhaustivo en Java 25 |

```java
// Ejemplo Java 25: jerarquía sellada de medios de pago + pattern matching exhaustivo
public sealed interface ResultadoPago permits PagoAprobado, PagoRechazado, PagoPendiente {}
public record PagoAprobado(String codigoAutorizacion, double importe) implements ResultadoPago {}
public record PagoRechazado(String motivo) implements ResultadoPago {}
public record PagoPendiente(int minutosEstimados) implements ResultadoPago {}

public static String resumir(ResultadoPago resultado) {
    return switch (resultado) {
        case PagoAprobado(var cod, var imp) -> "Aprobado (" + cod + "): " + imp + " EUR";
        case PagoRechazado(var motivo)      -> "Rechazado: " + motivo;
        case PagoPendiente(var min)         -> "Pendiente (~" + min + " min)";
    };
}
```

---

## 3. Composición frente a herencia, depuración y Javadoc (`CE7e`, `CE7f`, `CE7h`)

1. **Cuándo elegir composición:** si necesitas reutilizar lógica pero la relación es **«tiene un»** (p. ej. `Coche` tiene un `Motor`, o `ServicioPedidos` usa un `Notificador`), evita heredar; inyecta la dependencia como atributo `private final`.
2. **Pruebas y depuración de jerarquías:** crea pruebas JUnit 5 que verifiquen cada subclase concreta, la sustitución polimórfica sobre la colección base y las excepciones de invariantes heredados.
3. **Documentación Javadoc (`javadoc`):** documenta el contrato de la superclase/interfaz y usa `{@inheritDoc}` en subclases cuando hereden el contrato añadiendo solo particularidades.

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD7](../../ejercicios/ud07.md)
  - [Ejercicio 1 · Jerarquía de empleados, cadena de constructores super() y composición](../../ejercicios/ud07.md#ej1-herencia-constructores-super) (`CE7a`, `CE7c`)
  - [Ejercicio 2 · Clases abstractas, métodos final y jerarquías sealed con switch exhaustivo](../../ejercicios/ud07.md#ej2-abstract-final-sealed) (`CE7b`, `CE7e`)
  - [Ejercicio 3 · Sobreescritura @Override, enlace dinámico y aplicación polimórfica completa](../../ejercicios/ud07.md#ej3-override-polimorfismo) (`CE7d`, `CE7g`)
  - [Ejercicio 4 · Pruebas unitarias JUnit 5, depuración de jerarquías y generación Javadoc](../../ejercicios/ud07.md#ej4-pruebas-depuracion-javadoc) (`CE7e`, `CE7f`, `CE7h`)
- **Manual complementario:** [Guía de estilo y POO moderna en Java 25](../../recursos/manuales/poo-buenas-practicas-java.md)
- **Vídeo recomendado:** [UD7 · Herencia, polimorfismo y clases selladas](../../recursos/videos.md#ud7-herencia-polimorfismo-y-clases-selladas)
