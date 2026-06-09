# Informe de Refactorización — Theatrical Players

**Estudiante:** Edgar Salcedo  
**Fecha:** 2026-06-08  
**Repositorio:** Theatrical-Players-Refactoring-Kata (fork propio)

---

## 1. Estado Inicial

El código de partida consistía en una sola función `statement()` de ~40 líneas que:
- Calculaba montos por tipo de obra dentro de un `switch`.
- Acumulaba créditos de forma inline en el mismo loop.
- Formateaba y construía la cadena de salida en el mismo lugar.

Esto violaba Single Responsibility, impedía reutilizar la lógica de cálculo y hacía imposible agregar un nuevo formato de salida sin duplicar código.

---

## 2. Refactorizaciones Aplicadas

### 2.1 Extract Function (Tarea 3)

**Code smell:** método largo con lógica mezclada.  
**Técnica:** se extrajeron dos funciones de módulo `calculateAmount(perf, play)` y `calculateCredits(perf, play)`.  
**Resultado:** el loop principal quedó como puro orquestador: obtiene obra, calcula monto, acumula créditos, imprime línea. Cada función tiene una sola razón para cambiar.

### 2.2 Replace Temp with Query (Tarea 3)

**Code smell:** variable temporal `const play = plays[perf.playID]` que se copiaba dentro del loop.  
**Técnica:** se introdujo la función `playFor(perf)` (anidada en `statement`) que devuelve la obra. Eliminar la variable temporal reduce el estado mutable local y facilita futuras extracciones sin tener que pasar parámetros adicionales.

### 2.3 Split Phase (Tarea 4)

**Code smell:** separación de responsabilidades ausente — cálculo y presentación en el mismo bloque.  
**Técnica:** se separó la función en dos fases explícitas:
- `createStatementData(invoice, plays)` → produce un objeto de datos enriquecido (Performance con `amount`, `credits`, y referencia a `play`).
- `renderPlainText(data)` → solo formatea y construye el string a partir de los datos ya calculados.

**Resultado:** la fase de cálculo es independiente de la fase de presentación. Esto es lo que habilita los dos patrones siguientes.

### 2.4 Patrón Strategy — PlayCalculator (Tarea 5)

**Code smell:** `switch` sobre tipo de obra que viola Open/Closed.  
**Técnica:** se creó la clase base `PlayCalculator` con getters `amount` y `volumeCredits`. Cada tipo de obra tiene su propia clase (`TragedyCalculator`, `ComedyCalculator`) que sobreescribe solo lo necesario. `calculatorFactory` hace el dispatch.  
**Principio aplicado:** Open/Closed — agregar un tipo nuevo (`history`, `pastoral`) requiere solo una clase nueva y una línea en el factory, sin tocar el código existente.

### 2.5 Patrón Strategy — StatementPrinter (Tarea 5)

**Code smell:** imposible generar HTML sin duplicar toda la lógica.  
**Técnica:** se crearon `TextStatementPrinter` y `HtmlStatementPrinter`, ambas con método `print(data)`. `statement()` usa `TextStatementPrinter`; `htmlStatement()` usa `HtmlStatementPrinter`. Ninguna de las dos sabe cómo se calcularon los datos.  
**Principio aplicado:** Single Responsibility y Law of Demeter — cada printer solo conoce la estructura del objeto `data`, no cómo fue calculado.

---

## 3. Diseño Final

```
statement.js
├── createStatementData()       ← orquesta cálculo
│   └── calculatorFactory       ← crea la estrategia correcta
│       ├── TragedyCalculator
│       ├── ComedyCalculator
│       ├── HistoryCalculator   ← nuevo tipo
│       └── PastoralCalculator  ← nuevo tipo
├── statement()                 → usa TextStatementPrinter
└── htmlStatement()             → usa HtmlStatementPrinter
```

Agregar un nuevo tipo de obra: crear una clase que extienda `PlayCalculator` y registrarla en `calculatorFactory`. Ningún otro archivo cambia.  
Agregar un nuevo formato: crear una clase con `print(data)` y llamarla desde una nueva función en `statement.js`. No cambia nada de los calculadores.

---

## 4. Evidencia de Pruebas

```
Test Suites: 3 passed, 3 total
Tests:       30 passed, 30 total
Snapshots:   3 passed, 3 total
```

- `test/statement.test.js` — pruebas de aprobación (snapshot) para texto y HTML.
- `test/unit/calculators.test.js` — 19 pruebas unitarias para las 4 calculadoras y el factory.
- `test/unit/printers.test.js` — 8 pruebas unitarias para `TextStatementPrinter` y `HtmlStatementPrinter`.

Todas las pruebas originales del kata se mantuvieron en verde durante cada paso de refactorización.
