class DoublyLinkedListNode<T> {
    data: T;
    next: DoublyLinkedListNode<T> | null;
    prev: DoublyLinkedListNode<T> | null;

    constructor(data: T) {
        this.data = data;
        this.next = null;
        this.prev = null;
    }
}

class DoublyLinkedList<T> {
    private head: DoublyLinkedListNode<T> | null = null;
    private tail: DoublyLinkedListNode<T> | null = null;

    add(data: T): void {
        const newNode = new DoublyLinkedListNode(data);
        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            if (this.tail) {
                this.tail.next = newNode;
                newNode.prev = this.tail;
                this.tail = newNode;
            }
        }
    }

    remove(data: T): boolean {
        let current = this.head;
        while (current) {
            if (current.data === data) {
                if (current.prev) {
                    current.prev.next = current.next;
                } else {
                    this.head = current.next;
                }

                if (current.next) {
                    current.next.prev = current.prev;
                } else {
                    this.tail = current.prev;
                }
                return true;
            }
            current = current.next;
        }
        return false;
    }

    find(data: T): DoublyLinkedListNode<T> | null {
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

    // Método adicional para recorrer hacia adelante e imprimir
    printForward(): void {
        let current = this.head;
        const values: T[] = [];
        while (current) {
            values.push(current.data);
            current = current.next;
        }
        console.log("Lista (->):", values.join(', '));
    }

    // Método adicional para recorrer hacia atrás e imprimir
    printBackward(): void {
        let current = this.tail;
        const values: T[] = [];
        while (current) {
            values.push(current.data);
            current = current.prev;
        }
        console.log("Lista (<-):", values.join(', '));
    }
}

// Ejemplo 1: Editor de Texto con Historial de Palabras (Bidireccional)
// Descripción: Permite insertar, borrar y mover un cursor entre palabras.
// Entrada: Un array de comandos ("I <palabra>" para insertar, "M_D" para mover derecha,
// "M_I" para mover izquierda, "B" para borrar).
// Salida: Imprime la lista de palabras tras operaciones de borrado o movimiento.
interface PalabraNode extends DoublyLinkedListNode<string> { }

class EditorTexto {
    private lista: DoublyLinkedList<string>;
    private cursor: DoublyLinkedListNode<string> | null;

    constructor() {
        this.lista = new DoublyLinkedList<string>();
        this.cursor = null;
    }

    insertar(palabra: string): void {
        const newNode = new DoublyLinkedListNode(palabra);
        if (!this.lista.isEmpty() && this.cursor) {
            // Insertar después del cursor
            newNode.next = this.cursor.next;
            newNode.prev = this.cursor;
            if (this.cursor.next) {
                this.cursor.next.prev = newNode;
            } else {
                // Si cursor está al final, actualizamos tail
                this.lista['tail'] = newNode;
            }
            this.cursor.next = newNode;
        } else {
            // Si la lista está vacía o no hay cursor, agregar al final
            this.lista.add(palabra);
            // Si es el primer nodo, el cursor apunta a él
            if (!this.cursor && this.lista['head']) {
                this.cursor = this.lista['head'];
            }
        }
    }

    moverDerecha(): void {
        if (this.cursor && this.cursor.next) {
            this.cursor = this.cursor.next;
        }
    }

    moverIzquierda(): void {
        if (this.cursor && this.cursor.prev) {
            this.cursor = this.cursor.prev;
        }
    }

    borrar(): void {
        if (!this.cursor || this.lista.isEmpty()) {
            console.log("Nada que borrar o cursor fuera de rango.");
            return;
        }

        const nodeToDelete = this.cursor;
        // Mover cursor antes de borrar
        if (nodeToDelete.prev) {
            this.cursor = nodeToDelete.prev;
        } else if (nodeToDelete.next) {
            this.cursor = nodeToDelete.next;
        } else {
            // Se borró el único nodo
            this.cursor = null;
        }

        // Ahora borramos el nodo
        if (nodeToDelete.prev) {
            nodeToDelete.prev.next = nodeToDelete.next;
        } else {
            this.lista['head'] = nodeToDelete.next;
        }

        if (nodeToDelete.next) {
            nodeToDelete.next.prev = nodeToDelete.prev;
        } else {
            this.lista['tail'] = nodeToDelete.prev;
        }
    }

