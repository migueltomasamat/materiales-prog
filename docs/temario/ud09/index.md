---
hide:
  - navigation
---

# UD9 · Bases de datos relacionales con JDBC

## Objetivos y criterios de evaluación

Esta unidad cubre el **[RA9](../../guia/resultados-aprendizaje/ra9.md)** (*Gestiona información almacenada en bases de datos relacionales manteniendo la integridad y la consistencia de los datos*, **12 %** del módulo) y sus criterios `CE9a`–`CE9g`. Aprenderás a conectar aplicaciones Java 25 con **PostgreSQL / MariaDB** mediante **JDBC**, ejecutar operaciones CRUD seguras con `PreparedStatement`, controlar **transacciones ACID (`commit` / `rollback`)** y estructurar aplicaciones completas con el **patrón DAO**.

---

## 1. Arquitectura JDBC y conexión segura (`CE9a`, `CE9b`)

**JDBC (*Java Database Connectivity*)** proporciona un conjunto estándar de interfaces (`java.sql.*`) que desacoplan tu código del SGBD concreto. Basta cambiar la URL JDBC y el **driver tipo 4** en Maven para migrar entre PostgreSQL, MariaDB o H2.

<iframe class="anatomy-embed" src="../../assets/ud09/arquitectura-jdbc-preparedstatement.html" loading="lazy"></iframe>

| SGBD | URL JDBC típica | Dependencia Maven |
| :--- | :--- | :--- |
| **PostgreSQL 17** | `jdbc:postgresql://localhost:5432/academia` | `org.postgresql:postgresql` |
| **MariaDB 11** | `jdbc:mariadb://localhost:3306/academia` | `org.mariadb.jdbc:mariadb-java-client` |
| **H2 (pruebas JUnit)** | `jdbc:h2:mem:testdb;DB_CLOSE_DELAY=-1` | `com.h2database:h2` |

Consulta el `compose.yaml` listo para laboratorio en [Manual: Entorno de persistencia ObjectDB y PostgreSQL](../../recursos/manuales/jdbc-objectdb-persistencia.md).

---

## 2. Operaciones CRUD con `PreparedStatement` (`CE9c`, `CE9d`, `CE9e`, `CE9f`)

Utiliza **siempre `PreparedStatement`** con marcadores `?` para prevenir la **inyección SQL** y asegurar el tipado correcto de fechas, decimales y nulos, envolviendo siempre la conexión y los recursos en **`try-with-resources`**.

```java
public record Producto(long id, String nombre, BigDecimal precio, int stock) {}

public class ProductoDao {
    private final String url, user, pass;

    public ProductoDao(String url, String user, String pass) {
        this.url = url; this.user = user; this.pass = pass;
    }

    public long insertar(String nombre, BigDecimal precio, int stock) throws SQLException {
        String sql = "INSERT INTO productos (nombre, precio, stock) VALUES (?, ?, ?)";
        try (Connection con = DriverManager.getConnection(url, user, pass);
             PreparedStatement ps = con.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            ps.setString(1, nombre);
            ps.setBigDecimal(2, precio);
            ps.setInt(3, stock);
            ps.executeUpdate();
            try (ResultSet keys = ps.getGeneratedKeys()) {
                return keys.next() ? keys.getLong(1) : -1L;
            }
        }
    }

    public List<Producto> buscarPorPrecioMax(BigDecimal maximo) throws SQLException {
        String sql = "SELECT id, nombre, precio, stock FROM productos WHERE precio <= ? ORDER BY precio";
        List<Producto> resultado = new ArrayList<>();
        try (Connection con = DriverManager.getConnection(url, user, pass);
             PreparedStatement ps = con.prepareStatement(sql)) {
            ps.setBigDecimal(1, maximo);
            try (ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    resultado.add(new Producto(
                        rs.getLong("id"), rs.getString("nombre"),
                        rs.getBigDecimal("precio"), rs.getInt("stock")));
                }
            }
        }
        return resultado;
    }

    public boolean actualizarPrecio(long id, BigDecimal nuevoPrecio) throws SQLException {
        String sql = "UPDATE productos SET precio = ? WHERE id = ?";
        try (Connection con = DriverManager.getConnection(url, user, pass);
             PreparedStatement ps = con.prepareStatement(sql)) {
            ps.setBigDecimal(1, nuevoPrecio);
            ps.setLong(2, id);
            return ps.executeUpdate() == 1;
        }
    }

    public boolean eliminar(long id) throws SQLException {
        String sql = "DELETE FROM productos WHERE id = ?";
        try (Connection con = DriverManager.getConnection(url, user, pass);
             PreparedStatement ps = con.prepareStatement(sql)) {
            ps.setLong(1, id);
            return ps.executeUpdate() == 1;
        }
    }
}
```

---

## 3. Transacciones ACID y aplicaciones de gestión (`CE9f`, `CE9g`)

Cuando una operación de negocio modifica varias tablas o filas (por ejemplo, crear un pedido y descontar stock, o transferir dinero entre dos cuentas), todas las sentencias deben ejecutarse dentro de una **única transacción** con `con.setAutoCommit(false)`.

<iframe class="anatomy-embed" src="../../assets/ud09/transacciones-commit-rollback.html" loading="lazy"></iframe>

### Principios de una aplicación JDBC mantenible

1. **Patrón DAO (*Data Access Object*):** separa el SQL de la interfaz de consola/GUI y de las reglas de negocio.
2. **Externalización de configuración:** lee `DB_URL`, `DB_USER` y `DB_PASSWORD` de variables de entorno o `config.properties` fuera del repositorio Git.
3. **Integridad garantizada:** combina restricciones de BD (`PRIMARY KEY`, `FOREIGN KEY`, `CHECK (stock >= 0)`) con transacciones `commit`/`rollback` en Java.
4. **Pruebas integradas:** verifica tus DAOs con **JUnit 5** sobre H2 en memoria o un contenedor PostgreSQL de pruebas.

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD9](../../ejercicios/ud09.md)
  - [Ejercicio 1 · Arquitectura JDBC y conexión segura a PostgreSQL/MariaDB](../../ejercicios/ud09.md#ej1-conexion-jdbc-postgresql) (`CE9a`, `CE9b`)
  - [Ejercicio 2 · Alta (INSERT con claves generadas) y consulta (SELECT) con PreparedStatement](../../ejercicios/ud09.md#ej2-insert-select-preparedstatement) (`CE9c`, `CE9d`)
  - [Ejercicio 3 · Modificación (UPDATE), borrado (DELETE) y consultas filtradas con JOIN](../../ejercicios/ud09.md#ej3-update-delete-consultas-avanzadas) (`CE9e`, `CE9f`)
  - [Ejercicio 4 · Transacciones ACID (commit/rollback) y aplicación completa con patrón DAO](../../ejercicios/ud09.md#ej4-transacciones-dao-gestion) (`CE9b`, `CE9f`, `CE9g`)
- **Manual complementario:** [Entorno de persistencia: ObjectDB y PostgreSQL JDBC](../../recursos/manuales/jdbc-objectdb-persistencia.md)
- **Vídeo recomendado:** [UD9 · Bases de datos relacionales con JDBC](../../recursos/videos.md#ud9-bases-de-datos-relacionales-con-jdbc)
