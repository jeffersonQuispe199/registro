let estudiantes = [];
let totalAsistencias = 0;
let totalFaltas = 0;

function registrarAsistencia() {
    const nombre = document.getElementById('nombre').value.trim();
    if (nombre === '') {
        alert('Por favor ingrese un nombre');
        return;
    }

    let estudiante = estudiantes.find(e => e.nombre === nombre);
    if (!estudiante) {
        estudiante = {
            nombre: nombre,
            asistencias: 0,
            faltas: 0
        };
        estudiantes.push(estudiante);
    }

    estudiante.asistencias += 0;
    totalAsistencias += 0;

    actualizarTabla();
    actualizarResumen();
    document.getElementById('nombre').value = ''; // Limpiar el campo
    actualizarSelectEstudiantes(); // Actualizar el select
}

function Asistencia() {
    const nombre = document.getElementById('nombre').value.trim();
    if (nombre === '') {
        alert('Por favor ingrese un nombre');
        return;
    }

    let estudiante = estudiantes.find(e => e.nombre === nombre);
    if (!estudiante) {
        estudiante = {
            nombre: nombre,
            asistencias: 0,
            faltas: 0
        };
        estudiantes.push(estudiante);
    }

    estudiante.asistencias += 0;
    totalAsistencias += 0;

    actualizarTabla();
    actualizarResumen();
    document.getElementById('nombre').value = ''; // Limpiar el campo
    actualizarSelectEstudiantes(); // Actualizar el select
}

function registrarAsistenciaManual() {
    const select = document.getElementById('selectEstudiantes');
    const nombreEstudiante = select.value;

    if (nombreEstudiante === '') {
        alert('Por favor seleccione un estudiante');
        return;
    }

    const estudiante = estudiantes.find(e => e.nombre === nombreEstudiante);
    if (estudiante) {
        estudiante.asistencias += 1;
        totalAsistencias += 1;
        actualizarTabla();
        actualizarResumen();
    }
}
function eliminarAsistenciaManual() {
    const select = document.getElementById('selectEstudiantes');
    const nombreEstudiante = select.value;

    if (nombreEstudiante === '') {
        alert('Por favor seleccione un estudiante');
        return;
    }

    const estudiante = estudiantes.find(e => e.nombre === nombreEstudiante);
    if (estudiante) {
        estudiante.asistencias -= 1;
        totalAsistencias -= 1;
        actualizarTabla();
        actualizarResumen();
    }
}

function registrarFalta(nombre) {
    const estudiante = estudiantes.find(e => e.nombre === nombre);
    if (estudiante) {
        estudiante.faltas += 1;
        totalFaltas += 1;
    }

    actualizarTabla();
    actualizarResumen();
}

function eliminarFalta(nombre) {
    const estudiante = estudiantes.find(e => e.nombre === nombre);
    if (estudiante) {
        estudiante.faltas -= 1;
        totalFaltas -= 1;
    }

    actualizarTabla();
    actualizarResumen();
}

function eliminarEstudiante(nombre) {
    estudiantes = estudiantes.filter(e => e.nombre !== nombre);
    totalAsistencias = 0;
    totalFaltas = 0;
    estudiantes.forEach(e => {
        totalAsistencias += e.asistencias;
        totalFaltas += e.faltas;
    });

    actualizarTabla();
    actualizarResumen();
    actualizarSelectEstudiantes(); // Actualizar el select después de eliminar
}

function actualizarTabla() {
    const tabla = document.getElementById('tablaAsistencias');
    tabla.innerHTML = ''; // Limpiar tabla antes de actualizar

    estudiantes.forEach(estudiante => {
        const row = document.createElement('tr');

        row.innerHTML = `
            <td>${estudiante.nombre}</td>
            <td>${estudiante.asistencias}</td>
            <td>${estudiante.faltas}</td>
            <td>
           
            <button onclick="registrarFalta('${estudiante.nombre}')">Registrar Falta</button>
            <button onclick="eliminarFalta('${estudiante.nombre}')">Eliminar</button>
            </td>
        `;
        tabla.appendChild(row);
    });
}

function actualizarResumen() {
    document.getElementById('totalAsistencias').textContent = totalAsistencias;
    document.getElementById('totalFaltas').textContent = totalFaltas;
}


function generarPdf() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Encabezado
    doc.setFillColor(170, 0, 0); // Color rojo de la cooperativa
    doc.rect(0, 0, 210, 40, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text('EL TRANSITO DE CHILLOGALLO', 105, 20, { align: 'center' });
    doc.setFontSize(14);
    doc.text('Reporte General de Asistencias', 105, 30, { align: 'center' });

    // Fecha del reporte
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(10);
    const fecha = new Date().toLocaleDateString();
    doc.text(`Fecha de emisión: ${fecha}`, 14, 50);

    // Tabla de datos
    let y = 65;
    doc.setFont(undefined, 'bold');
    doc.text('Socio / Unidad', 14, y);
    doc.text('Asistencias', 100, y);
    doc.text('Faltas', 140, y);
    
    doc.line(14, y + 2, 196, y + 2); // Línea divisoria
    y += 10;

    doc.setFont(undefined, 'normal');
    estudiantes.forEach(estudiante => {
        doc.text(`${estudiante.nombre}`, 14, y);
        doc.text(`${estudiante.asistencias}`, 100, y);
        doc.text(`${estudiante.faltas}`, 140, y);
        y += 8;
        
        // Crear nueva página si se acaba el espacio
        if (y > 270) {
            doc.addPage();
            y = 20;
        }
    });

    // Resumen Final
    y += 10;
    doc.setFillColor(240, 240, 240);
    doc.rect(14, y, 182, 20, 'F');
    doc.setFont(undefined, 'bold');
    doc.text(`TOTAL ASISTENCIAS: ${totalAsistencias}`, 20, y + 12);
    doc.text(`TOTAL FALTAS: ${totalFaltas}`, 100, y + 12);

    doc.save(`Reporte_Transito_${fecha}.pdf`);
}


function actualizarSelectEstudiantes() {
    const select = document.getElementById('selectEstudiantes');
    select.innerHTML = `<option value="">--Seleccionar--</option>`; // Resetear opciones

    estudiantes.forEach(estudiante => {
        const option = document.createElement('option');
        option.value = estudiante.nombre;
        option.textContent = estudiante.nombre;
        select.appendChild(option);
    });
}
