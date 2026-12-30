/*
 * Datos de demostración: zonas, rangos de precio e inmuebles.
 * Reemplaza estos inmuebles por los reales. Las fotos están en assets/img/p/.
 * Cada inmueble necesita: id, operacion, tipo, titulo, zona, zonaSlug, ciudad,
 * precio, administracion, habitaciones, banos, area, parqueaderos, estrato,
 * anio, destacado, portada, galeria, descripcion, caracteristicas, lat, lng.
 */
window.TULADO_DATA = {
  zonas: [
    { slug: "el-poblado", nombre: "El Poblado", ciudad: "Medellín", principal: true, imagen: "assets/img/p/edificio-moderno.webp" },
    { slug: "laureles", nombre: "Laureles", ciudad: "Medellín", principal: true, imagen: "assets/img/p/edificio-balcones.webp" },
    { slug: "envigado", nombre: "Envigado", ciudad: "Envigado", principal: true, imagen: "assets/img/p/casa-noche.webp" },
    { slug: "sabaneta", nombre: "Sabaneta", ciudad: "Sabaneta", principal: true, imagen: "assets/img/p/casa-arbol.webp" },
    { slug: "belen", nombre: "Belén", ciudad: "Medellín", principal: false, imagen: "assets/img/p/edificio-fachada.webp" },
    { slug: "bello", nombre: "Bello", ciudad: "Bello", principal: false, imagen: "assets/img/p/edificio-fachada.webp" },
    { slug: "itagui", nombre: "Itagüí", ciudad: "Itagüí", principal: false, imagen: "assets/img/p/edificio-fachada.webp" },
    { slug: "la-ceja", nombre: "La Ceja", ciudad: "La Ceja", principal: false, imagen: "assets/img/p/edificio-fachada.webp" }
  ],

  rangosPrecio: {
    venta: [
      { maximo: 300000000, etiqueta: "Hasta $300 millones" },
      { maximo: 500000000, etiqueta: "Hasta $500 millones" },
      { maximo: 700000000, etiqueta: "Hasta $700 millones" },
      { maximo: 1000000000, etiqueta: "Hasta $1.000 millones" },
      { maximo: 1500000000, etiqueta: "Hasta $1.500 millones" }
    ],
    arriendo: [
      { maximo: 1500000, etiqueta: "Hasta $1.500.000 al mes" },
      { maximo: 2500000, etiqueta: "Hasta $2.500.000 al mes" },
      { maximo: 4000000, etiqueta: "Hasta $4.000.000 al mes" },
      { maximo: 6000000, etiqueta: "Hasta $6.000.000 al mes" }
    ]
  },

  propiedades: [
    {
      id: "TLI-101",
      operacion: "venta",
      tipo: "Apartamento",
      titulo: "Apartamento con terraza en Provenza",
      zona: "El Poblado",
      zonaSlug: "el-poblado",
      ciudad: "Medellín",
      precio: 1150000000,
      administracion: 780000,
      habitaciones: 3,
      banos: 3,
      area: 142,
      parqueaderos: 2,
      estrato: 6,
      anio: 2021,
      destacado: true,
      portada: "assets/img/p/sala-madera.webp",
      galeria: [
        "assets/img/p/sala-madera.webp",
        "assets/img/p/sala-gris.webp",
        "assets/img/p/alcoba-beige.webp",
        "assets/img/p/bano-moderno.webp",
        "assets/img/p/cocina-glass.webp"
      ],
      descripcion:
        "Tres alcobas, terraza privada y una sala que se abre al paisaje del valle. La cocina abierta conecta con el comedor y la distribución separa muy bien las zonas sociales de las privadas.",
      caracteristicas: [
        "Terraza privada de 28 m²",
        "Cocina abierta",
        "Balcón con vista al valle",
        "Gimnasio y piscina",
        "Portería 24/7",
        "Ascensor",
        "Depósito",
        "Dos parqueaderos"
      ],
      lat: 6.2116,
      lng: -75.5683
    },
    {
      id: "TLI-102",
      operacion: "venta",
      tipo: "Apartamento",
      titulo: "Apartamento reformado cerca del Primer Parque",
      zona: "Laureles",
      zonaSlug: "laureles",
      ciudad: "Medellín",
      precio: 620000000,
      administracion: 410000,
      habitaciones: 2,
      banos: 2,
      area: 82,
      parqueaderos: 1,
      estrato: 5,
      anio: 2012,
      destacado: false,
      portada: "assets/img/p/apto-sala-roja.webp",
      galeria: [
        "assets/img/p/apto-sala-roja.webp",
        "assets/img/p/sala-amplia.webp",
        "assets/img/p/cocina-blanca.webp",
        "assets/img/p/bano.webp"
      ],
      descripcion:
        "Dos alcobas, estudio y balcón en una zona tranquila de Laureles, a pocos minutos a pie del Primer Parque. El apartamento fue reformado en 2023: cocina integral, pisos renovados y ventanas con buen aislamiento acústico.",
      caracteristicas: [
        "Reformado en 2023",
        "Cocina integral",
        "Balcón",
        "Estudio independiente",
        "Ascensor",
        "Portería",
        "Depósito",
        "Un parqueadero"
      ],
      lat: 6.2447,
      lng: -75.5937
    },
    {
      id: "TLI-103",
      operacion: "venta",
      tipo: "Casa",
      titulo: "Casa familiar con patio y estudio",
      zona: "Envigado",
      zonaSlug: "envigado",
      ciudad: "Envigado",
      precio: 1480000000,
      administracion: 350000,
      habitaciones: 4,
      banos: 3,
      area: 240,
      parqueaderos: 2,
      estrato: 6,
      anio: 2015,
      destacado: true,
      portada: "assets/img/p/casa-arbol.webp",
      galeria: [
        "assets/img/p/casa-arbol.webp",
        "assets/img/p/casa-moderna-1.webp",
        "assets/img/p/sala-comedor.webp",
        "assets/img/p/alcoba-gris.webp"
      ],
      descripcion:
        "Casa familiar de cuatro alcobas en un conjunto cerrado de Envigado. La zona social abre a un patio interior con jardín y cuenta con un estudio independiente, ideal para trabajar o estudiar en casa.",
      caracteristicas: [
        "Conjunto cerrado",
        "Patio interior con jardín",
        "Estudio independiente",
        "Zona de BBQ",
        "Parqueadero doble",
        "Depósito",
        "Portería"
      ],
      lat: 6.1759,
      lng: -75.585
    },
    {
      id: "TLI-104",
      operacion: "venta",
      tipo: "Apartamento",
      titulo: "Apartamento con vista a las montañas",
      zona: "Sabaneta",
      zonaSlug: "sabaneta",
      ciudad: "Sabaneta",
      precio: 540000000,
      administracion: 350000,
      habitaciones: 3,
      banos: 2,
      area: 96,
      parqueaderos: 1,
      estrato: 4,
      anio: 2022,
      destacado: true,
      portada: "assets/img/p/sala-blanca.webp",
      galeria: [
        "assets/img/p/sala-blanca.webp",
        "assets/img/p/cocina-isla.webp",
        "assets/img/p/bano-moderno.webp",
        "assets/img/p/alcoba-beige.webp"
      ],
      descripcion:
        "Apartamento construido en 2022 con tres alcobas, balcón y vista despejada a las montañas. El conjunto ofrece zonas comunes para toda la familia: piscina, gimnasio y zona infantil.",
      caracteristicas: [
        "Balcón con vista a las montañas",
        "Cocina abierta",
        "Piscina",
        "Gimnasio",
        "Zona infantil",
        "Ascensor",
        "Portería",
        "Depósito"
      ],
      lat: 6.1515,
      lng: -75.615
    },
    {
      id: "TLI-105",
      operacion: "venta",
      tipo: "Apartaestudio",
      titulo: "Apartaestudio amoblado y luminoso",
      zona: "Laureles",
      zonaSlug: "laureles",
      ciudad: "Medellín",
      precio: 295000000,
      administracion: 230000,
      habitaciones: 1,
      banos: 1,
      area: 44,
      parqueaderos: 1,
      estrato: 4,
      anio: 2018,
      destacado: false,
      portada: "assets/img/p/sala-plantas.webp",
      galeria: [
        "assets/img/p/sala-plantas.webp",
        "assets/img/p/sala-acogedora.webp",
        "assets/img/p/cocina-blanca.webp",
        "assets/img/p/bano.webp"
      ],
      descripcion:
        "Apartaestudio amoblado y muy luminoso, ideal para una sola persona o para inversión. Queda en un edificio con portería y ascensor, a unas cuadras de la Avenida Nutibara.",
      caracteristicas: [
        "Amoblado",
        "Balcón",
        "Cocina integral",
        "Ascensor",
        "Portería",
        "Un parqueadero"
      ],
      lat: 6.2409,
      lng: -75.5974
    },
    {
      id: "TLI-106",
      operacion: "venta",
      tipo: "Apartamento",
      titulo: "Apartamento con balcón y zona de ropa",
      zona: "Belén",
      zonaSlug: "belen",
      ciudad: "Medellín",
      precio: 365000000,
      administracion: 260000,
      habitaciones: 2,
      banos: 2,
      area: 67,
      parqueaderos: 1,
      estrato: 4,
      anio: 2010,
      destacado: false,
      portada: "assets/img/p/sala-azul.webp",
      galeria: [
        "assets/img/p/sala-azul.webp",
        "assets/img/p/sala-blanca.webp",
        "assets/img/p/bano-moderno.webp",
        "assets/img/p/alcoba-beige.webp"
      ],
      descripcion:
        "Apartamento de dos alcobas con balcón y zona de ropa independiente. Está en un edificio pequeño y bien ubicado, cerca de la Avenida 80 y con salida rápida hacia el centro y el sur de la ciudad.",
      caracteristicas: [
        "Balcón",
        "Zona de ropa independiente",
        "Cocina integral",
        "Ascensor",
        "Portería",
        "Un parqueadero"
      ],
      lat: 6.229,
      lng: -75.6
    },
    {
      id: "TLI-107",
      operacion: "venta",
      tipo: "Casa",
      titulo: "Casa esquinera con parqueadero doble",
      zona: "Bello",
      zonaSlug: "bello",
      ciudad: "Bello",
      precio: 420000000,
      administracion: 0,
      habitaciones: 3,
      banos: 2,
      area: 132,
      parqueaderos: 2,
      estrato: 3,
      anio: 2008,
      destacado: false,
      portada: "assets/img/p/casa-blanca.webp",
      galeria: [
        "assets/img/p/casa-blanca.webp",
        "assets/img/p/sala-amplia.webp",
        "assets/img/p/alcoba-gris.webp",
        "assets/img/p/bano.webp"
      ],
      descripcion:
        "Casa esquinera de tres alcobas con parqueadero doble y patio cubierto. La distribución permite ampliar la zona social o mantener un espacio de trabajo independiente.",
      caracteristicas: [
        "Casa esquinera",
        "Parqueadero doble",
        "Patio cubierto",
        "Zona de ropa",
        "Cocina independiente",
        "Estudio"
      ],
      lat: 6.3373,
      lng: -75.558
    },
    {
      id: "TLI-108",
      operacion: "venta",
      tipo: "Apartamento",
      titulo: "Apartamento nuevo cerca del metro",
      zona: "Itagüí",
      zonaSlug: "itagui",
      ciudad: "Itagüí",
      precio: 318000000,
      administracion: 280000,
      habitaciones: 2,
      banos: 2,
      area: 74,
      parqueaderos: 1,
      estrato: 3,
      anio: 2023,
      destacado: false,
      portada: "assets/img/p/edificio-azul.webp",
      galeria: [
        "assets/img/p/edificio-azul.webp",
        "assets/img/p/edificio-fachada.webp",
        "assets/img/p/sala-blanca.webp",
        "assets/img/p/cocina-blanca.webp"
      ],
      descripcion:
        "Apartamento nuevo de dos alcobas en un edificio con zonas comunes, a pocas cuadras de la estación del metro. Entrega inmediata y una ubicación práctica para primera vivienda o inversión.",
      caracteristicas: [
        "Construcción nueva de 2023",
        "A pocas cuadras del metro",
        "Piscina",
        "Gimnasio",
        "Salón social",
        "Ascensor",
        "Portería",
        "Un parqueadero"
      ],
      lat: 6.174,
      lng: -75.604
    },
    {
      id: "TLI-109",
      operacion: "venta",
      tipo: "Casa",
      titulo: "Casa campestre con vista al valle",
      zona: "La Ceja",
      zonaSlug: "la-ceja",
      ciudad: "La Ceja",
      precio: 690000000,
      administracion: 0,
      habitaciones: 3,
      banos: 3,
      area: 210,
      parqueaderos: 2,
      estrato: 4,
      anio: 2016,
      destacado: false,
      portada: "assets/img/p/casa-moderna-1.webp",
      galeria: [
        "assets/img/p/casa-moderna-1.webp",
        "assets/img/p/casa-moderna-2.webp",
        "assets/img/p/villa-piscina.webp",
        "assets/img/p/sala-acogedora.webp",
        "assets/img/p/alcoba-beige.webp"
      ],
      descripcion:
        "Casa campestre de tres alcobas rodeada de jardín, con vista abierta al valle y 800 m² de lote. Un espacio para vivir con calma a menos de una hora de Medellín.",
      caracteristicas: [
        "Lote de 800 m²",
        "Vista al valle",
        "Jardín",
        "Zona de BBQ",
        "Parqueadero doble",
        "Zona de ropa",
        "Cocina campestre"
      ],
      lat: 6.031,
      lng: -75.433
    },
    {
      id: "TLI-110",
      operacion: "venta",
      tipo: "Apartamento",
      titulo: "Apartamento con vista al valle",
      zona: "El Poblado",
      zonaSlug: "el-poblado",
      ciudad: "Medellín",
      precio: 850000000,
      administracion: 560000,
      habitaciones: 2,
      banos: 2,
      area: 96,
      parqueaderos: 1,
      estrato: 6,
      anio: 2017,
      destacado: true,
      portada: "assets/img/p/sala-gris.webp",
      galeria: [
        "assets/img/p/sala-gris.webp",
        "assets/img/p/alcoba-oscura.webp",
        "assets/img/p/bano-moderno.webp",
        "assets/img/p/sala-blanca.webp"
      ],
      descripcion:
        "Dos alcobas con vista permanente al valle, balcón amplio y cocina abierta. El edificio cuenta con gimnasio, piscina y salón social, ideal para quien busca tranquilidad sin salir de El Poblado.",
      caracteristicas: [
        "Vista al valle",
        "Balcón amplio",
        "Cocina abierta",
        "Gimnasio",
        "Piscina",
        "Salón social",
        "Portería 24/7",
        "Un parqueadero"
      ],
      lat: 6.2088,
      lng: -75.567
    },
    {
      id: "TLI-111",
      operacion: "venta",
      tipo: "Apartamento",
      titulo: "Apartamento con estudio y balcón",
      zona: "El Poblado",
      zonaSlug: "el-poblado",
      ciudad: "Medellín",
      precio: 735000000,
      administracion: 480000,
      habitaciones: 2,
      banos: 2,
      area: 87,
      parqueaderos: 1,
      estrato: 6,
      anio: 2016,
      destacado: false,
      portada: "assets/img/p/sala-clara.webp",
      galeria: [
        "assets/img/p/sala-clara.webp",
        "assets/img/p/alcoba-beige.webp",
        "assets/img/p/bano-moderno.webp",
        "assets/img/p/cocina-isla.webp"
      ],
      descripcion:
        "Apartamento de dos alcobas y estudio, con balcón y cocina abierta. Recibe muy buena luz natural durante todo el día en un edificio con portería y ascensor.",
      caracteristicas: [
        "Balcón",
        "Estudio",
        "Cocina abierta",
        "Portería",
        "Ascensor",
        "Depósito",
        "Un parqueadero"
      ],
      lat: 6.2098,
      lng: -75.57
    },
    {
      id: "TLI-112",
      operacion: "venta",
      tipo: "Apartamento",
      titulo: "Apartamento remodelado de una alcoba",
      zona: "Belén",
      zonaSlug: "belen",
      ciudad: "Medellín",
      precio: 255000000,
      administracion: 190000,
      habitaciones: 1,
      banos: 1,
      area: 52,
      parqueaderos: 1,
      estrato: 3,
      anio: 2005,
      destacado: false,
      portada: "assets/img/p/alcoba-gris.webp",
      galeria: [
        "assets/img/p/alcoba-gris.webp",
        "assets/img/p/cocina-blanca.webp",
        "assets/img/p/bano.webp",
        "assets/img/p/sala-azul.webp"
      ],
      descripcion:
        "Un apartamento remodelado de una alcoba, perfecto para empezar o para invertir. La cocina quedó abierta a la sala y se instaló una zona de ropa independiente.",
      caracteristicas: [
        "Remodelado",
        "Cocina abierta",
        "Zona de ropa independiente",
        "Portería",
        "Un parqueadero"
      ],
      lat: 6.232,
      lng: -75.604
    },
    {
      id: "TLI-113",
      operacion: "venta",
      tipo: "Casa",
      titulo: "Casa en conjunto con zona verde",
      zona: "Sabaneta",
      zonaSlug: "sabaneta",
      ciudad: "Sabaneta",
      precio: 780000000,
      administracion: 280000,
      habitaciones: 4,
      banos: 3,
      area: 190,
      parqueaderos: 2,
      estrato: 5,
      anio: 2014,
      destacado: false,
      portada: "assets/img/p/casa-moderna-3.webp",
      galeria: [
        "assets/img/p/casa-moderna-3.webp",
        "assets/img/p/sala-comedor.webp",
        "assets/img/p/alcoba-beige.webp",
        "assets/img/p/cocina-isla.webp"
      ],
      descripcion:
        "Casa de cuatro alcobas en un conjunto cerrado con zona verde, pensada para familias que quieren más espacio. La sala, el comedor y la cocina se integran alrededor del patio.",
      caracteristicas: [
        "Conjunto cerrado",
        "Patio interior",
        "Zona verde común",
        "Cocina integral",
        "Habitación de servicio",
        "Parqueadero doble",
        "Depósito"
      ],
      lat: 6.155,
      lng: -75.612
    },
    {
      id: "TLI-114",
      operacion: "venta",
      tipo: "Apartamento",
      titulo: "Apartamento con balcón cerca del parque",
      zona: "Envigado",
      zonaSlug: "envigado",
      ciudad: "Envigado",
      precio: 495000000,
      administracion: 320000,
      habitaciones: 2,
      banos: 2,
      area: 78,
      parqueaderos: 1,
      estrato: 5,
      anio: 2011,
      destacado: false,
      portada: "assets/img/p/sala-comedor.webp",
      galeria: [
        "assets/img/p/sala-comedor.webp",
        "assets/img/p/comedor.webp",
        "assets/img/p/cocina-blanca.webp",
        "assets/img/p/bano.webp"
      ],
      descripcion:
        "Apartamento de dos alcobas con balcón, a pocas cuadras de un parque y de la zona comercial de Envigado. Cocina integral y buen espacio de almacenamiento.",
      caracteristicas: [
        "Balcón",
        "Cocina integral",
        "Cerca de zona comercial",
        "Ascensor",
        "Portería",
        "Depósito",
        "Un parqueadero"
      ],
      lat: 6.173,
      lng: -75.589
    },
    {
      id: "TLI-201",
      operacion: "arriendo",
      tipo: "Apartamento",
      titulo: "Apartamento amoblado con vista a la ciudad",
      zona: "El Poblado",
      zonaSlug: "el-poblado",
      ciudad: "Medellín",
      precio: 4800000,
      administracion: 520000,
      habitaciones: 2,
      banos: 2,
      area: 92,
      parqueaderos: 1,
      estrato: 6,
      anio: 2019,
      destacado: true,
      portada: "assets/img/p/sala-calida.webp",
      galeria: [
        "assets/img/p/sala-calida.webp",
        "assets/img/p/sala-blanca.webp",
        "assets/img/p/alcoba-beige.webp",
        "assets/img/p/bano-moderno.webp"
      ],
      descripcion:
        "Apartamento amoblado de dos alcobas con vista a la ciudad. Se entrega listo para habitar: cama, sofá, comedor, nevera y lavadora. El arriendo incluye acceso a las zonas comunes del edificio.",
      caracteristicas: [
        "Amoblado",
        "Vista a la ciudad",
        "Cocina integral",
        "Gimnasio",
        "Piscina",
        "Portería 24/7",
        "Un parqueadero"
      ],
      lat: 6.2105,
      lng: -75.566
    },
    {
      id: "TLI-202",
      operacion: "arriendo",
      tipo: "Apartamento",
      titulo: "Apartamento con balcón en Laureles",
      zona: "Laureles",
      zonaSlug: "laureles",
      ciudad: "Medellín",
      precio: 2450000,
      administracion: 380000,
      habitaciones: 2,
      banos: 2,
      area: 84,
      parqueaderos: 1,
      estrato: 4,
      anio: 2013,
      destacado: false,
      portada: "assets/img/p/sala-amplia.webp",
      galeria: [
        "assets/img/p/sala-amplia.webp",
        "assets/img/p/apto-sala-roja.webp",
        "assets/img/p/cocina-blanca.webp",
        "assets/img/p/bano.webp"
      ],
      descripcion:
        "Dos alcobas, balcón y cocina integral en una zona tranquila de Laureles. El apartamento recibe muy buena luz y está cerca de la Segunda Avenida.",
      caracteristicas: [
        "Balcón",
        "Cocina integral",
        "Zona de ropa",
        "Ascensor",
        "Portería",
        "Un parqueadero"
      ],
      lat: 6.243,
      lng: -75.59
    },
    {
      id: "TLI-203",
      operacion: "arriendo",
      tipo: "Apartaestudio",
      titulo: "Apartaestudio independiente con entrada propia",
      zona: "Envigado",
      zonaSlug: "envigado",
      ciudad: "Envigado",
      precio: 1350000,
      administracion: 0,
      habitaciones: 1,
      banos: 1,
      area: 38,
      parqueaderos: 0,
      estrato: 3,
      anio: 2019,
      destacado: false,
      portada: "assets/img/p/sala-acogedora.webp",
      galeria: [
        "assets/img/p/sala-acogedora.webp",
        "assets/img/p/cocina-blanca.webp",
        "assets/img/p/bano.webp"
      ],
      descripcion:
        "Apartaestudio independiente con entrada propia, ideal para una persona. Cuenta con cocina integral, baño completo y un espacio cómodo para trabajar.",
      caracteristicas: [
        "Entrada independiente",
        "Administración incluida",
        "Cocina integral",
        "Zona de ropa"
      ],
      lat: 6.177,
      lng: -75.583
    },
    {
      id: "TLI-204",
      operacion: "arriendo",
      tipo: "Casa",
      titulo: "Casa con patio cerca del parque principal",
      zona: "Sabaneta",
      zonaSlug: "sabaneta",
      ciudad: "Sabaneta",
      precio: 3600000,
      administracion: 260000,
      habitaciones: 3,
      banos: 3,
      area: 165,
      parqueaderos: 2,
      estrato: 4,
      anio: 2012,
      destacado: false,
      portada: "assets/img/p/casa-atardecer.webp",
      galeria: [
        "assets/img/p/casa-atardecer.webp",
        "assets/img/p/casa-moderna-3.webp",
        "assets/img/p/comedor.webp",
        "assets/img/p/alcoba-beige.webp"
      ],
      descripcion:
        "Casa de tres alcobas con patio interior y parqueadero, en un conjunto cerrado con zona verde. La cocina conserva su espacio independiente y hay un estudio en la segunda planta.",
      caracteristicas: [
        "Patio interior",
        "Conjunto cerrado",
        "Zona verde común",
        "Estudio",
        "Parqueadero doble",
        "Zona de ropa"
      ],
      lat: 6.1535,
      lng: -75.617
    },
    {
      id: "TLI-205",
      operacion: "arriendo",
      tipo: "Apartamento",
      titulo: "Apartamento familiar cerca de vías principales",
      zona: "Belén",
      zonaSlug: "belen",
      ciudad: "Medellín",
      precio: 1850000,
      administracion: 210000,
      habitaciones: 3,
      banos: 2,
      area: 79,
      parqueaderos: 1,
      estrato: 3,
      anio: 2009,
      destacado: false,
      portada: "assets/img/p/cocina-isla.webp",
      galeria: [
        "assets/img/p/cocina-isla.webp",
        "assets/img/p/sala-comedor.webp",
        "assets/img/p/alcoba-gris.webp",
        "assets/img/p/bano-moderno.webp"
      ],
      descripcion:
        "Apartamento familiar de tres alcobas, cerca de vías principales y con transporte público a pocas cuadras. La zona social es amplia, tiene balcón y la cocina cuenta con mesón nuevo.",
      caracteristicas: [
        "Tres alcobas",
        "Balcón",
        "Cocina con mesón nuevo",
        "Zona de ropa",
        "Portería",
        "Un parqueadero"
      ],
      lat: 6.227,
      lng: -75.596
    },
    {
      id: "TLI-206",
      operacion: "arriendo",
      tipo: "Apartamento",
      titulo: "Apartamento nuevo con zona social",
      zona: "Bello",
      zonaSlug: "bello",
      ciudad: "Bello",
      precio: 1600000,
      administracion: 240000,
      habitaciones: 2,
      banos: 2,
      area: 68,
      parqueaderos: 1,
      estrato: 4,
      anio: 2021,
      destacado: false,
      portada: "assets/img/p/comedor.webp",
      galeria: [
        "assets/img/p/comedor.webp",
        "assets/img/p/sala-blanca.webp",
        "assets/img/p/cocina-blanca.webp",
        "assets/img/p/bano.webp"
      ],
      descripcion:
        "Apartamento nuevo de dos alcobas con balcón y zona de ropa. El edificio ofrece zona social, gimnasio y portería. Una opción práctica para familias que buscan tranquilidad.",
      caracteristicas: [
        "Apartamento nuevo",
        "Balcón",
        "Zona de ropa",
        "Gimnasio",
        "Zona social",
        "Ascensor",
        "Portería",
        "Un parqueadero"
      ],
      lat: 6.339,
      lng: -75.555
    }
  ]
};
