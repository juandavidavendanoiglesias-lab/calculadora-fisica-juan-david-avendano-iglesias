// Función para validar que los campos tengan números positivos
function validarCampos(...valores) {
    for(let valor of valores) {
        if(valor === "" || isNaN(valor)) {
            alert("Por favor, ingrese valores numéricos válidos.");
            return false;
        }
        if(valor < 0) {
            alert("Los valores no pueden ser negativos.");
            return false;
        }
    }
    return true;
}

// 1. Velocidad (v = d / t)
function calcularVelocidad() {
    const d = document.getElementById("d1").value;
    const t = document.getElementById("t1").value;

    if(!validarCampos(d, t)) return;
    if(parseFloat(t) === 0) {
        alert("El tiempo no puede ser cero (división por cero).");
        return;
    }

    const v = parseFloat(d) / parseFloat(t);
    document.getElementById("resVelocidad").textContent = `Resultado: ${v.toFixed(2)} m/s`;
}

// 2. Aceleración (a = Δv / Δt)
function calcularAceleracion() {
    const dv = document.getElementById("dv2").value;
    const dt = document.getElementById("dt2").value;

    if(!validarCampos(dv, dt)) return;
    if(parseFloat(dt) === 0) {
        alert("El cambio de tiempo no puede ser cero.");
        return;
    }

    const a = parseFloat(dv) / parseFloat(dt);
    document.getElementById("resAceleracion").textContent = `Resultado: ${a.toFixed(2)} m/s²`;
}

// 3. Fuerza (F = m * a)
function calcularFuerza() {
    const m = document.getElementById("m3").value;
    const a = document.getElementById("a3").value;

    if(!validarCampos(m, a)) return;

    const f = parseFloat(m) * parseFloat(a);
    document.getElementById("resFuerza").textContent = `Resultado: ${f.toFixed(2)} N`;
}

// 4. Trabajo (W = F * d * cos(θ))
function calcularTrabajo() {
    const f = document.getElementById("f4").value;
    const d = document.getElementById("d4").value;
    const t = document.getElementById("t4").value;

    if(!validarCampos(f, d, t)) return;

    // Convertir grados a radianes
    const thetaRad = (parseFloat(t) * Math.PI) / 180;
    const w = parseFloat(f) * parseFloat(d) * Math.cos(thetaRad);
    document.getElementById("resTrabajo").textContent = `Resultado: ${w.toFixed(2)} J`;
}

// 5. Energía Cinética (K = ½ * m * v²)
function calcularEnergiaCinetica() {
    const m = document.getElementById("m5").value;
    const v = document.getElementById("v5").value;

    if(!validarCampos(m, v)) return;

    const k = 0.5 * parseFloat(m) * Math.pow(parseFloat(v), 2);
    document.getElementById("resCinetica").textContent = `Resultado: ${k.toFixed(2)} J`;
}

// 6. Energía Potencial Gravitatoria (U = m * g * h)
function calcularEnergiaPotencial() {
    const m = document.getElementById("m6").value;
    const g = document.getElementById("g6").value;
    const h = document.getElementById("h6").value;

    if(!validarCampos(m, g, h)) return;

    const u = parseFloat(m) * parseFloat(g) * parseFloat(h);
    document.getElementById("resPotencial").textContent = `Resultado: ${u.toFixed(2)} J`;
}

// 7. Densidad (ρ = m / V)
function calcularDensidad() {
    const m = document.getElementById("m7").value;
    const v = document.getElementById("v7").value;

    if(!validarCampos(m, v)) return;
    if(parseFloat(v) === 0) {
        alert("El volumen no puede ser cero.");
        return;
    }

    const rho = parseFloat(m) / parseFloat(v);
    document.getElementById("resDensidad").textContent = `Resultado: ${rho.toFixed(2)} kg/m³`;
}

// 8. Presión (P = F / A)
function calcularPresion() {
    const f = document.getElementById("f8").value;
    const a = document.getElementById("a8").value;

    if(!validarCampos(f, a)) return;
    if(parseFloat(a) === 0) {
        alert("El área no puede ser cero.");
        return;
    }

    const p = parseFloat(f) / parseFloat(a);
    document.getElementById("resPresion").textContent = `Resultado: ${p.toFixed(2)} Pa`;
}

// 9. Carga Eléctrica (q = I * t)
function calcularCarga() {
    const i = document.getElementById("i9").value;
    const t = document.getElementById("t9").value;

    if(!validarCampos(i, t)) return;

    const q = parseFloat(i) * parseFloat(t);
    document.getElementById("