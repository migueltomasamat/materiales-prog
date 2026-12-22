# Mantenimiento curso a curso — Programación (`0485`)

Checklist anual antes de iniciar cada curso académico:

1. **JDK LTS y compilación:** revisar si procede mantener **OpenJDK 25 LTS** o migrar a la siguiente versión LTS, actualizando `pom.xml`, `docs/recursos/manuales/jdk25-maven-setup.md` y ejemplos de sintaxis.
2. **Dependencias Maven:** actualizar versiones de `junit-jupiter`, `postgresql` JDBC driver, `mariadb-java-client` y `objectdb` / `jakarta.persistence` en las unidades UD8 y UD9.
3. **Contenedores de laboratorio:** verificar la imagen `postgres:17-alpine` / `mariadb:11` usada en el `compose.yaml` de prácticas de UD9.
4. **Compilación y auditoría:** ejecutar `uvx zensical build --clean` y auditar anclas y enlaces antes de etiquetar nueva versión SemVer.
