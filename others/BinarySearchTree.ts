interface TreeNode {
    key: number;
    left: TreeNode | null;
    right: TreeNode | null;
}

class BinarySearchTree {
    private root: TreeNode | null;

    constructor() {
        this.root = null;
    }

    // Inserta un nuevo nodo
    insert(key: number): void {
        this.root = this.insertNode(this.root, key);
    }

    private insertNode(node: TreeNode | null, key: number): TreeNode {
        if (node === null) {
            return { key, left: null, right: null };
        }

        if (key < node.key) {
            node.left = this.insertNode(node.left, key);
        } else if (key > node.key) {
            node.right = this.insertNode(node.right, key);
        }
        // Si key === node.key, no lo inserta (evita duplicados)

        return node;
    }

    // Busca un nodo
    search(key: number): boolean {
        return this.searchNode(this.root, key);
    }

    private searchNode(node: TreeNode | null, key: number): boolean {
        if (node === null) {
            return false;
        }

        if (key === node.key) {
            return true;
        } else if (key < node.key) {
            return this.searchNode(node.left, key);
        } else {
            return this.searchNode(node.right, key);
        }
    }

    // Obtiene el nodo con la clave mínima
    minimum(): number | undefined {
        const minNode = this.findMinNode(this.root);
        return minNode ? minNode.key : undefined;
    }

    private findMinNode(node: TreeNode | null): TreeNode | null {
        if (!node) {
            return null;
        }
        while (node.left) {
            node = node.left;
        }
        return node;
    }

    // Obtiene el nodo con la clave máxima
    maximum(): number | undefined {
        const maxNode = this.findMaxNode(this.root);
        return maxNode ? maxNode.key : undefined;
    }

    private findMaxNode(node: TreeNode | null): TreeNode | null {
        if (!node) {
            return null;
        }
        while (node.right) {
            node = node.right;
        }
        return node;
    }

    // Recorrido Inorder (Izquierda, Raíz, Derecha)
    inorderTraversal(): number[] {
        const result: number[] = [];
        this.inorder(this.root, result);
        return result;
    }

    private inorder(node: TreeNode | null, result: number[]): void {
        if (node) {
            this.inorder(node.left, result);
            result.push(node.key);
            this.inorder(node.right, result);
        }
    }

    // Recorrido Preorder (Raíz, Izquierda, Derecha)
    preorderTraversal(): number[] {
        const result: number[] = [];
        this.preorder(this.root, result);
        return result;
    }

    private preorder(node: TreeNode | null, result: number[]): void {
        if (node) {
            result.push(node.key);
            this.preorder(node.left, result);
            this.preorder(node.right, result);
        }
    }

    // Recorrido Postorder (Izquierda, Derecha, Raíz)
    postorderTraversal(): number[] {
        const result: number[] = [];
        this.postorder(this.root, result);
        return result;
    }

    private postorder(node: TreeNode | null, result: number[]): void {
        if (node) {
            this.postorder(node.left, result);
            this.postorder(node.right, result);
            result.push(node.key);
        }
    }
}

// --- Ejemplo de uso ---
const bst = new BinarySearchTree();
bst.insert(26);
bst.insert(14);
bst.insert(38);
bst.insert(10);
bst.insert(19);
bst.insert(30);
bst.insert(42);

console.log("Inorder (debe estar ordenado):", bst.inorderTraversal()); // [10, 14, 19, 26, 30, 38, 42]
console.log("Preorder:", bst.preorderTraversal()); // [26, 14, 10, 19, 38, 30, 42]
console.log("Postorder:", bst.postorderTraversal()); // [10, 19, 14, 30, 42, 38, 26]

console.log("Buscar 19:", bst.search(19)); // true
console.log("Buscar 25:", bst.search(25)); // false
console.log("Mínimo:", bst.minimum()); // 10
console.log("Máximo:", bst.maximum()); // 42