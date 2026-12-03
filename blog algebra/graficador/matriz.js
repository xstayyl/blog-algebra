// =============================================================
//  matriz.js — Operaciones con matrices
//
//  Aquí vive SOLO la matemática: nada de canvas ni de botones.
//  Una matriz es un arreglo de renglones:
//
//      const A = [[1, 2, 3],
//                 [4, 5, 6]];      // orden 2 × 3
//
//      A[1][2]  →  6               // renglón 2, columna 3 (desde 0)
//
//  En cada workshop vas a programar las funciones que tienen
//  "TODO". Puedes probarlas en la consola del navegador (F12):
//
//      sumar([[1, 2]], [[3, 4]])   →  [[4, 6]]
// =============================================================


// -------------------------------------------------------------
//  Herramientas ya hechas — úsalas dentro de tus funciones
// -------------------------------------------------------------

/** Regresa [m, n]: número de renglones y de columnas. */
function orden(A) {
  return [A.length, A[0].length];
}

/** true si A y B tienen el mismo orden. */
function mismoOrden(A, B) {
  return A.length === B.length && A[0].length === B[0].length;
}

/** Crea una matriz m × n llena con `valor` (0 si no le pasas nada). */
function crearMatriz(m, n, valor = 0) {
  const R = [];
  for (let i = 0; i < m; i++) {
    R.push(new Array(n).fill(valor));
  }
  return R;
}

/** Regresa una copia de A, para no modificar la original. */
function copiar(A) {
  return A.map(renglon => renglon.slice());
}

/** Considera cero el pequeño error que puede aparecer al operar decimales. */
function esCero(v) {
  return Math.abs(v) < 1e-10;
}

/** Redondea los errores decimales diminutos que deja la computadora. */
function limpiar(v) {
  return Math.round(v * 1e10) / 1e10;
}

/** Marca una función como pendiente. Bórrala de tu función cuando la programes. */
function pendiente(nombre, workshop) {
  throw new Error(`${nombre}() todavía no está programada — ${workshop}.`);
}


// =============================================================
//  WORKSHOP 1 — Matrices                         Actividad #27
// =============================================================

/**
 * Suma A + B elemento con elemento.
 *
 * Si A y B NO son del mismo orden, la suma no existe:
 *     throw new Error('Para sumar, A y B deben tener el mismo orden.');
 *
 * Pista: crea R con crearMatriz(m, n) y recórrela con dos for
 *        (renglón i, columna j), igual que en la Semana 11.
 */
function sumar(A, B) {
  if (!mismoOrden(A, B)) {
    throw new Error('Para sumar, A y B deben tener el mismo orden.');
  }
  const [m, n] = orden(A);
  const R = crearMatriz(m, n);
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      R[i][j] = A[i][j] + B[i][j];
    }
  }
  return R;
}

/**
 * Resta A − B elemento con elemento.
 * Misma condición que la suma: mismo orden.
 */
function restar(A, B) {
  if (!mismoOrden(A, B)) {
    throw new Error('Para restar, A y B deben tener el mismo orden.');
  }
  const [m, n] = orden(A);
  const R = crearMatriz(m, n);
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      R[i][j] = A[i][j] - B[i][j];
    }
  }
  return R;
}

/**
 * Multiplicación escalar k · A: multiplica CADA elemento por k.
 * En una imagen: k > 1 aclara, 0 < k < 1 oscurece.
 */
function escalar(k, A) {
  const [m, n] = orden(A);
  const R = crearMatriz(m, n);
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      R[i][j] = k * A[i][j];
    }
  }
  return R;
}

/**
 * Transpuesta: los renglones se vuelven columnas.
 * Si A es m × n, el resultado es n × m  →  R[j][i] = A[i][j]
 *
 * Ojo: el resultado NO tiene el mismo tamaño que A (salvo si es cuadrada).
 */
function transpuesta(A) {
  const [m, n] = orden(A);
  const R = crearMatriz(n, m);
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      R[j][i] = A[i][j];
    }
  }
  return R;
}

/** Multiplica A por B usando renglones de A y columnas de B. */
function multiplicar(A, B) {
  const [m, n] = orden(A);
  const [renglonesB, p] = orden(B);
  if (n !== renglonesB) {
    throw new Error(`No se pueden multiplicar: las columnas de A (${n}) deben ser iguales a los renglones de B (${renglonesB}).`);
  }
  const R = crearMatriz(m, p);
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < p; j++) {
      for (let k = 0; k < n; k++) {
        R[i][j] += A[i][k] * B[k][j];
      }
    }
  }
  return R;
}


// =============================================================
//  WORKSHOP 2 — Determinantes                    Actividad #30
//  (los botones de este workshop se agregan ese día)
// =============================================================

/** Determinante de una matriz 2 × 2:  ad − bc */
function det2(T) {
  const [filas, columnas] = orden(T);
  if (filas !== 2 || columnas !== 2) {
    throw new Error('det2 requiere una matriz de 2 × 2.');
  }
  return T[0][0] * T[1][1] - T[0][1] * T[1][0];
}

