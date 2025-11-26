class HashTable {
    constructor(capacity = 16) {
        this.capacity = capacity;
        this.buckets = new Array(capacity).fill(null);
        this.size = 0;
    }
    // Función hash simple (método de división)
    hash(key) {
        // Esta implementación asume que K puede ser convertido a string o number
        // Para claves complejas, se debe implementar una función de hash más robusta
        const stringKey = String(key);
        let hashValue = 0;
        for (let i = 0; i < stringKey.length; i++) {
            // Suma el código ASCII de cada carácter y aplica el módulo
            hashValue = (hashValue * 31 + stringKey.charCodeAt(i)) % this.capacity;
        }
        return Math.abs(hashValue); // Asegura que sea positivo
    }
    // Inserta o actualiza un par clave-valor
    put(key, value) {
        const index = this.hash(key);
        const newNode = { key, value, next: null };
        if (!this.buckets[index]) {
            // El slot está vacío, inserta directamente
            this.buckets[index] = newNode;
            this.size++;
        }
        else {
            // El slot tiene nodos, busca si la clave ya existe
            let current = this.buckets[index];
            while (current) {
                if (current.key === key) {
                    // Clave encontrada, actualiza el valor
                    current.value = value;
                    return;
                }
                if (!current.next) {
                    // Llegó al final de la lista, agrega el nuevo nodo
                    current.next = newNode;
                    this.size++;
                    return;
                }
                current = current.next;
            }
        }
    }
    // Busca un valor por su clave
    get(key) {
        const index = this.hash(key);
        let current = this.buckets[index];
        while (current) {
            if (current.key === key) {
                return current.value;
            }
            current = current.next;
        }
        return undefined; // Clave no encontrada
    }
    // Elimina un par clave-valor
    remove(key) {
        const index = this.hash(key);
        let current = this.buckets[index];
        let prev = null;
        while (current) {
            if (current.key === key) {
                if (prev) {
                    // No es el primer nodo de la lista
                    prev.next = current.next;
                }
                else {
                    // Es el primer nodo de la lista
                    this.buckets[index] = current.next;
                }
                this.size--;
                return true;
            }
            prev = current;
            current = current.next;
        }
        return false; // Clave no encontrada
    }
    // Verifica si la tabla contiene una clave
    containsKey(key) {
        return this.get(key) !== undefined;
    }
    getSize() {
        return this.size;
    }
    getCapacity() {
        return this.capacity;
    }
    // Factor de carga
    getLoadFactor() {
        return this.size / this.capacity;
    }
}
// --- Ejemplo de uso ---
const hashTableExample = new HashTable(5); // Capacidad inicial pequeña para ejemplo
hashTableExample.put("apple", 10);
hashTableExample.put("banana", 20);
hashTableExample.put("orange", 30);
console.log("Valor de 'apple':", hashTableExample.get("apple")); // 10
console.log("Valor de 'grape':", hashTableExample.get("grape")); // undefined
hashTableExample.put("apple", 15); // Actualiza el valor
console.log("Nuevo valor de 'apple':", hashTableExample.get("apple")); // 15
console.log("Tamaño:", hashTableExample.getSize()); // 3
console.log("Factor de carga:", hashTableExample.getLoadFactor()); // 3/5 = 0.6
