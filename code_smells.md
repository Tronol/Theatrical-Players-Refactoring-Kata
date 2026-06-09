# Code Smells — Theatrical Players

## 1. Método Largo (Long Method)
**Dónde:** `statement()` en `src/statement.js` (toda la función, ~40 líneas).  
**Problema:** La función hace demasiado a la vez: itera sobre actuaciones, calcula montos por tipo de obra, calcula créditos, formatea números y construye el string de salida. Cualquier cambio en una de esas responsabilidades obliga a tocar la misma función, aumentando el riesgo de romper algo no relacionado.

## 2. Switch sobre tipo (Switch Statement / Conditional with Type Code)
**Dónde:** `switch (play.type)` en líneas 13–29.  
**Problema:** La lógica de negocio de cada tipo de obra (tragedia, comedia) está hardcodeada en un `switch`. Añadir un nuevo tipo obliga a abrir esta función y agregar otro `case`, violando el principio Open/Closed. El segundo test (`statement with new play types`) ya documenta este problema: lanza `unknown type`.

## 3. Lógica de créditos duplicada / mezclada
**Dónde:** Líneas 31–33, dentro del mismo loop.  
**Problema:** El cálculo de `volumeCredits` está separado del cálculo de `thisAmount` pero mezclado dentro del mismo loop de impresión. La lógica base (`Math.max(audience - 30, 0)`) y la lógica específica de comedia están en el mismo bloque sin abstraer. Si se agrega un nuevo tipo con su propia regla de créditos, hay que recordar tocar este lugar además del `switch`.

## 4. Variable Temporal innecesaria (Temporary Variable)
**Dónde:** `let thisAmount = 0` (línea 12) y `const play = plays[perf.playID]` (línea 11).  
**Problema:** `thisAmount` se declara, se muta dentro del `switch` y luego se usa. Esto obliga al lector a rastrear el estado de la variable a través de varios branches. Puede reemplazarse con una función `calculateAmount(perf, play)` que devuelva el valor directamente (Replace Temp with Query).

## 5. Separación de responsabilidades ausente (Missing Separation of Concerns)
**Dónde:** Toda la función.  
**Problema:** La misma función mezcla tres responsabilidades distintas: (a) calcular los datos del estado de cuenta, (b) formatear los números como moneda, y (c) renderizar el texto de salida. Esto hace imposible reutilizar la lógica de cálculo para generar, por ejemplo, una versión HTML sin duplicar código.