/**
 * Determinante de una matriz cuadrada de cualquier tamaño, por cofactores.
 * Regresa un número y no modifica la matriz recibida.
 */
function determinante(A) {
  if (!Array.isArray(A) || A.length === 0 ||
      !A.every(renglon => Array.isArray(renglon) && renglon.length === A.length)) {
    throw new Error('El determinante solo existe para matrices cuadradas.');
  }

  const n = A.length;
  if (n === 1) {
    return A[0][0];
  }
  if (n === 2) {
    return det2(A);
  }

  let resultado = 0;
  for (let j = 0; j < n; j++) {
    const menor = A.slice(1).map(renglon =>
      renglon.filter((_, columna) => columna !== j)
    );
    resultado += ((j % 2 === 0) ? 1 : -1) * A[0][j] * determinante(menor);
  }
  return resultado;
}

/**
 * Aplica la matriz 2 × 2 T al punto (x, y).
 * Regresa [x', y'] = [T00·x + T01·y,  T10·x + T11·y]
 */
function transformar(x, y, T) {
  if (!Array.isArray(T) || T.length !== 2 || T.some(fila => !Array.isArray(fila) || fila.length !== 2)) {
    throw new Error('La transformación necesita una matriz de 2 × 2.');
  }
  return [
    limpiar(T[0][0] * x + T[0][1] * y),
    limpiar(T[1][0] * x + T[1][1] * y)
  ];
}


// =============================================================
//  WORKSHOP 3 — Sistemas de ecuaciones I         Actividad #33
// =============================================================

/**
 * Resuelve un sistema con Gauss-Jordan.
 * Recibe la matriz AUMENTADA [A | B] y regresa la solución
 * como arreglo: [x, y, z, ...]
 * Si un pivote es 0, intercambia renglones.
 */
function gaussJordan(aumentada) {
  if (!Array.isArray(aumentada) || aumentada.length === 0 ||
      !aumentada.every(fila => Array.isArray(fila) && fila.length === aumentada.length + 1)) {
    throw new Error('Usa una matriz aumentada cuadrada con una columna adicional para los resultados.');
  }
  const M = copiar(aumentada);
  const n = M.length;

  for (let p = 0; p < n; p++) {
    if (esCero(M[p][p])) {
      let r = p + 1;
      while (r < n && esCero(M[r][p])) r++;
      if (r === n) throw new Error('El sistema no tiene solución única: falta un pivote.');
      [M[p], M[r]] = [M[r], M[p]];
    }
    const pivote = M[p][p];
    for (let c = 0; c <= n; c++) M[p][c] /= pivote;
    for (let f = 0; f < n; f++) {
      if (f === p) continue;
      const factor = M[f][p];
      for (let c = 0; c <= n; c++) M[f][c] -= factor * M[p][c];
    }
  }
  return M.map(fila => limpiar(fila[n]));
}


// =============================================================
//  WORKSHOP 4 — Sistemas de ecuaciones II        Actividad #36
// =============================================================

/**
 * Inversa de una 2 × 2:  (1 / det) · [[d, −b], [−c, a]]
 * Si det = 0, regresa null: la transformación no se puede deshacer.
 */
function inversa2x2(T) {
  if (!Array.isArray(T) || T.length !== 2 || T.some(fila => !Array.isArray(fila) || fila.length !== 2)) {
    throw new Error('La inversa 2 × 2 necesita una matriz de 2 × 2.');
  }
  const a = T[0][0], b = T[0][1], c = T[1][0], d = T[1][1];
  const determinante = det2(T);
  if (esCero(determinante)) return null;
  return [
    [limpiar(d / determinante), limpiar(-b / determinante)],
    [limpiar(-c / determinante), limpiar(a / determinante)]
  ];
}

/** Inversa de una matriz cuadrada usando Gauss-Jordan sobre [A | I]. */
function inversa(A) {
  if (!Array.isArray(A) || A.length === 0 ||
      !A.every(fila => Array.isArray(fila) && fila.length === A.length)) {
    throw new Error('La inversa solo existe para matrices cuadradas.');
  }
  const n = A.length;
  const M = crearMatriz(n, 2 * n);
  for (let f = 0; f < n; f++) {
    for (let c = 0; c < n; c++) M[f][c] = A[f][c];
    M[f][n + f] = 1;
  }
  for (let p = 0; p < n; p++) {
    if (esCero(M[p][p])) {
      let r = p + 1;
      while (r < n && esCero(M[r][p])) r++;
      if (r === n) return null;
      [M[p], M[r]] = [M[r], M[p]];
    }
    const pivote = M[p][p];
    for (let c = 0; c < 2 * n; c++) M[p][c] /= pivote;
    for (let f = 0; f < n; f++) {
      if (f === p) continue;
      const factor = M[f][p];
      for (let c = 0; c < 2 * n; c++) M[f][c] -= factor * M[p][c];
    }
  }
  return M.map(fila => fila.slice(n).map(limpiar));
}
