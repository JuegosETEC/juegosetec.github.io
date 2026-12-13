export type InteractiveArea = {
  x: number
  y: number
  w: number
  h: number
  titulo: string
  descr: string
  link?: string
}

export type EditorScreen = {
  pantalla: string
  descr: string
  imagen: string
  imagenAlt: string
  interactivos: InteractiveArea[]
}

export const graphicsEditorScreen: EditorScreen = {
  pantalla: 'Editor de gráficos',
  descr: 'Este editor sirve para crear y editar los gráficos del juego. Incluye herramientas para dibujar.\n\n- **Tiles:** gráficos estáticos que pueden formar los mapas.\n- **Sprites:** gráficos móviles, como enemigos, objetos recolectables y proyectiles.',
  imagen: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/TIC80-SpriteEditor-pQFMQBqh1cK91s2Ruk3OgGpV4011ac.png',
  imagenAlt: 'Interfaz del editor de gráficos de TIC-80 con herramientas, área de dibujo y paleta de colores.',
  interactivos: [
    {
      x: 0,
      y: 0,
      w: 32,
      h: 32,
      titulo: 'Editor de código',
      descr: 'Este botón cierra el editor de gráficos y muestra el de código, donde podemos escribir las instrucciones para que nuestro juego dibuje, mueva objetos, calcule colisiones y mucho más.',
      link: '/editor-codigo',
    },
    {
      x: 64,
      y: 0,
      w: 32,
      h: 32,
      titulo: 'Editor de mapas',
      descr: 'Este botón cierra el editor de gráficos y muestra el editor de mapas, donde podemos elegir los tiles dibujados y ubicarlos en pantallas para usar en el juego.',
      link: '/editor-mapas',
    },
    {
      x: 22,
      y: 19,
      w: 67,
      h: 66,
      titulo: 'Área de dibujo',
      descr: 'Usa las herramientas de dibujo (lápiz, balde, etc.) para cambiar los gráficos de tiles o sprites.\n\nPuedes editar cada píxel individualmente.',
    },
    {
      x: 12,
      y: 96,
      w: 8,
      h: 9,
      titulo: 'Herramienta lápiz',
      descr: 'Esta herramienta sirve para dibujar píxeles de a uno. Podemos apretar sobre el lápiz varias veces para alternar entre cuatro tamaños distintos (1×1, 2×2, 3×3 y 4×4 píxeles, en ese orden). Apretando el clic del medio sobre un píxel del área de dibujo, podemos cambiar el color principal al color seleccionado.',
    },
  ],
}

export const mapEditorScreen: EditorScreen = {
  pantalla: 'Editor de mapas',
  descr: 'Esta pantalla sirve para ubicar gráficos dibujados en el editor de gráficos en una grilla de tiles, armando mapas que después pueden dibujarse con la instrucción `map()`. Un detalle importante es que los únicos gráficos que pueden dibujarse en el mapa por defecto son los gráficos de tile - el área reservada para los sprites no es accesible para dibujar mapas. TIC-80 separa el área de mapas en pantallas de 30 tiles de ancho por 17 de alto (lo que da su resolución de pantalla habitual de 240x136 píxeles), y cuenta con un total de ocho pantallas de largo y ocho de alto. Esto nos da un total de hasta 64 pantallas posibles, que pueden usarse para armar niveles, menús, o cualquier otra cosa.',
  imagen: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/TIC80-MapEditor-mId3rSZGbYsTWPHtkDR1yMNwsjfHUg.png',
  imagenAlt: 'Editor de mapas de TIC-80: grilla de tiles verde con una zona de agua y una casa de ladrillo.',
  interactivos: [
    {
      x: 32,
      y: 0,
      w: 32,
      h: 32,
      titulo: 'Editor de gráficos',
      descr: 'Este botón cierra el editor de mapas y muestra el de gráficos, donde podemos crear y editar los tiles que se usan para dibujar nuestros mapas.',
      link: '/editor-graficos.html',
    },
  ],
}
