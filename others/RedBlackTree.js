class RedBlackTree {
    constructor() {
        // El nodo NIL es negro y se reutiliza
        this.NIL = { key: -1, color: 'BLACK', left: null, right: null, parent: null };
        this.root = this.NIL;
    }
    rotateLeft(x) {
        const y = x.right;
        x.right = y.left;
        if (y.left !== this.NIL) {
            y.left.parent = x;
        }
        y.parent = x.parent;
        if (x.parent === this.NIL) {
            this.root = y;
        }
        else if (x === x.parent.left) {
            x.parent.left = y;
        }
        else {
            x.parent.right = y;
        }
        y.left = x;
        x.parent = y;
    }
    rotateRight(y) {
        const x = y.left;
        y.left = x.right;
        if (x.right !== this.NIL) {
            x.right.parent = y;
        }
        x.parent = y.parent;
        if (y.parent === this.NIL) {
            this.root = x;
        }
        else if (y === y.parent.right) {
            y.parent.right = x;
        }
        else {
            y.parent.left = x;
        }
        x.right = y;
        y.parent = x;
    }
    insertFixup(node) {
        while (node.parent && node.parent.color === 'RED') {
            let uncle;
            if (node.parent === node.parent.parent.left) {
                uncle = node.parent.parent.right;
                // Caso 1: Tío es rojo
                if (uncle.color === 'RED') {
                    node.parent.color = 'BLACK';
                    uncle.color = 'BLACK';
                    node.parent.parent.color = 'RED';
                    node = node.parent.parent;
                }
                else {
                    // Caso 2: Tío es negro, nodo es hijo derecho
                    if (node === node.parent.right) {
                        node = node.parent;
                        this.rotateLeft(node);
                    }
                    // Caso 3: Tío es negro, nodo es hijo izquierdo
                    node.parent.color = 'BLACK';
                    node.parent.parent.color = 'RED';
                    this.rotateRight(node.parent.parent);
                }
            }
            else { // Espejo de los casos anteriores
                uncle = node.parent.parent.left;
                if (uncle.color === 'RED') {
                    node.parent.color = 'BLACK';
                    uncle.color = 'BLACK';
                    node.parent.parent.color = 'RED';
                    node = node.parent.parent;
                }
                else {
                    if (node === node.parent.left) {
                        node = node.parent;
                        this.rotateRight(node);
                    }
                    node.parent.color = 'BLACK';
                    node.parent.parent.color = 'RED';
                    this.rotateLeft(node.parent.parent);
                }
            }
        }
        this.root.color = 'BLACK'; // La raíz siempre debe ser negra
    }
    insert(key) {
        let node = { key, color: 'RED', left: this.NIL, right: this.NIL, parent: this.NIL };
        let current = this.root;
        let parent = this.NIL;
        while (current !== this.NIL && current !== null) {
            parent = current;
            if (node.key < current.key) {
                current = current.left;
            }
            else {
                current = current.right;
            }
        }
        node.parent = parent;
        if (parent === this.NIL) {
            this.root = node;
        }
        else if (node.key < parent.key) {
            parent.left = node;
        }
        else {
            parent.right = node;
        }
        if (node.parent === this.NIL) {
            node.color = 'BLACK'; // Si es la primera inserción
            return;
        }
        this.insertFixup(node); // Corrige las propiedades del RBT
    }
    // Método para recorrer y mostrar el árbol (similar al BST)
    inorderHelper(node, result) {
        if (node !== this.NIL) {
            this.inorderHelper(node.left, result);
            result.push({ key: node.key, color: node.color });
            this.inorderHelper(node.right, result);
        }
    }
    inorderTraversal() {
        const result = [];
        this.inorderHelper(this.root, result);
        return result;
    }
}
// --- Ejemplo de uso ---
const rbt = new RedBlackTree();
const sequence = [1, 2, 5, 10, 12, 16, 18, 22, 30, 45, 50];
sequence.forEach(key => rbt.insert(key));
console.log("Recorrido Inorder del Árbol Rojo-Negro (clave, color):", rbt.inorderTraversal());
// La estructura interna garantiza equilibrio, aunque no se vea claramente solo con el recorrido.
// Se mantiene la propiedad de BST (inorder está ordenado) y las propiedades de color.
