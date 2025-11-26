class Stack<T> {
    private items: T[] = [];

    push(element: T): void {
        this.items.push(element);
    }

    pop(): T | undefined {
        return this.items.pop();
    }

    peek(): T | undefined {
        return this.items[this.items.length - 1];
    }

    isEmpty(): boolean {
        return this.items.length === 0;
    }

    size(): number {
        return this.items.length;
    }

    clear(): void {
        this.items = [];
    }
}

// Ejemplo 1: Evaluación de Expresiones Postfijas (Notación Polaca Inversa)
// Descripción: Dada una expresión postfija, evalúa su resultado.
// Entrada: Una cadena con números y operadores (+, -, *, /) separados por espacios.
// Salida: El resultado entero de la evaluación.
// Ejemplo: "2 3 + 5 *" -> (2 + 3) * 5 = 25
function evaluarExpresionPostfija(expresion: string): number {
    // Creamos una pila para almacenar operandos durante la evaluación.
    const pila = new Stack<number>();
    // Dividimos la expresión en tokens (números u operadores).
    const tokens = expresion.split(' ');

    for (const token of tokens) {
        // Si el token es un número, lo convertimos y lo apilamos.
        if (!isNaN(Number(token))) {
            pila.push(Number(token));
        }
        // Si es un operador, desapilamos dos operandos, realizamos la operación y apilamos el resultado.
        else if (['+', '-', '*', '/'].includes(token)) {
            const operando2 = pila.pop();
            const operando1 = pila.pop();

            // Verificamos que hayan suficientes operandos en la pila.
            if (operando1 === undefined || operando2 === undefined) {
                throw new Error("Expresión postfija inválida: faltan operandos.");
            }

            let resultado: number;
            switch (token) {
                case '+':
                    resultado = operando1 + operando2;
                    break;
                case '-':
                    resultado = operando1 - operando2;
                    break;
                case '*':
                    resultado = operando1 * operando2;
                    break;
                case '/':
                    // Usamos división entera truncada (como en el ejemplo del archivo)
                    resultado = Math.trunc(operando1 / operando2);
                    break;
                default:
                    throw new Error(`Operador desconocido: ${token}`);
            }
            pila.push(resultado);
        }
        // Si el token no es número ni operador, es un error.
        else {
            throw new Error(`Token desconocido en la expresión: ${token}`);
        }
    }

    // Al final, debe quedar un solo número en la pila, que es el resultado.
    if (pila.size() !== 1) {
        throw new Error("Expresión postfija inválida: sobran operandos.");
    }
    return pila.pop()!;
}

// Ejemplo 2: Deshacer Acciones en un Editor de Texto (Simplificado)
// Descripción: Simula escribir líneas y deshacer la última escrita.
// Entrada: Un array de comandos ("E <texto>" para escribir, "U" para deshacer).
// Salida: Imprime el texto actual del documento tras cada comando.
// Ejemplo: ["E Hola", "E Mundo", "U"] -> Imprime: "Hola"
function simularEditorTexto(comandos: string[]): void {
    // Creamos una pila para almacenar las líneas escritas.
    const pilaDeLineas = new Stack<string>();

    for (const comando of comandos) {
        const partes = comando.split(' ');
        const accion = partes[0];

        if (accion === 'E') {
            // Comando "E <texto>": Escribir una nueva línea.
            // Unimos el resto de la línea por si el texto tiene espacios.
            const texto = partes.slice(1).join(' ');
            pilaDeLineas.push(texto);
            console.log(`Texto actual (después de escribir): ${pilaDeLineas.peek()}`);
        } else if (accion === 'U') {
            // Comando "U": Deshacer la última línea escrita.
            if (pilaDeLineas.isEmpty()) {
                console.log("No hay acciones para deshacer.");
            } else {
                const lineaDeshacer = pilaDeLineas.pop();
                console.log(`Deshaciendo: ${lineaDeshacer}`);
            }
        } else {
            console.log(`Comando desconocido: ${comando}`);
        }
    }

    // Imprimimos el estado final del documento.
    console.log("\n--- Estado final del documento ---");
    if (pilaDeLineas.isEmpty()) {
        console.log("(Documento vacío)");
    } else {
        const lineasFinales: string[] = [];
        while (!pilaDeLineas.isEmpty()) {
            lineasFinales.unshift(pilaDeLineas.pop()!); // Usamos unshift para mantener el orden original
        }
        // Volvemos a apilar las líneas para restaurar el estado original de la pila si es necesario
        for (const linea of lineasFinales) {
            pilaDeLineas.push(linea);
        }
        for (const linea of lineasFinales) {
            console.log(linea);
        }
    }
}

// --- Ejecución de Ejemplos ---

console.log("--- Ejemplo 1: Evaluación Postfija ---");
try {
    const expr1 = "2 3 + 5 *";
    console.log(`Evaluando: "${expr1}"`);
    const resultado1 = evaluarExpresionPostfija(expr1);
    console.log(`Resultado: ${resultado1}\n`); // Debe imprimir 25

    const expr2 = "15 7 1 1 + - / 3 * 2 1 1 + + -";
    console.log(`Evaluando: "${expr2}"`);
    const resultado2 = evaluarExpresionPostfija(expr2);
    console.log(`Resultado: ${resultado2}\n`); // Debe imprimir 5
} catch (e) {
    console.error("Error en la evaluación:", e);
}

console.log("--- Ejemplo 2: Editor de Texto con Deshacer ---");
const comandos = [
    "E Hola",
    "E Mundo",
    "U", // Deshace "Mundo"
    "E !",
    "E Fin"
];
simularEditorTexto(comandos);
