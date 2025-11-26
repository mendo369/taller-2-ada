class Queue {
    constructor() {
        this.items = [];
    }
    enqueue(element) {
        this.items.push(element);
    }
    dequeue() {
        return this.items.shift();
    }
    front() {
        return this.items[0];
    }
    isEmpty() {
        return this.items.length === 0;
    }
    size() {
        return this.items.length;
    }
    clear() {
        this.items = [];
    }
}
function planificarProcesosRR(N, K, procesos) {
    // Creamos una cola de procesos pendientes.
    const cola = new Queue();
    // Inicializamos la cola con los procesos de entrada.
    for (const proc of procesos) {
        cola.enqueue(proc);
    }
    const ordenFinalizacion = [];
    let tiempoActual = 0;
    while (!cola.isEmpty()) {
        // Sacamos el proceso al frente de la cola.
        const procActual = cola.dequeue();
        // Calculamos cuánto tiempo se ejecutará en este turno.
        const tiempoAEjecutar = Math.min(K, procActual.tiempoTotal);
        // Actualizamos el tiempo actual del sistema.
        tiempoActual += tiempoAEjecutar;
        // Reducimos el tiempo restante del proceso.
        procActual.tiempoTotal -= tiempoAEjecutar;
        // Si el proceso terminó (tiempo restante <= 0)
        if (procActual.tiempoTotal <= 0) {
            // Añadimos su ID al orden de finalización.
            ordenFinalizacion.push(procActual.id);
        }
        else {
            // Si no terminó, lo volvemos a encolar al final.
            cola.enqueue(procActual);
        }
    }
    return ordenFinalizacion;
}
// Ejemplo 2: Simulación de Atención en una Cola de Clientes
// Descripción: Clientes llegan y se atienden en orden de llegada.
// Entrada: Un array de comandos ("L <nombre>" para llegar, "A" para atender).
// Salida: Imprime el nombre del cliente atendido o "No hay clientes".
function simularColaClientes(comandos) {
    // Creamos una cola para almacenar los nombres de los clientes.
    const colaClientes = new Queue();
    for (const comando of comandos) {
        const partes = comando.split(' ');
        const accion = partes[0];
        if (accion === 'L') {
            // Comando "L <nombre>": Llega un cliente.
            const nombre = partes[1];
            colaClientes.enqueue(nombre);
            console.log(`${nombre} llegó a la cola. Tamaño actual: ${colaClientes.size()}`);
        }
        else if (accion === 'A') {
            // Comando "A": Atender al cliente al frente.
            if (colaClientes.isEmpty()) {
                console.log("No hay clientes para atender.");
            }
            else {
                const clienteAtendido = colaClientes.dequeue();
                console.log(`Atendiendo a: ${clienteAtendido}`);
            }
        }
        else {
            console.log(`Comando desconocido: ${comando}`);
        }
    }
}
// --- Ejecución de Ejemplos ---
console.log("--- Ejemplo 1: Planificación de Procesos (Round Robin) ---");
// Entrada: N=3, K=10, Procesos: A(30), B(15), C(5)
const procesosEntrada = [
    { id: 'A', tiempoTotal: 30, tiempoInicio: 0 }, // Supongamos tiempoInicio 0 para todos
    { id: 'B', tiempoTotal: 15, tiempoInicio: 0 },
    { id: 'C', tiempoTotal: 5, tiempoInicio: 0 },
];
const N = 3;
const K = 10;
const resultadoRR = planificarProcesosRR(N, K, procesosEntrada);
console.log(`Procesos terminaron en este orden: ${resultadoRR.join(', ')}`);
// Salida esperada: C, B, A
console.log("\n--- Ejemplo 2: Simulación de Cola de Clientes ---");
const comandosCliente = [
    "L Ana",
    "L Juan",
    "A", // Atiende a Ana
    "L Luis",
    "A", // Atiende a Juan
    "A", // Atiende a Luis
    "A" // No hay clientes
];
simularColaClientes(comandosCliente);