    mostrarEstado(): void {
        console.log("Estado actual del texto:");
        this.lista.printForward();
        if (this.cursor) {
            console.log(`Cursor está en: "${this.cursor.data}"`);
        } else {
            console.log("Cursor está fuera de rango (lista vacía).");
        }
        console.log("---");
    }
}

// Ejemplo 2: Gestor de Ventanas de una Aplicación (Con Historial)
// Descripción: Permite abrir ventanas, cerrar la ventana actual, y navegar entre ventanas.
// Entrada: Un array de comandos ("O <nombre>" para abrir, "C" para cerrar,
// "N" para siguiente, "P" para anterior).
// Salida: Imprime la ventana actual tras cada comando.
class GestorVentanas {
    private lista: DoublyLinkedList<string>;
    private ventanaActual: DoublyLinkedListNode<string> | null;

    constructor() {
        this.lista = new DoublyLinkedList<string>();
        this.ventanaActual = null;
    }

    abrir(nombre: string): void {
        const newNode = new DoublyLinkedListNode(nombre);
        if (this.ventanaActual) {
            // Insertar nueva ventana después de la actual
            newNode.next = this.ventanaActual.next;
            newNode.prev = this.ventanaActual;
            if (this.ventanaActual.next) {
                this.ventanaActual.next.prev = newNode;
            } else {
                this.lista['tail'] = newNode;
            }
            this.ventanaActual.next = newNode;
        } else {
            // Si no hay ventanas, es la primera
            this.lista.add(nombre);
            this.ventanaActual = this.lista['head'];
        }
    }

    cerrar(): void {
        if (!this.ventanaActual || this.lista.isEmpty()) {
            console.log("Sin ventanas para cerrar.");
            return;
        }

        const nodeToDelete = this.ventanaActual;
        // Mover la ventana actual antes de borrar
        if (nodeToDelete.prev) {
            this.ventanaActual = nodeToDelete.prev;
        } else if (nodeToDelete.next) {
            this.ventanaActual = nodeToDelete.next;
        } else {
            // Se cerró la última ventana
            this.ventanaActual = null;
        }

        // Borrar el nodo
        if (nodeToDelete.prev) {
            nodeToDelete.prev.next = nodeToDelete.next;
        } else {
            this.lista['head'] = nodeToDelete.next;
        }

        if (nodeToDelete.next) {
            nodeToDelete.next.prev = nodeToDelete.prev;
        } else {
            this.lista['tail'] = nodeToDelete.prev;
        }
    }

    siguiente(): void {
        if (this.ventanaActual && this.ventanaActual.next) {
            this.ventanaActual = this.ventanaActual.next;
        }
    }

    anterior(): void {
        if (this.ventanaActual && this.ventanaActual.prev) {
            this.ventanaActual = this.ventanaActual.prev;
        }
    }

    mostrarVentanaActual(): void {
        if (this.ventanaActual) {
            console.log(`Ventana actual: ${this.ventanaActual.data}`);
        } else {
            console.log("Sin ventanas abiertas.");
        }
    }
}

// --- Ejecución de Ejemplos ---

console.log("--- Ejemplo 1: Editor de Texto con Cursor ---");
const editor = new EditorTexto();
editor.insertar("Hola");
editor.insertar("mundo");
editor.mostrarEstado(); // Lista: Hola, mundo. Cursor en "mundo"
editor.moverIzquierda();
editor.insertar("gran");
editor.mostrarEstado(); // Lista: Hola, gran, mundo. Cursor en "gran"
editor.borrar(); // Borra "gran"
editor.mostrarEstado(); // Lista: Hola, mundo. Cursor en "Hola"

console.log("\n--- Ejemplo 2: Gestor de Ventanas ---");
const gestor = new GestorVentanas();
gestor.abrir("Ventana1");
gestor.abrir("Ventana2");
gestor.abrir("Ventana3");
gestor.mostrarVentanaActual(); // Ventana3
gestor.anterior();
gestor.mostrarVentanaActual(); // Ventana2
gestor.cerrar(); // Cierra Ventana2
gestor.mostrarVentanaActual(); // Ventana1 (se movió hacia atrás)
gestor.siguiente();
gestor.mostrarVentanaActual(); // Ventana3 (se movió hacia adelante)
gestor.cerrar(); // Cierra Ventana3
gestor.mostrarVentanaActual(); // Ventana1
gestor.cerrar(); // Cierra Ventana1
gestor.mostrarVentanaActual(); // Sin ventanas abiertas
gestor.cerrar(); // Intenta cerrar sin ventanas
