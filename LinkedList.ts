class LinkedListNode<T> {
    data: T;
    next: LinkedListNode<T> | null;

    constructor(data: T) {
        this.data = data;
        this.next = null;
    }
}

class LinkedList<T> {
    private head: LinkedListNode<T> | null = null;

    add(data: T): void {
        const newNode = new LinkedListNode(data);
        if (!this.head) {
            this.head = newNode;
        } else {
            let current = this.head;
            while (current.next) {
                current = current.next;
            }
            current.next = newNode;
        }
    }

    remove(data: T): boolean {
        if (!this.head) return false;

        if (this.head.data === data) {
            this.head = this.head.next;
            return true;
        }

        let current = this.head;
        while (current.next) {
            if (current.next.data === data) {
                current.next = current.next.next;
                return true;
            }
            current = current.next;
        }
        return false;
    }

    find(data: T): LinkedListNode<T> | null {
        let current = this.head;
        while (current) {
            if (current.data === data) {
                return current;
            }
            current = current.next;
        }
        return null;
    }

    size(): number {
        let count = 0;
        let current = this.head;
        while (current) {
            count++;
            current = current.next;
        }
        return count;
    }

    isEmpty(): boolean {
        return this.head === null;
    }
}

// Ejemplo 1: Lista de Reproducción Dinámica
// Descripción: Permite agregar, eliminar y mostrar canciones en una lista de reproducción.
// Entrada: Un array de comandos ("A <nombre>" para agregar, "E <nombre>" para eliminar).
// Salida: Imprime el estado de la lista tras cada operación.
function simularListaReproduccion(comandos: string[]): void {
    const lista = new LinkedList<string>();

    for (const comando of comandos) {
        const partes = comando.split(' ');
        const accion = partes[0];

        if (accion === 'A') {
            // Comando "A <nombre>": Agregar canción al final.
            const nombre = partes.slice(1).join(' ');
            lista.add(nombre);
            console.log(`Canción agregada: "${nombre}". Tamaño actual: ${lista.size()}`);
        } else if (accion === 'E') {
            // Comando "E <nombre>": Eliminar canción por nombre.
            const nombre = partes.slice(1).join(' ');
            const eliminada = lista.remove(nombre);
            if (eliminada) {
                console.log(`Canción eliminada: "${nombre}". Tamaño actual: ${lista.size()}`);
            } else {
                console.log(`Canción no encontrada: "${nombre}".`);
            }
        } else {
            console.log(`Comando desconocido: ${comando}`);
        }
    }

    // Imprimimos la lista final
    console.log("\n--- Lista de Reproducción Final ---");
    if (lista.isEmpty()) {
        console.log("(Lista vacía)");
    } else {
        let current = lista['head']; // Accedemos al head privado para recorrer la lista
        let index = 1;
        while (current) {
            console.log(`${index}. ${current.data}`);
            current = current.next;
            index++;
        }
    }
}

// Ejemplo 2: Balanceo de Paréntesis (Usando una Pila, pero también puede verse como una lista de operaciones)
// Descripción: Dada una cadena de paréntesis, determina si está balanceada.
// Este problema se resuelve típicamente con una Pila, pero podemos simular la pila como una LinkedList.
// Entrada: Una cadena con paréntesis (), [], {}.
// Salida: true si está balanceada, false si no.
function estaBalanceadaConLista(cadena: string): boolean {
    const pila = new LinkedList<string>(); // Usamos la LinkedList como pila (LIFO)

    const pares: { [key: string]: string } = {
        ')': '(',
        ']': '[',
        '}': '{'
    };

    for (const char of cadena) {
        if (['(', '[', '{'].includes(char)) {
            // Si es un paréntesis de apertura, lo "apilamos"
            pila.add(char);
        } else if ([')', ']', '}'].includes(char)) {
            // Si es un paréntesis de cierre
            const ultimo = pila.find(char); // Este método no es el ideal para una pila, pero lo adaptamos
            // Para una verdadera pila, necesitamos el último elemento insertado (peek/pop)
            // Para simularlo con LinkedList, necesitamos recorrerla para encontrar el último nodo
            // Este enfoque es ineficiente para una pila, pero técnicamente posible.
            // Para este ejemplo, usaremos un enfoque más directo simulando pop con una LinkedList.
            // Vamos a recorrer la lista para encontrar el último nodo.
            if (pila.isEmpty()) {
                return false; // Cierra sin haber abierto
            }

            // Para simular un pop (LIFO), necesitamos el último nodo insertado.
            // La LinkedList actual no tiene un tail, por lo que recorreremos para encontrar el último.
            let current = pila['head'];
            let prev: LinkedListNode<string> | null = null;
            if (!current) return false; // No debería pasar si isEmpty() es falso

            // Recorremos hasta el final
            while (current.next) {
                prev = current;
                current = current.next;
            }

            // current es el último nodo (el que simula el tope de la pila)
            const ultimoSimulado = current.data;
            if (ultimoSimulado !== pares[char]) {
                return false; // No coincide el par
            }

            // Ahora lo "desapilamos" (eliminamos el último nodo)
            if (prev) {
                prev.next = null;
            } else {
                // Si no hay prev, significa que el head era el único nodo
                pila['head'] = null;
            }

        }
        // Si el carácter no es un paréntesis, lo ignoramos
    }

    // Si la "pila" está vacía, la cadena está balanceada
    return pila.isEmpty();
}

// --- Ejecución de Ejemplos ---

console.log("--- Ejemplo 1: Lista de Reproducción ---");
const comandosLista = [
    "A Bohemian Rhapsody",
    "A Imagine",
    "A Hotel California",
    "E Hotel California",
    "A Stairway to Heaven",
    "E Cancion Inexistente"
];
simularListaReproduccion(comandosLista);

console.log("\n--- Ejemplo 2: Balanceo de Paréntesis con Lista Enlazada (Simulación) ---");
// Este ejemplo es más complejo de implementar eficientemente con una LinkedList simple.
// La Pila es la estructura correcta. Pero aquí lo simulamos.
// NOTA: El algoritmo de balanceo es más eficiente con una Stack. Este es solo un ejercicio.
const cadenas = [
    "{[(a + b) * c]}",
    "{[(a + b) * c]",
    "((()))",
    "([)]"
];

for (const s of cadenas) {
    console.log(`Cadena: "${s}" -> Balanceada: ${estaBalanceadaConLista(s)}`);
}
