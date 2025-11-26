class BinarySearchTree {
    constructor() {
        this.root = null;
    }
    // Inserta un nuevo nodo
    insert(key) {
        this.root = this.insertNode(this.root, key);
    }
    insertNode(node, key) {
        if (node === null) {
            return { key, left: null, right: null };
        }
        if (key < node.key) {
            node.left = this.insertNode(node.left, key);
        }
        else if (key > node.key) {
            node.right = this.insertNode(node.right, key);
        }
        // Si key === node.key, no lo inserta (evita duplicados)
        return node;
    }
    // Busca un nodo
    search(key) {
        return this.searchNode(this.root, key);
    }
    searchNode(node, key) {
        if (node === null) {
            return false;
        }
        if (key === node.key) {
            return true;
        }
        else if (key < node.key) {
            return this.searchNode(node.left, key);
        }
        else {
            return this.searchNode(node.right, key);
        }
    }
    // Obtiene el nodo con la clave mínima
    minimum() {
        const minNode = this.findMinNode(this.root);
        return minNode ? minNode.key : undefined;
    }
    findMinNode(node) {
        if (!node) {
            return null;
        }
        while (node.left) {
            node = node.left;
        }
        return node;
    }
    // Obtiene el nodo con la clave máxima
    maximum() {
        const maxNode = this.findMaxNode(this.root);
        return maxNode ? maxNode.key : undefined;
    }
    findMaxNode(node) {
        if (!node) {
            return null;
        }
        while (node.right) {
            node = node.right;
        }
        return node;
    }
    // Recorrido Inorder (Izquierda, Raíz, Derecha)
    inorderTraversal() {
        const result = [];
        this.inorder(this.root, result);
        return result;
    }
    inorder(node, result) {
        if (node) {
            this.inorder(node.left, result);
            result.push(node.key);
            this.inorder(node.right, result);
        }
    }
    // Recorrido Preorder (Raíz, Izquierda, Derecha)
    preorderTraversal() {
        const result = [];
        this.preorder(this.root, result);
        return result;
    }
    preorder(node, result) {
        if (node) {
            result.push(node.key);
            this.preorder(node.left, result);
            this.preorder(node.right, result);
        }
    }
    // Recorrido Postorder (Izquierda, Derecha, Raíz)
    postorderTraversal() {
        const result = [];
        this.postorder(this.root, result);
        return result;
    }
    postorder(node, result) {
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
