# Entorno de persistencia: ObjectDB y PostgreSQL JDBC

## 1. Base de datos orientada a objetos con ObjectDB (UD8)

**ObjectDB** permite almacenar y consultar grafos de objetos Java nativos sin mapeo relacional, utilizando la API estándar **Jakarta Persistence (JPA) / JPQL** en modo embebido (`objectdb:datos/academia.odb`) o cliente-servidor.

```xml
<dependency>
    <groupId>com.objectdb</groupId>
    <artifactId>objectdb</artifactId>
    <version>2.9.2</version>
</dependency>
```

## 2. PostgreSQL 17 para prácticas JDBC con Docker Compose (UD9)

```yaml
services:
  postgres:
    image: postgres:17-alpine
    environment:
      POSTGRES_DB: academia
      POSTGRES_USER: daw
      POSTGRES_PASSWORD: ${DB_PASSWORD:-daw2026}
    ports:
      - "5432:5432"
    volumes:
      - pgdata_prog:/var/lib/postgresql/data
      - ./sql/init.sql:/docker-entrypoint-initdb.d/init.sql:ro

volumes:
  pgdata_prog:
```

```xml
<dependency>
    <groupId>org.postgresql</groupId>
    <artifactId>postgresql</artifactId>
    <version>42.7.5</version>
</dependency>
```

!!! warning "Seguridad en JDBC"
    Usa **siempre `PreparedStatement`** con parámetros `?` (nunca concatenación de cadenas SQL) y cierra `Connection`, `PreparedStatement` y `ResultSet` mediante **`try-with-resources`**.

[&larr; Volver a Manuales prácticos](index.md)
