export const categorias = [
  {
    id: 'promos',
    nombre: 'Promos Destacadas',
    imagen: 'https://via.placeholder.com/300x200/4a90e2/ffffff?text=Promos',
    subcategorias: ['Línea Pack', 'Combos Especiales']
  },
  {
    id: 'placares',
    nombre: 'Placares', 
    imagen: './assets/images/placard.webp',
    subcategorias: ['Estándar', 'Premium']
  },
  {
    id: 'muebles',
    nombre: 'Muebles',
    imagen: 'https://via.placeholder.com/300x200/1e3a5f/ffffff?text=Muebles',
    subcategorias: ['Living', 'Comedor', 'Dormitorio']
  }
]

export const productos = {
  promos: [
    {
      id: 'p1',
      nombre: 'Placard 22 PACK 0.57 Mts',
      categoria: 'Promos Destacadas',
      subcategoria: 'Línea Pack',
      precio: 83400,
      disponible: true,
      colores: ['Blanco', 'Negro', 'Roble'],
      imagen: 'https://via.placeholder.com/400x300/4a90e2/ffffff?text=Placard+Pack',
      imagenes: [
        'https://via.placeholder.com/800x600/4a90e2/ffffff?text=Placard+Pack+1',
        'https://via.placeholder.com/800x600/5a9fe2/ffffff?text=Placard+Pack+2',
        'https://via.placeholder.com/800x600/6aaee2/ffffff?text=Placard+Pack+3'
      ],
      descripcion: 'Placard pack completo 0.57 mts con sistema de apertura suave',
      caracteristicas: [
        'Los productos se entregan desarmados en caja junto con un manual detallado para su fácil ensamblaje',
        'Sistema RTA (Ready-To-Assemble) para un montaje sencillo',
        'Incluye todos los accesorios necesarios (tornillos, bisagras, correderas, etc.)',
        'Los orificios vienen preperforados para mayor facilidad',
        'Solo necesitas un destornillador y un martillo'
      ],
      infoAdicional: {
        titulo: 'Showroom en Rosario',
        descripcion: 'Disponemos de un espacio de exhibición en zona norte de Rosario, próximo al puente Rosario-Victoria.',
        items: [
          'Puedes retirar tu compra en persona o ver los productos antes de decidir',
          'Atendemos con cita previa para brindarte la mejor experiencia. Escríbenos y te pasamos la dirección'
        ]
      }
    },
    {
      id: 'p2',
      nombre: 'Combo Escritorio + Biblioteca',
      categoria: 'Promos Destacadas',
      subcategoria: 'Combos Especiales',
      precio: 125000,
      disponible: true,
      colores: ['Blanco', 'Roble'],
      imagen: 'https://via.placeholder.com/400x300/4a90e2/ffffff?text=Combo',
      imagenes: [
        'https://via.placeholder.com/800x600/4a90e2/ffffff?text=Combo+1',
        'https://via.placeholder.com/800x600/5a9fe2/ffffff?text=Combo+2'
      ],
      descripcion: 'Combo ideal para home office con amplio espacio de almacenamiento',
      caracteristicas: [
        'Escritorio de 1.20m con cajonera integrada',
        'Biblioteca de 5 estantes ajustables',
        'Montaje RTA simplificado',
        'Materiales de primera calidad'
      ],
      infoAdicional: {
        titulo: 'Garantía y Envío',
        descripcion: 'Todos nuestros productos cuentan con garantía completa.',
        items: [
          'Garantía de 12 meses contra defectos de fabricación',
          'Envío a domicilio disponible en toda la zona'
        ]
      }
    }
  ],
  placares: [
    {
      id: 'pl1',
      nombre: 'Placard Estándar 1.20 Mts',
      categoria: 'Placares',
      subcategoria: 'Estándar',
      precio: 95000,
      disponible: true,
      colores: ['Blanco', 'Negro'],
      imagen: 'https://via.placeholder.com/400x300/2d5a8c/ffffff?text=Placard+Standard',
      imagenes: [
        'https://via.placeholder.com/800x600/2d5a8c/ffffff?text=Placard+1',
        'https://via.placeholder.com/800x600/3d6a9c/ffffff?text=Placard+2'
      ],
      descripcion: 'Placard estándar 1.20 mts con espacio optimizado',
      caracteristicas: [
        'Sistema de puertas corredizas suaves',
        'Interior con cajoneras y barral para colgar',
        'Fácil montaje con sistema RTA',
        'Incluye todos los herrajes necesarios'
      ]
    }
  ],
  muebles: [
    {
      id: 'm1',
      nombre: 'Rack TV 1.50 Mts',
      categoria: 'Muebles',
      subcategoria: 'Living',
      precio: 67000,
      disponible: true,
      colores: ['Blanco', 'Negro', 'Roble'],
      imagen: 'https://via.placeholder.com/400x300/1e3a5f/ffffff?text=Rack+TV',
      imagenes: [
        'https://via.placeholder.com/800x600/1e3a5f/ffffff?text=Rack+1',
        'https://via.placeholder.com/800x600/2e4a6f/ffffff?text=Rack+2'
      ],
      descripcion: 'Rack para TV hasta 55 pulgadas con amplio espacio de almacenamiento',
      caracteristicas: [
        'Soporta TVs de hasta 55 pulgadas',
        'Cajones con guías metálicas',
        'Diseño moderno y minimalista',
        'Fácil ensamblaje'
      ]
    }
  ]
}