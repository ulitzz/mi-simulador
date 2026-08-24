// SIMULADOR: TIENDA DE ITEMS CON PRESUPUESTO LIMITADO

// Variables globales
let saldoDisponible = 1500;
let continuarComprando = true;

// Precios
const PRECIO_CASCO = 300;
const PRECIO_CHALECO = 500;
const PRECIO_MEDKIT = 200;

alert(`¡Bienvenido al shop! Tu saldo inicial es de: $${saldoDisponible}`);

// BUCLE: Se repite la tienda hasta que el usuario quiera salir o se quede sin dinero
while (continuarComprando && saldoDisponible > 0) {
    
    // Captura de opción con prompt
    const seleccion = prompt(
        `Tu saldo actual es: $${saldoDisponible}\n\n` +
        `Escribí el número del ítem que querés comprar:\n` +
        `1. Casco ($${PRECIO_CASCO})\n` +
        `2. Chaleco ($${PRECIO_CHALECO})\n` +
        `3. Kit Médico ($${PRECIO_MEDKIT})\n` +
        `4. Salir de la tienda (o escribí ESC)`
    );

    // Se valida la opción elegida mediante SWITCH / IF-ELSE
    if (seleccion === null || seleccion.toUpperCase() === "ESC" || seleccion === "4") {
        continuarComprando = false;
        alert("¡Gracias por venir al shop! Te esperamos de vuelta.");
        console.log("El usuario finalizó la compra por su cuenta.");
    } else {
        // Evaluacion de las opciones con un switch
        switch (seleccion) {
            case "1":
                if (saldoDisponible >= PRECIO_CASCO) {
                    saldoDisponible -= PRECIO_CASCO;
                    alert(`Compraste un Casco por $${PRECIO_CASCO}. Saldo restante: $${saldoDisponible}`);
                    console.log(`[Compra exitosa] Casco - $${PRECIO_CASCO}`);
                } else {
                    alert("❌ Saldo insuficiente para comprar el Casco.");
                    console.log("Intento de compra fallido: Saldo insuficiente (Casco).");
                }
                break;

            case "2":
                if (saldoDisponible >= PRECIO_CHALECO) {
                    saldoDisponible -= PRECIO_CHALECO;
                    alert(`Compraste un Chaleco por $${PRECIO_CHALECO}. Saldo restante: $${saldoDisponible}`);
                    console.log(`[Compra exitosa] Chaleco - $${PRECIO_CHALECO}`);
                } else {
                    alert("❌ Saldo insuficiente para comprar el Chaleco.");
                    console.log("Intento de compra fallido: Saldo insuficiente (Chaleco).");
                }
                break;

            case "3":
                if (saldoDisponible >= PRECIO_MEDKIT) {
                    saldoDisponible -= PRECIO_MEDKIT;
                    alert(`Compraste un Medkit por $${PRECIO_MEDKIT}. Saldo restante: $${saldoDisponible}`);
                    console.log(`[Compra exitosa] Medkit - $${PRECIO_MEDKIT}`);
                } else {
                    alert("❌ Saldo insuficiente para comprar el Medkit.");
                    console.log("Intento de compra fallido: Saldo insuficiente (Medkit).");
                }
                break;

            default:
                alert("⚠️ Opción no válida. Por favor, elegí un número del 1 al 4 o escribí 'ESC'.");
                console.log(`Entrada no válida ingresada: ${seleccion}`);
                break;
        }

        // Si se quedó sin saldo justo después de una compra, cortamos el bucle aquí
        if (saldoDisponible <= 0) {
            alert("Te quedaste sin saldo disponible. ¡Gracias por tu compra!");
            console.log("Simulador finalizado por saldo agotado.");
        }
    }
}

// Salida final del proceso
console.log(`Resumen de la sesión -> Saldo final en cuenta: $${saldoDisponible}`);