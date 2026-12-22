---
hide:
  - navigation
---

# UD5 · Entrada/salida, ficheros NIO.2 e interfaces gráficas

## Objetivos y criterios de evaluación

Esta unidad desarrolla el **[RA5](../../guia/resultados-aprendizaje/ra5.md)** (*Realiza operaciones de entrada y salida de información, utilizando procedimientos específicos del lenguaje y librerías de clases*, **10 %** del módulo) cubriendo `CE5a`–`CE5h`. Dominarás la E/S formateada por consola, los flujos de texto y bytes, la API moderna **`java.nio.file` (NIO.2)**, el acceso aleatorio y la construcción de interfaces gráficas de usuario con manejo de eventos.

---

## 1. Entrada/salida por consola y formato de visualización (`CE5a`, `CE5b`)

Para aplicaciones CLI claras y profesionales combina `Scanner` (o `BufferedReader` / `IO.readln()` en Java 25) con formato tabular mediante `System.out.printf` o `String.formatted`:

```java
System.out.printf("%-6s | %-22s | %10s%n", "ID", "Producto", "Precio");
System.out.println("-".repeat(44));
System.out.printf("%04d   | %-22s | %7.2f EUR%n", 7, "Teclado mecánico", 79.90);
```

!!! tip "Cuidado con `Scanner.nextInt()` seguido de `nextLine()`"
    `nextInt()` deja el salto de línea `\n` pendiente en el búfer. Como regla práctica, lee siempre la línea entera con `sc.nextLine().trim()` y convierte explícitamente con `Integer.parseInt(...)` dentro de un `try-catch`.

---

## 2. Flujos de datos y API moderna de ficheros NIO.2 (`CE5c`, `CE5d`, `CE5e`)

<iframe class="anatomy-embed" src="../../assets/ud05/flujos-nio2-ficheros.html" loading="lazy"></iframe>

| Método de acceso | Clases Java 25 recomendadas | Cuándo utilizarlo |
| :--- | :--- | :--- |
| **Texto completo / líneas** | `Files.readString`, `Files.readAllLines`, `Files.writeString` | Ficheros de configuración, CSV o JSON pequeños/medianos |
| **Texto en streaming** | `Files.newBufferedReader` / `Files.lines(path)` | Logs o CSV de cientos de MB sin saturar la RAM |
| **Binario secuencial** | `BufferedInputStream`, `DataInputStream` / `DataOutputStream` | Copias de imágenes, PDFs o registros binarios tipados |
| **Acceso aleatorio (directo)** | `RandomAccessFile` / `FileChannel` | Saltar a un registro concreto de tamaño fijo por desplazamiento (`seek`) |
| **Gestión del sistema de ficheros** | `Path`, `Files.createDirectories`, `Files.walk`, `Files.move` | Crear carpetas, listar directorios recursivamente, copiar o renombrar |

=== "Lectura/escritura CSV con NIO.2 (UTF-8)"
    ```java
    Path ruta = Path.of("datos", "alumnos.csv");
    Files.createDirectories(ruta.getParent());
    Files.writeString(ruta, "nombre;nota\nAna;9.25\nLuis;7.50\n", StandardCharsets.UTF_8);

    try (var lineas = Files.lines(ruta, StandardCharsets.UTF_8)) {
        lineas.skip(1)
              .map(l -> l.split(";"))
              .forEach(cols -> System.out.printf("%-10s -> %s%n", cols[0], cols[1]));
    }
    ```

=== "Acceso aleatorio con `RandomAccessFile`"
    ```java
    try (var raf = new RandomAccessFile("datos/puntuaciones.bin", "rw")) {
        raf.writeInt(1500);
        raf.writeInt(2300);
        raf.seek(4L); // Salta directamente al segundo entero (4 bytes)
        IO.println("Segunda puntuación: " + raf.readInt());
    }
    ```

---

## 3. Interfaces gráficas de usuario (GUI) y controladores de eventos (`CE5f`, `CE5g`, `CE5h`)

Las aplicaciones de escritorio con **Swing** (incluido en el JDK sin dependencias extra) o **JavaFX** funcionan bajo **programación dirigida por eventos**: la interfaz espera acciones del usuario (clics, pulsaciones de tecla, selección en tablas) y ejecuta los *listeners* registrados en el hilo gráfico (**EDT**).

<iframe class="anatomy-embed" src="../../assets/ud05/eventos-gui-swing-javafx.html" loading="lazy"></iframe>

```java
import javax.swing.*;
import java.awt.*;
import java.nio.file.*;

public class NotasGui {
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            var frame = new JFrame("Bloc rápido · UD5");
            frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            frame.setLayout(new BorderLayout(8, 8));

            var area = new JTextArea(10, 40);
            var btnGuardar = new JButton("Guardar en nota.txt");
            var estado = new JLabel("Listo");

            btnGuardar.addActionListener(e -> {
                try {
                    Files.writeString(Path.of("nota.txt"), area.getText());
                    estado.setText("Guardado correctamente en nota.txt");
                } catch (Exception ex) {
                    JOptionPane.showMessageDialog(frame, ex.getMessage(), "Error E/S", JOptionPane.ERROR_MESSAGE);
                }
            });

            frame.add(new JScrollPane(area), BorderLayout.CENTER);
            frame.add(btnGuardar, BorderLayout.NORTH);
            frame.add(estado, BorderLayout.SOUTH);
            frame.pack();
            frame.setLocationRelativeTo(null);
            frame.setVisible(true);
        });
    }
}
```

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD5](../../ejercicios/ud05.md)
  - [Ejercicio 1 · Entrada/salida por consola y tablas formateadas con printf](../../ejercicios/ud05.md#ej1-consola-formato-printf) (`CE5a`, `CE5b`, `CE5c`)
  - [Ejercicio 2 · Lectura, escritura y recorrido de directorios con java.nio.file](../../ejercicios/ud05.md#ej2-ficheros-texto-nio2) (`CE5c`, `CE5d`)
  - [Ejercicio 3 · Ficheros binarios (DataStream) y acceso directo (RandomAccessFile)](../../ejercicios/ud05.md#ej3-acceso-binario-aleatorio) (`CE5d`, `CE5e`)
  - [Ejercicio 4 · Ventana GUI con layouts y controladores de eventos lambda](../../ejercicios/ud05.md#ej4-gui-componentes-eventos) (`CE5f`, `CE5g`)
  - [Ejercicio 5 · Mini-aplicación GUI conectada a persistencia en ficheros CSV](../../ejercicios/ud05.md#ej5-gui-ficheros-integrado) (`CE5d`, `CE5g`, `CE5h`)
- **Manual complementario:** [Guía de estilo y POO moderna en Java 25](../../recursos/manuales/poo-buenas-practicas-java.md)
- **Vídeo recomendado:** [UD5 · Entrada/salida, ficheros NIO.2 e interfaces gráficas](../../recursos/videos.md#ud5-entrada-salida-ficheros-nio2-e-interfaces-graficas)
