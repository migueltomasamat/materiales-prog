# Guía de estilo y POO moderna en Java 25

## 1. Convenciones de nomenclatura

| Elemento | Convención | Ejemplo |
| :--- | :--- | :--- |
| Paquetes | minúsculas separadas por puntos | `es.iespacomolla.prog.modelo` |
| Clases, interfaces, `record`, `enum` | `PascalCase` | `CuentaBancaria`, `Pagable` |
| Métodos y variables | `camelCase` | `calcularTotal()`, `saldoActual` |
| Constantes (`static final`) | `UPPER_SNAKE_CASE` | `IVA_GENERAL = 0.21` |

## 2. Reglas de diseño limpio en Java 25

1. **Encapsulación estricta:** atributos `private` (y `final` siempre que sea posible); valida invariantes en el constructor.
2. **`record` para objetos de valor inmutables:** evita *boilerplate* de `equals`, `hashCode` y `toString`.
3. **`sealed interface` / `sealed class` + `switch` exhaustivo:** modela jerarquías cerradas de dominio sin rama `default` insegura.
4. **Prefiere composición sobre herencia:** usa herencia solo ante relaciones genuinas *«es un»* que respeten el principio de sustitución de Liskov.
5. **No devuelvas `null` para colecciones:** devuelve `List.of()` o `Optional<T>` cuando una búsqueda puede no encontrar resultado.
6. **Documentación Javadoc:** documenta propósito, `@param`, `@return` y `@throws` en toda clase y método público.

[&larr; Volver a Manuales prácticos](index.md)
