class MaxHeap {
    private heap: number[];

    constructor() {
        this.heap = [];
    }

    // Intercambia dos elementos en el heap
    private swap(index1: number, index2: number): void {
        [this.heap[index1], this.heap[index2]] = [this.heap[index2], this.heap[index1]];
    }

    // Obtiene el índice del padre
    private getParentIndex(index: number): number {
        return Math.floor((index - 1) / 2);
    }

    // Obtiene el índice del hijo izquierdo
    private getLeftChildIndex(index: number): number {
        return 2 * index + 1;
    }

    // Obtiene el índice del hijo derecho
    private getRightChildIndex(index: number): number {
        return 2 * index + 2;
    }

    // Verifica si un índice tiene padre
    private hasParent(index: number): boolean {
        return this.getParentIndex(index) >= 0;
    }

    // Verifica si un índice tiene hijo izquierdo
    private hasLeftChild(index: number): boolean {
        return this.getLeftChildIndex(index) < this.heap.length;
    }

    // Verifica si un índice tiene hijo derecho
    private hasRightChild(index: number): boolean {
        return this.getRightChildIndex(index) < this.heap.length;
    }

    // Hace que el heap mantenga la propiedad Max-Heap hacia arriba
    private heapifyUp(index: number): void {
        let currentIndex = index;
        while (
            this.hasParent(currentIndex) &&
            this.heap[currentIndex] > this.heap[this.getParentIndex(currentIndex)]
        ) {
            this.swap(currentIndex, this.getParentIndex(currentIndex));
            currentIndex = this.getParentIndex(currentIndex);
        }
    }

    // Hace que el heap mantenga la propiedad Max-Heap hacia abajo
    private heapifyDown(index: number): void {
        let currentIndex = index;
        while (this.hasLeftChild(currentIndex)) {
            let largestChildIndex = this.getLeftChildIndex(currentIndex);

            if (
                this.hasRightChild(currentIndex) &&
                this.heap[this.getRightChildIndex(currentIndex)] > this.heap[largestChildIndex]
            ) {
                largestChildIndex = this.getRightChildIndex(currentIndex);
            }

            if (this.heap[currentIndex] >= this.heap[largestChildIndex]) {
                break; // La propiedad del heap ya se cumple
            }

            this.swap(currentIndex, largestChildIndex);
            currentIndex = largestChildIndex;
        }
    }

    // Inserta un nuevo valor en el heap
    insert(value: number): void {
        this.heap.push(value);
        this.heapifyUp(this.heap.length - 1);
    }

    // Extrae el valor máximo (la raíz)
    extractMax(): number | undefined {
        if (this.heap.length === 0) {
            return undefined;
        }

        const max = this.heap[0];
        this.heap[0] = this.heap[this.heap.length - 1]; // Mueve el último al inicio
        this.heap.pop(); // Elimina el último
        if (this.heap.length > 0) {
            this.heapifyDown(0); // Reorganiza desde la raíz
        }
        return max;
    }

    // Obtiene el valor máximo sin extraerlo
    peek(): number | undefined {
        if (this.heap.length === 0) {
            return undefined;
        }
        return this.heap[0];
    }

    // Construye un heap a partir de un array dado (BUILD-MAX-HEAP)
    buildHeap(array: number[]): void {
        this.heap = [...array]; // Copia el array
        // Comienza desde el último nodo no hoja y aplica heapifyDown
        for (let i = Math.floor(this.heap.length / 2) - 1; i >= 0; i--) {
            this.heapifyDown(i);
        }
    }

    // Ordena el array usando HeapSort
    heapSort(): number[] {
        const sortedArray: number[] = [];
        const originalHeap = [...this.heap]; // Guarda el estado original

        while (this.heap.length > 0) {
            sortedArray.unshift(this.extractMax()!); // Extrae el max y lo pone al inicio del resultado
        }

        this.heap = originalHeap; // Restaura el heap original
        return sortedArray;
    }

    size(): number {
        return this.heap.length;
    }

    isEmpty(): boolean {
        return this.size() === 0;
    }
}

// --- Ejemplo de uso ---
const maxHeap = new MaxHeap();
maxHeap.insert(10);
maxHeap.insert(5);
maxHeap.insert(20);
maxHeap.insert(15);

console.log("Max-Heap después de inserciones:", maxHeap); // Imprime el objeto con el array interno
console.log("Máximo extraído:", maxHeap.extractMax()); // 20
console.log("Nuevo máximo:", maxHeap.peek()); // 15

const arrayToSort = [4, 10, 3, 5, 1];
maxHeap.buildHeap(arrayToSort);
console.log("Array original:", arrayToSort);
console.log("Array ordenado con HeapSort:", maxHeap.heapSort()); // [1, 3, 4, 5, 10]