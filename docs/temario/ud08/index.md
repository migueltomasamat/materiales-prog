---
hide:
  - navigation
---

# UD8 · Persistencia en bases de datos orientadas a objetos

## Objetivos y criterios de evaluación

Esta unidad desarrolla el **[RA8](../../guia/resultados-aprendizaje/ra8.md)** (*Utiliza bases de datos orientadas a objetos, analizando sus características y aplicando técnicas para mantener la persistencia de la información*, **10 %** del módulo) cubriendo `CE8a`–`CE8h`. Estudiarás el modelo de las Bases de Datos Orientadas a Objetos (**BDOO**), instalarás y operarás **ObjectDB** con el estándar **JPA / JPQL**, gestionarás el ciclo de vida CRUD de entidades y persistirás objetos compuestos, herencia y colecciones.

---

## 1. Fundamentos de las Bases de Datos Orientadas a Objetos (`CE8a`, `CE8b`)

Una **BDOO** almacena directamente los objetos del lenguaje de programación preservando su **identidad (OID)**, **encapsulación**, **herencia**, **objetos compuestos** y **colecciones** sin tener que descomponerlos en filas y tablas planas (*desajuste de impedancia objeto-relacional*).

| Característica | BDOO nativa (ObjectDB) | SGBD Relacional (PostgreSQL) |
| :--- | :--- | :--- |
| **Unidad de almacenamiento** | Objetos y grafos de referencias con OID | Filas en tablas normalizadas con PK/FK |
| **Herencia y composición** | Soporte nativo directo | Requiere estrategias de mapeo y `JOIN`s |
| **Lenguaje de consulta** | **JPQL** / Criteria API (navegación con punto `.`) | **SQL** |
| **Cuándo destaca** | Grafos de objetos complejos, CAD/SIG, prototipado rápido en Java | Informes ad-hoc, analítica masiva, múltiples ecosistemas y estándar empresarial |

---

## 2. Instalación de ObjectDB y arquitectura JPA (`CE8c`, `CE8d`, `CE8e`)

**ObjectDB** ofrece un motor BDOO 100 % Java con soporte ACID e índices B-Tree accesible mediante la API estándar **JPA (`EntityManagerFactory`, `EntityManager`)**, funcionando tanto en **modo embebido** (un archivo local `datos/academia.odb`) como en **modo cliente-servidor** (`objectdb://localhost:6136/academia.odb`).

<iframe class="anatomy-embed" src="../../assets/ud08/persistencia-bdoo-objectdb.html" loading="lazy"></iframe>

Consulta la configuración Maven paso a paso en [Manual: Entorno de persistencia ObjectDB y PostgreSQL](../../recursos/manuales/jdbc-objectdb-persistencia.md).

### Modelado de entidades, objetos compuestos y colecciones (`CE8e`, `CE8h`)

```java
import javax.persistence.*;
import java.io.Serializable;
import java.util.*;

@Embeddable
public class Direccion implements Serializable {
    private String calle;
    private String ciudad;
    private String codigoPostal;
    // Constructores, getters y setters
}

@Entity
public class Alumno implements Serializable {
    @Id @GeneratedValue
    private Long id;
    private String nombre;

    @Embedded
    private Direccion direccion; // Tipo compuesto

    @OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Matricula> matriculas = new ArrayList<>(); // Colección relacionada

    public Alumno() {}
    public Alumno(String nombre, Direccion direccion) {
        this.nombre = nombre;
        this.direccion = direccion;
    }
    public void addMatricula(Matricula m) { matriculas.add(m); }
}
```

---

## 3. Operaciones CRUD y lenguaje de consultas JPQL (`CE8d`, `CE8f`, `CE8g`)

<iframe class="anatomy-embed" src="../../assets/ud08/consultas-jpql-grafos-objetos.html" loading="lazy"></iframe>

```java
try (var emf = Persistence.createEntityManagerFactory("objectdb:datos/academia.odb");
     var em = emf.createEntityManager()) {

    // 1. Alta (Create) dentro de una transacción
    em.getTransaction().begin();
    var alumno = new Alumno("Lucía Pérez", new Direccion("Av. Madrid 12", "Petrer", "03610"));
    alumno.addMatricula(new Matricula("0485 Programación", 9.2));
    em.persist(alumno);
    em.getTransaction().commit();

    // 2. Consulta JPQL navegando por objeto compuesto
    var query = em.createQuery(
        "SELECT a FROM Alumno a WHERE a.direccion.ciudad = :ciudad ORDER BY a.nombre",
        Alumno.class);
    query.setParameter("ciudad", "Petrer");
    query.getResultList().forEach(a -> IO.println(a.getNombre()));

    // 3. Modificación (Update) aprovechando dirty checking
    em.getTransaction().begin();
    Alumno encontrado = em.find(Alumno.class, alumno.getId());
    encontrado.getDireccion().setCodigoPostal("03600");
    em.getTransaction().commit();

    // 4. Borrado (Delete)
    em.getTransaction().begin();
    em.remove(encontrado);
    em.getTransaction().commit();
}
```

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD8](../../ejercicios/ud08.md)
  - [Ejercicio 1 · Fundamentos BDOO, instalación de ObjectDB y comparativa de acceso](../../ejercicios/ud08.md#ej1-fundamentos-instalacion-objectdb) (`CE8a`, `CE8b`, `CE8c`, `CE8d`)
  - [Ejercicio 2 · Creación de base de datos .odb, entidades y persistencia inicial](../../ejercicios/ud08.md#ej2-entidades-almacenamiento-objetos) (`CE8e`, `CE8f`)
  - [Ejercicio 3 · Recuperación con JPQL parametrizado, actualización y borrado](../../ejercicios/ud08.md#ej3-consultas-jpql-crud) (`CE8d`, `CE8g`)
  - [Ejercicio 4 · Gestión de tipos compuestos (@Embeddable), herencia y colecciones 1:N](../../ejercicios/ud08.md#ej4-objetos-compuestos-colecciones) (`CE8f`, `CE8g`, `CE8h`)
- **Manual complementario:** [Entorno de persistencia: ObjectDB y PostgreSQL JDBC](../../recursos/manuales/jdbc-objectdb-persistencia.md)
- **Vídeo recomendado:** [UD8 · Persistencia en bases de datos orientadas a objetos](../../recursos/videos.md#ud8-persistencia-en-bases-de-datos-orientadas-a-objetos)
