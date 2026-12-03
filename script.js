class Atleta {
    constructor(dorsal, nombre, apellidos, categoria, especialidad, edad, mejor_marca) {
        this.dorsal = dorsal;
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.categoria = categoria;
        this.especialidad = especialidad;
        this.edad = edad;
        this.mejor_marca = mejor_marca;
    }

    toString() {
        return "Dorsal: " + this.dorsal + ", Nombre: " + this.nombre + ", Apellidos: " + this.apellidos + ", Categoria: " + this.categoria + ", Especialidad: " + this.especialidad + ", Edad: " + this.edad + ", Mejor marca: " + this.mejor_marca;
    }
}

const a1 = new Atleta(11, "Paco", "Rodriguez Diaz", "Sub-16", "100 metros", 16, 8.2);
const a2 = new Atleta(12, "Maria", "Rodriguez Diaz", "Sub-18", "400 metros", 18, 5.5);
const a3 = new Atleta(13, "Carlos", "Rodriguez Diaz", "Sub-16", "100 metros", 15, 7.3);
const a4 = new Atleta(14, "Lucia", "Rodriguez Diaz", "Sub-18", "400 metros", 17, 9.6);
const a5 = new Atleta(15, "Antonio", "Rodriguez Diaz", "Sub-16", "100 metros", 14, 6.1);
const a6 = new Atleta(16, "Carmen", "Rodriguez Diaz", "Sub-20", "400 metros", 20, 8.4);
const a7 = new Atleta(17, "Javier", "Rodriguez Diaz", "Sub-16", "100 metros", 16, 4.9);
const a8 = new Atleta(18, "Elena", "Rodriguez Diaz", "Sub-18", "1.500 metros", 18, 7.5);
const a9 = new Atleta(19, "Daniel", "Rodriguez Diaz", "Sub-16", "1.500 metros", 13, 10.0);
const a10 = new Atleta(20, "Ana", "Rodriguez Diaz", "Sub-18", "100 metros", 17, 6.8);
const a11 = new Atleta(21, "Manuel", "Rodriguez Diaz", "Sub-20", "400 metros", 19, 5.1);
const a12 = new Atleta(22, "Paula", "Rodriguez Diaz", "Senior", "Maratón", 26, 9.8);
const a13 = new Atleta(23, "Alejandro", "Rodriguez Diaz", "Sub-16", "100 metros", 16, 7.8);
const a14 = new Atleta(24, "Sofia", "Rodriguez Diaz", "Sub-20", "Maratón", 20, 8.2);
const a15 = new Atleta(25, "Adrian", "Rodriguez Diaz", "Sub-16", "Salto de longitud", 16, 3.3);
const a16 = new Atleta(26, "Claudia", "Rodriguez Diaz", "Senior", "100 metros", 22, 9.9);
const a17 = new Atleta(27, "Sergio", "Rodriguez Diaz", "Sub-16", "Salto de longitud", 16, 6.6);
const a18 = new Atleta(28, "Marta", "Rodriguez Diaz", "Sub-20", "100 metros", 19, 7.4);
const a19 = new Atleta(29, "David", "Rodriguez Diaz", "Sub-18", "Salto de longitud", 17, 4.4);
const a20 = new Atleta(30, "Isabel", "Rodriguez Diaz", "Sub-16", "100 metros", 16, 9.1);


const atletas = [
    a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15, a16, a17, a18, a19, a20
];

function vaciar_tabla() {
    document.getElementById("cuerpo-tabla-atletas").innerHTML = "";
}

function imprimir_tabla(lista) {
    vaciar_tabla();
    const cuerpo = document.getElementById("cuerpo-tabla-atletas");

    lista.forEach(atleta => {
        const fila = document.createElement("tr");
        [atleta.nombre, atleta.apellidos, atleta.categoria, atleta.edad,
            atleta.especialidad, atleta.dorsal, atleta.mejor_marca].forEach(dato => {
            const celda = document.createElement("td");
            celda.textContent = dato;
            fila.appendChild(celda);
        });
        cuerpo.appendChild(fila);
        NumeroAtletas();
    });
}
imprimir_tabla(atletas);

//Buscar atletas por categoría: Al pulsar el botón correspondiente, se solicitará
//mediante prompt() una categoría y se mostrarán únicamente los atletas que
//pertenezcan a ella.

function filtrar_categoria() {
        const categoria = window.prompt("introduce la categoria ");
        if (categoria === null || categoria.trim() === "") return;
        const atletasFiltrados = atletas
        .filter(atleta => atleta.categoria.toLowerCase().includes(categoria.trim().toLowerCase()))
    imprimir_tabla(atletasFiltrados);
}

