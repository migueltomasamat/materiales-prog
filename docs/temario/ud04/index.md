---
hide:
  - navigation
---

# UD4 · Desarrollo de clases, encapsulación e interfaces

## Objetivos y criterios de evaluación

Esta unidad cubre el **[RA4](../../guia/resultados-aprendizaje/ra4.md)** (*Desarrolla programas organizados en clases analizando y aplicando los principios de la programación orientada a objetos*, **14 %** del módulo — el mayor peso del curso) y sus diez criterios `CE4a`–`CE4j`. Aprenderás a diseñar clases encapsuladas, constructores sobrecargados, miembros estáticos, `records`, herencia inicial, **interfaces** y librerías organizadas en paquetes reutilizables.

---

## 1. Anatomía de una clase, encapsulación y visibilidad (`CE4a`–`CE4f`)

Diseñar una buena clase significa proteger sus **invariantes** (reglas que siempre deben cumplirse, como que un saldo no quede en negativo o que un ISBN no sea vacío) ocultando sus atributos y exponiendo operaciones coherentes.

<iframe class="anatomy-embed" src="../../assets/ud04/anatomia-clase-visibilidad.html" loading="lazy"></iframe>

```java
package es.iespacomolla.banco;

import java.math.BigDecimal;
import java.util.Objects;

public class CuentaBancaria {
    private static int cuentasCreadas = 0; // Miembro de clase (CE4h)

    private final String iban;
    private BigDecimal saldo;

    public CuentaBancaria(String iban, BigDecimal saldoInicial) {
        if (iban == null || iban.isBlank()) {
            throw new IllegalArgumentException("IBAN obligatorio");
        }
        if (saldoInicial == null || saldoInicial.signum() < 0) {
            throw new IllegalArgumentException("Saldo inicial negativo");
        }
        this.iban = iban.trim();
        this.saldo = saldoInicial;
        cuentasCreadas++;
    }

    // Sobrecarga de constructor delegando con this(...)
    public CuentaBancaria(String iban) {
        this(iban, BigDecimal.ZERO);
    }

    public String getIban() { return iban; }
    public BigDecimal getSaldo() { return saldo; }
    public static int getCuentasCreadas() { return cuentasCreadas; }

    public void ingresar(BigDecimal importe) {
        if (importe.signum() <= 0) throw new IllegalArgumentException("Importe debe ser > 0");
        saldo = saldo.add(importe);
    }

    public boolean retirar(BigDecimal importe) {
        if (importe.signum() <= 0 || saldo.compareTo(importe) < 0) return false;
        saldo = saldo.subtract(importe);
        return true;
    }

    @Override
    public boolean equals(Object o) {
        return (o instanceof CuentaBancaria otra) && iban.equals(otra.iban);
    }

    @Override
    public int hashCode() { return Objects.hash(iban); }
}
```

---

## 2. Introducción a la herencia y miembros `static` (`CE4g`, `CE4h`)

- **Herencia (`extends`):** una subclase especializa a una superclase reutilizando estado/comportamiento y añadiendo reglas propias (en la **UD7** profundizaremos en jerarquías avanzadas, clases abstractas y `sealed`).
- **Miembros `static`:** constantes (`public static final`), contadores controlados o **métodos fábrica** (`CuentaBancaria.crearVacia(iban)`) que aportan nombres más expresivos que múltiples constructores sobrecargados.

---

## 3. Interfaces, `records` y composición (`CE4i`)

Una **interfaz** define un contrato de comportamiento sin acoplar a quien la usa con una implementación concreta. A su vez, los **`record`** de Java moderno permiten modelar objetos de valor inmutables con una fracción del código clásico.

<iframe class="anatomy-embed" src="../../assets/ud04/interfaces-records-composicion.html" loading="lazy"></iframe>

```java
// Interfaz de contrato + implementación + record inmutable
public interface Exportable {
    String aCsv();

    default String cabeceraCsv() {
        return "id;descripcion;importe";
    }
}

public record Movimiento(long id, String concepto, BigDecimal importe) implements Exportable {
    public Movimiento {
        if (concepto == null || concepto.isBlank()) {
            throw new IllegalArgumentException("Concepto obligatorio");
        }
    }

    @Override
    public String aCsv() {
        return id + ";" + concepto + ";" + importe;
    }
}
```

---

## 4. Organización en paquetes y librerías de clases (`CE4j`)

Un proyecto profesional separa responsabilidades en paquetes claros y puede empaquetarse como **librería `.jar`** reutilizable por otras aplicaciones:

```text
src/main/java/es/iespacomolla/tienda/
├── modelo/        # Entidades, records y excepciones de dominio
├── servicio/      # Lógica de negocio e interfaces de contrato
└── app/           # Punto de entrada Main (consola / CLI)
```

```bash
# Empaquetar librería reutilizable con Maven
mvn clean package
# Genera target/tienda-core-1.0.0.jar listo para reutilizar en otros módulos
```

Consulta la guía [Guía de estilo y POO moderna en Java 25](../../recursos/manuales/poo-buenas-practicas-java.md) para revisar las convenciones oficiales de nomenclatura e inmutabilidad.

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD4](../../ejercicios/ud04.md)
  - [Ejercicio 1 · Diseño de clase encapsulada con constructores sobrecargados e invariantes](../../ejercicios/ud04.md#ej1-clase-encapsulada-constructores) (`CE4a`, `CE4b`, `CE4c`, `CE4d`)
  - [Ejercicio 2 · Instanciación, igualdad equals/hashCode y control de visibilidad](../../ejercicios/ud04.md#ej2-instanciacion-visibilidad) (`CE4e`, `CE4f`)
  - [Ejercicio 3 · Miembros static, factorías y primera clase heredada](../../ejercicios/ud04.md#ej3-miembros-estaticos-herencia-basica) (`CE4g`, `CE4h`)
  - [Ejercicio 4 · Contratos mediante interfaces, métodos default y records](../../ejercicios/ud04.md#ej4-interfaces-records) (`CE4i`, `CE4e`)
  - [Ejercicio 5 · Organización en paquetes y empaquetado de librería JAR en Maven](../../ejercicios/ud04.md#ej5-paquetes-libreria-jar) (`CE4j`, `CE4f`)
- **Manual complementario:** [Guía de estilo y POO moderna en Java 25](../../recursos/manuales/poo-buenas-practicas-java.md)
- **Vídeo recomendado:** [UD4 · Desarrollo de clases, encapsulación e interfaces](../../recursos/videos.md#ud4-desarrollo-de-clases-encapsulacion-e-interfaces)
