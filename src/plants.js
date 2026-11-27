// Genera una miniatura SVG (sin depender de imágenes externas).
// Si prefieres fotos reales, reemplaza `image` por la URL de tu imagen.
const thumb = (leaf, pot, shape) => {
  const leaves = {
    tall: `<path d="M100 120 C80 70 85 40 100 20 C115 40 120 70 100 120Z" fill="${leaf}"/>
           <path d="M100 120 C60 95 50 65 55 45 C80 60 95 90 100 120Z" fill="${leaf}" opacity=".85"/>
           <path d="M100 120 C140 95 150 65 145 45 C120 60 105 90 100 120Z" fill="${leaf}" opacity=".85"/>`,
    round: `<circle cx="100" cy="75" r="38" fill="${leaf}"/>
            <circle cx="70" cy="95" r="26" fill="${leaf}" opacity=".85"/>
            <circle cx="132" cy="95" r="26" fill="${leaf}" opacity=".85"/>`,
    spike: `<rect x="88" y="45" width="24" height="75" rx="12" fill="${leaf}"/>
            <rect x="60" y="70" width="20" height="50" rx="10" fill="${leaf}" opacity=".85"/>
            <rect x="120" y="70" width="20" height="50" rx="10" fill="${leaf}" opacity=".85"/>`,
    rosette: `<ellipse cx="100" cy="105" rx="46" ry="16" fill="${leaf}" opacity=".7"/>
              <ellipse cx="100" cy="95" rx="34" ry="14" fill="${leaf}" opacity=".85"/>
              <ellipse cx="100" cy="85" rx="22" ry="12" fill="${leaf}"/>`,
  };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
    <rect width="200" height="200" fill="#eef3ec"/>
    ${leaves[shape]}
    <path d="M62 120 H138 L128 175 H72Z" fill="${pot}"/>
    <rect x="58" y="114" width="84" height="12" rx="4" fill="${pot}"/>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

const plantCategories = [
  {
    category: 'Purificadoras del aire',
    plants: [
      { name: 'Lengua de suegra', description: 'Casi indestructible y limpia el aire de noche.', cost: 15, image: thumb('#2f7a4f', '#c9693f', 'spike') },
      { name: 'Potus', description: 'Enredadera fácil que tolera poca luz.', cost: 12, image: thumb('#4fa36a', '#7b8f9c', 'round') },
      { name: 'Cinta', description: 'Hojas arqueadas, ideal para colgar.', cost: 14, image: thumb('#6bb04f', '#d9b36a', 'tall') },
      { name: 'Lirio de la paz', description: 'Flores blancas y gran poder purificador.', cost: 18, image: thumb('#1f6b4a', '#a85a4a', 'tall') },
      { name: 'Palma areca', description: 'Aporta un aire tropical y humedad.', cost: 30, image: thumb('#3f9a5a', '#5c6f5a', 'tall') },
      { name: 'Ficus elástica', description: 'Hojas grandes y brillantes.', cost: 25, image: thumb('#235c3e', '#c98f5a', 'round') },
    ],
  },
  {
    category: 'Aromáticas',
    plants: [
      { name: 'Lavanda', description: 'Aroma relajante y flores moradas.', cost: 16, image: thumb('#8a7fc0', '#c9693f', 'spike') },
      { name: 'Menta', description: 'Fresca y de crecimiento rápido.', cost: 8, image: thumb('#58b36e', '#7b8f9c', 'round') },
      { name: 'Romero', description: 'Resistente, perfecta para cocinar.', cost: 10, image: thumb('#4a7f5f', '#d9b36a', 'spike') },
      { name: 'Albahaca', description: 'Hojas tiernas para tus recetas.', cost: 7, image: thumb('#5fb04a', '#a85a4a', 'round') },
      { name: 'Jazmín', description: 'Flores blancas de perfume intenso.', cost: 20, image: thumb('#2f7a4f', '#5c6f5a', 'round') },
      { name: 'Melisa', description: 'Aroma a limón, ideal para infusiones.', cost: 9, image: thumb('#7fc15a', '#c98f5a', 'tall') },
    ],
  },
  {
    category: 'Suculentas y cactus',
    plants: [
      { name: 'Aloe vera', description: 'Su gel calma la piel y es muy resistente.', cost: 13, image: thumb('#5aa57a', '#c9693f', 'spike') },
      { name: 'Echeveria', description: 'Roseta perfecta para escritorios.', cost: 9, image: thumb('#8ab8a0', '#7b8f9c', 'rosette') },
      { name: 'Haworthia', description: 'Compacta y apta para poca luz.', cost: 11, image: thumb('#2f7a4f', '#d9b36a', 'rosette') },
      { name: 'Árbol de jade', description: 'Símbolo de buena suerte.', cost: 17, image: thumb('#3f8a5f', '#a85a4a', 'round') },
      { name: 'Cactus barril', description: 'Redondo, espinoso y de bajo mantenimiento.', cost: 15, image: thumb('#6bb04f', '#5c6f5a', 'round') },
      { name: 'Cola de burro', description: 'Tallos colgantes de hojas carnosas.', cost: 19, image: thumb('#7fb89a', '#c98f5a', 'rosette') },
    ],
  },
];

export default plantCategories;
