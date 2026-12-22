# OpenJDK 25 LTS, IDE y proyectos Maven

## 1. Instalación de OpenJDK 25 LTS

=== "Linux / macOS (SDKMAN!)"
    ```bash
    curl -s "https://get.sdkman.io" | bash
    sdk install java 25-tem
    sdk install maven
    java -version && javac -version && mvn -version
    ```

=== "Windows (Winget)"
    ```powershell
    winget install EclipseAdoptium.Temurin.25.JDK
    winget install Apache.Maven
    java -version
    ```

## 2. Estructura estándar de un proyecto Maven

```text
mi-proyecto/
├── pom.xml
└── src/
    ├── main/
    │   ├── java/es/iespacomolla/prog/App.java
    │   └── resources/
    └── test/
        └── java/es/iespacomolla/prog/AppTest.java
```

## 3. Plantilla mínima de `pom.xml` para Java 25 + JUnit 5

```xml
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    <groupId>es.iespacomolla.prog</groupId>
    <artifactId>practica-ud01</artifactId>
    <version>1.0.0</version>

    <properties>
        <maven.compiler.release>25</maven.compiler.release>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    </properties>

    <dependencies>
        <dependency>
            <groupId>org.junit.jupiter</groupId>
            <artifactId>junit-jupiter</artifactId>
            <version>5.11.4</version>
            <scope>test</scope>
        </dependency>
    </dependencies>
</project>
```

[&larr; Volver a Manuales prácticos](index.md)