//Mostrar todos los atletas: Se incorporará un botón que permita recuperar el
//listado completo de atletas, independientemente de los filtros aplicados
//anteriormente

function resetear_tabla(){
    imprimir_tabla(atletas);
}


//Calcular estadísticas del club: Se deberán mostrar los siguientes datos
//estadísticos: La edad media de todos los atletas. El atleta con mayor edad. El
//atleta con menor edad

function CalcularEstadistica(lista = atletas) {
    if (lista.length === 0) return;
    const edadMedia = lista.reduce((total, atleta) => total + atleta.edad, 0) / lista.length;
    const atletaMayorEdad = lista.reduce((mayor, atleta) => atleta.edad > mayor.edad ? atleta : mayor);
    const atletaMenorEdad = lista.reduce((menor, atleta) => atleta.edad < menor.edad ? atleta : menor);
    const mensaje = `La edad media es: ${edadMedia.toFixed(2)} años ` +
        `el atleta de mayor edad es: ${atletaMayorEdad.nombre} (${atletaMayorEdad.edad} años) ` +
        `el atleta de menor edad es: ${atletaMenorEdad.nombre} (${atletaMenorEdad.edad} años)`;
    const msgEstadistica = document.getElementById("msg-estadisticas");
    msgEstadistica.textContent = mensaje;
}

//Incorporar un nuevo atleta: Mediante un botón, se solicitarán todos los datos
//necesarios para registrar un nuevo atleta. Una vez introducidos, se añadirá al
//array y se actualizará automáticamente la tabla. Se deberá comprobar que el
//dorsal no esté ya asignado a otro atleta.

function añadir_Atleta(lista = atletas){
    let nombre = window.prompt("Introduce el nombre: ");
    let apellidos = window.prompt("Introduce los apellidos: ");
    let categoria = window.prompt("Introduce la categoria: ");
    let edad = parseInt(window.prompt("Introduce la edad: "));
    let especialidad = window.prompt("Introduce la especialidad: ");
    let dorsal = parseInt(window.prompt("Introduce el dorsal: "));
    let mejor_marca = parseFloat(window.prompt("Introduce la mejor marca: "));

    if (lista.some(atleta => atleta.dorsal === dorsal)) {
        window.alert("el dorsal ya esta asignado.");
        return;
    }

    const atletaNuevo = new Atleta(dorsal, nombre.trim(), apellidos.trim(), categoria.trim(), especialidad.trim(), edad, mejor_marca);
    lista.push(atletaNuevo);
    imprimir_tabla(lista);
}


//Dar de baja a un atleta: Se solicitará mediante prompt() el dorsal del atleta que
//se desea eliminar. Si existe, se eliminará del array y se actualizará la tabla. Si no
//existe, se mostrará un mensaje informativo.

function eliminar_Atleta(lista = atletas){
    let dorsal = parseInt(window.prompt("Introduce el dorsal del atleta que quieres eliminar: "));
    const EliminarAtleta = lista.findIndex(atleta => atleta.dorsal === dorsal);

    if (EliminarAtleta === -1) {
        window.alert("no existe ese dorsal");
        return;
    }

    lista.splice(EliminarAtleta, 1);
    imprimir_tabla(lista);
}

//Mostrar información del listado: Debajo de la tabla aparecerá un contador con
//el siguiente formato: "Se muestran n de x atletas registrados". El primer valor
//indicará el número de atletas visibles en ese momento y el segundo el número
//total de atletas registrados.

function NumeroAtletas(lista = atletas) {
    const mensaje = `Hay registrados ${lista.length} de ${atletas.length} atletas`;
    const msgcontador = document.getElementById("msg-contador");
    msgcontador.textContent = mensaje;
}

//Mejorar las marcas personales: Se añadirá un botón que permita mejorar las
//marcas personales de los atletas. Al pulsarlo, se solicitará mediante prompt() un
//porcentaje de mejora que se aplicará a todas las marcas numéricas del listado. Se
//tendrá en cuenta que, en las pruebas de atletismo medidas en tiempo, una mejora
//implica reducir el tiempo registrado.

function mejorarMarca(lista = atletas){
    const porcentaje = window.prompt("Introduce el porcentaje % para mejorar la marca: ");
    if (porcentaje < 0 || porcentaje > 100)
        return;
    lista.forEach(atleta => {atleta.mejor_marca = atleta.mejor_marca * 1 - porcentaje / 100;});
    
    imprimir_tabla(lista);
}