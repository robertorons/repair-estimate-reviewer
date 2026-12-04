// Catálogo de referencia — TODOS los datos son ficticios (solo demostración).
// Se puede reemplazar este archivo sin modificar app.js.
// Países y factores de ajuste — TAMBIÉN FICTICIOS (solo demostración).
// El factor multiplica el precio de referencia y sus límites. El primer país es el predeterminado.
const COUNTRIES = [
  { id: "US", nombre: "Estados Unidos", factor: 1.00 },
  { id: "MX", nombre: "México", factor: 0.80 },
  { id: "DO", nombre: "República Dominicana", factor: 0.90 }
];

const CATALOG = [
  {
    id: "REF-001",
    nombre: "Pintura interior de paredes",
    descripcion: "Aplicación de pintura en paredes interiores previamente preparadas.",
    incluye: "Dos manos de pintura látex, cubrimiento de protección y limpieza básica.",
    excluye: "Reparación de superficies, masillado extenso, pintura de cielos rasos y molduras.",
    unidad: "SF",
    metodoMedicion: "Superficie de pared",
    precioReferencia: 3.00,
    limiteInferior: 2.50,
    limiteSuperior: 3.50,
    ubicacion: "Miami-Dade, FL (ficticio)",
    fechaPrecio: "2026-01-01",
    fuente: "Dato demostrativo ficticio",
    basePrecio: { manoObra: true, materiales: true, equipos: false, impuestos: false, oyp: true }
  },
  {
    id: "REF-002",
    nombre: "Pintura de cielos rasos",
    descripcion: "Aplicación de pintura en cielos rasos interiores previamente preparados.",
    incluye: "Dos manos de pintura látex y protección de áreas adyacentes.",
    excluye: "Reparación de superficies, andamios especiales y pintura de paredes.",
    unidad: "SF",
    metodoMedicion: "Superficie de cielo raso",
    precioReferencia: 3.20,
    limiteInferior: 2.70,
    limiteSuperior: 3.80,
    ubicacion: "Miami-Dade, FL (ficticio)",
    fechaPrecio: "2026-01-01",
    fuente: "Dato demostrativo ficticio",
    basePrecio: { manoObra: true, materiales: true, equipos: false, impuestos: false, oyp: true }
  },
  {
    id: "REF-003",
    nombre: "Sustitución de drywall",
    descripcion: "Retiro y sustitución de láminas de drywall dañadas.",
    incluye: "Retiro, lámina nueva, fijación, cinta y masilla según nivel de acabado.",
    excluye: "Pintura, aislamiento, trabajos por moho o asbesto.",
    unidad: "SF",
    metodoMedicion: "Superficie de pared o cielo; nivel de acabado especificado",
    precioReferencia: 4.50,
    limiteInferior: 3.80,
    limiteSuperior: 5.20,
    ubicacion: "Miami-Dade, FL (ficticio)",
    fechaPrecio: "2026-01-01",
    fuente: "Dato demostrativo ficticio",
    basePrecio: { manoObra: true, materiales: true, equipos: false, impuestos: false, oyp: true }
  },
  {
    id: "REF-004",
    nombre: "Sustitución de paneles acústicos de cielo raso",
    descripcion: "Retiro y sustitución de paneles acústicos en cielo raso suspendido.",
    incluye: "Retiro de paneles dañados y colocación de paneles nuevos.",
    excluye: "Suspensión metálica, iluminación y pintura.",
    unidad: "SF",
    metodoMedicion: "Superficie de cielo raso",
    precioReferencia: 5.50,
    limiteInferior: 4.60,
    limiteSuperior: 6.40,
    ubicacion: "Miami-Dade, FL (ficticio)",
    fechaPrecio: "2026-01-01",
    fuente: "Dato demostrativo ficticio",
    basePrecio: { manoObra: true, materiales: true, equipos: false, impuestos: false, oyp: true }
  },
  {
    id: "REF-005",
    nombre: "Sustitución de suspensión metálica de cielo raso",
    descripcion: "Retiro y sustitución de la estructura metálica que sostiene el cielo raso.",
    incluye: "Perfiles principales y secundarios, ángulos perimetrales y alambres de suspensión.",
    excluye: "Paneles, iluminación y trabajos de instalaciones sobre el cielo raso.",
    unidad: "SF",
    metodoMedicion: "Superficie de cielo raso",
    precioReferencia: 3.80,
    limiteInferior: 3.20,
    limiteSuperior: 4.40,
    ubicacion: "Miami-Dade, FL (ficticio)",
    fechaPrecio: "2026-01-01",
    fuente: "Dato demostrativo ficticio",
    basePrecio: { manoObra: true, materiales: true, equipos: false, impuestos: false, oyp: true }
  }
];
