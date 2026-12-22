---
hide:
  - navigation
---

# UD6 · Arrays, colecciones, genéricos, regex y XML

## Objetivos y criterios de evaluación

Esta unidad desarrolla el **[RA6](../../guia/resultados-aprendizaje/ra6.md)** (*Escribe programas que manipulen información, seleccionando y utilizando tipos avanzados de datos*, **12 %** del módulo) cubriendo `CE6a`–`CE6i`. Aprenderás a trabajar con arrays uni y multidimensionales, seleccionar estructuras óptimas del **Java Collections Framework** (`List`, `Set`, `Map`, `Deque`), recorrer con iteradores y Streams, crear clases y métodos **genéricos**, validar cadenas con **expresiones regulares** y manipular documentos **XML** de forma segura.

---

## 1. Arrays unidimensionales y multidimensionales (`CE6a`)

Un **array** almacena una secuencia contigua de tamaño fijo de elementos del mismo tipo con acceso directo $O(1)$ por índice (`0..length-1`):

```java
int[] temperaturas = {18, 21, 19, 24, 22};
Arrays.sort(temperaturas);

int[][] matriz = {
    {1, 2, 3},
    {4, 5, 6}
};
for (int[] fila : matriz) {
    IO.println(Arrays.toString(fila));
}
```

---

## 2. Java Collections Framework, iteradores y genéricos (`CE6b`–`CE6f`)

Cuando el tamaño es dinámico o necesitamos búsqueda por clave, ordenación automática o unicidad, empleamos las colecciones de `java.util`:

<iframe class="anatomy-embed" src="../../assets/ud06/jerarquia-collections-java.html" loading="lazy"></iframe>

| Interfaz | Implementaciones principales | Duplicados | Orden | Búsqueda media |
| :--- | :--- | :---: | :--- | :---: |
| **`List<E>`** | `ArrayList`, `LinkedList` | Sí | Inserción / índice | $O(1)$ por índice (`ArrayList`) |
| **`Set<E>`** | `HashSet`, `LinkedHashSet`, `TreeSet` | **No** | Ninguno / inserción / natural | $O(1)$ (`HashSet`), $O(\log n)$ (`TreeSet`) |
| **`Map<K,V>`** | `HashMap`, `LinkedHashMap`, `TreeMap` | Claves únicas | Ninguno / inserción / clave | $O(1)$ (`HashMap`), $O(\log n)$ (`TreeMap`) |
| **`Deque<E>`** | `ArrayDeque` | Sí | FIFO / LIFO | $O(1)$ en extremos |

### Iteradores y borrado seguro (`CE6d`)

Modificar una colección dentro de un bucle `for-each` lanza `ConcurrentModificationException`. Usa `Iterator.remove()` o `removeIf(...)`:

```java
var tareas = new ArrayList<>(List.of("SQL", "TEMP", "Java", "TEMP"));
for (Iterator<String> it = tareas.iterator(); it.hasNext(); ) {
    if (it.next().equals("TEMP")) {
        it.remove(); // Borrado seguro durante el recorrido
    }
}
// Equivalente moderno en una línea:
tareas.removeIf(t -> t.equals("TEMP"));
```

### Clases y métodos genéricos (`CE6f`)

```java
public class RepositorioMemoria<K, T> {
    private final Map<K, T> datos = new HashMap<>();

    public void guardar(K clave, T valor) { datos.put(clave, valor); }
    public Optional<T> buscar(K clave) { return Optional.ofNullable(datos.get(clave)); }

    public static <E extends Comparable<E>> Optional<E> maximo(Collection<E> elementos) {
        return elementos.stream().max(Comparator.naturalOrder());
    }
}
```

---

## 3. Expresiones regulares y tratamiento de documentos XML (`CE6g`, `CE6h`, `CE6i`)

<iframe class="anatomy-embed" src="../../assets/ud06/regex-dom-stax-xml.html" loading="lazy"></iframe>

### Expresiones regulares (`java.util.regex`)

```java
private static final Pattern PATRON_MATRICULA = Pattern.compile("^(\\d{4})[- ]?([B-DF-HJ-NP-TV-Z]{3})$");

public static boolean esMatriculaValida(String texto) {
    return PATRON_MATRICULA.matcher(texto.trim().toUpperCase()).matches();
}
```

### Lectura y escritura segura de XML (`javax.xml.parsers` / `javax.xml.transform`)

```java
var dbf = DocumentBuilderFactory.newInstance();
dbf.setFeature(XMLConstants.FEATURE_SECURE_PROCESSING, true);
dbf.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);

Document doc = dbf.newDocumentBuilder().parse(Path.of("catalogo.xml").toFile());
NodeList libros = doc.getElementsByTagName("libro");
for (int i = 0; i < libros.getLength(); i++) {
    Element el = (Element) libros.item(i);
    String isbn = el.getAttribute("isbn");
    String titulo = el.getElementsByTagName("titulo").item(0).getTextContent();
    IO.println(isbn + " -> " + titulo);
}
```

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD6](../../ejercicios/ud06.md)
  - [Ejercicio 1 · Procesamiento de arrays y matrices bidimensionales](../../ejercicios/ud06.md#ej1-arrays-matrices) (`CE6a`)
  - [Ejercicio 2 · Selección de colecciones (List, Set, Map), iteradores y Streams](../../ejercicios/ud06.md#ej2-listas-iteradores-colecciones) (`CE6b`, `CE6c`, `CE6d`, `CE6e`)
  - [Ejercicio 3 · Diseño de clase y métodos genéricos acotados (`<T extends Comparable>`)](../../ejercicios/ud06.md#ej3-clases-metodos-genericos) (`CE6f`)
  - [Ejercicio 4 · Validación y extracción de datos con expresiones regulares](../../ejercicios/ud06.md#ej4-expresiones-regulares) (`CE6g`)
  - [Ejercicio 5 · Lectura, modificación y generación de documentos XML con DOM](../../ejercicios/ud06.md#ej5-lectura-escritura-xml) (`CE6h`, `CE6i`)
- **Manual complementario:** [Guía de estilo y POO moderna en Java 25](../../recursos/manuales/poo-buenas-practicas-java.md)
- **Vídeo recomendado:** [UD6 · Arrays, colecciones, genéricos, regex y XML](../../recursos/videos.md#ud6-arrays-colecciones-genericos-regex-y-xml)
