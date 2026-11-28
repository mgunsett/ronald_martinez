import { FaInstagram, FaEnvelope } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { IoMdStats } from 'react-icons/io'

//Hero
import ronald1 from '@assets/ronald1.webp'
import paraguay from '@assets/paraguay.webp'
import velez from '@assets/velez.webp'
import heroFestejo from '@assets/hero/ronaldo-festejo.webp'
import menuSelfie from '@assets/hero/ronaldo-selfie.webp'
//Escudos trayectoria
import escudoTalleres from '@assets/escudos/escudo_talleres.webp'
import escudoPlatense from '@assets/escudos/escudo_platense.webp'
import escudoResistencia from '@assets/escudos/escudo_resistencia.webp'
import escudoStrongest from '@assets/escudos/escudo_strongest.webp'
import escudoCentralNorte from '@assets/escudos/escudo_central_norte.webp'
import escudoCapiata from '@assets/escudos/escudo_capiata.webp'
import escudoCerro from '@assets/escudos/escudo_cerro.webp'
import escudoParaguay from '@assets/escudos/escudo_paraguay.webp'
//Gallery
import image1 from '@assets/gallery/image1.webp'
import image2 from '@assets/gallery/image2.webp'
import image3 from '@assets/gallery/image3.webp'
import image4 from '@assets/gallery/image4.webp'
import image5 from '@assets/gallery/image5.webp'
import image6 from '@assets/gallery/image6.webp'
import image7 from '@assets/gallery/image7.webp'
import image8 from '@assets/gallery/image8.webp'
import image9 from '@assets/gallery/image9.webp'
import image10 from '@assets/gallery/image10.webp'
//Video
import photoGraph from '@assets/gallery/velez/velez6.webp'
// Reels de Instagram (de ejemplo hasta tener los links): portadas de la galería
import reel1 from '@assets/gallery/velez/velez1.webp'
import reel2 from '@assets/gallery/velez/velez4.webp'
import reel3 from '@assets/gallery/equipos/platense7.webp'
import pressPlatense from '@assets/gallery/equipos/platense1.webp'
import pressTalleres from '@assets/gallery/equipos/talleres2.webp'
import pressSeleccion from '@assets/gallery/seleccion/paraguay3.webp'
//Prensa
import logo1 from '@assets/logos/logo1.webp'
import logo2 from '@assets/logos/logo2.webp'
import logo3 from '@assets/logos/logo3.webp'
//Redes
import transfermkt from '@assets/contact2.svg'
import ledsports from '@assets/contact3.webp'
import twentytwo from '@assets/contact-u22.webp'


export const playerData = {
  name: 'RONALDO',
  fullName: 'MARTÍNEZ',
  displayName: 'Ronaldo Martínez',
  initials: 'RM',
  number: 77,
  position: 'Delantero',
  positionShort: 'DEL',
  nationality: 'Paraguay',
  nationalityFlag: paraguay,
  age: 30,
  height: '1.78m',
  weight: '68kg',
  foot: 'Derecho',
  birthDate: '25 / 04 / 1996',
  birthPlace: 'Eusebio Ayala, Paraguay',
  currentClub: 'Vélez Sarsfield',
  logoCurrentClub: velez,
  image: ronald1,
  // Hero "Split con ficha": recorte festejando (PNG/WebP con fondo transparente)
  heroCutout: heroFestejo,
  heroCutoutAlt: 'Ronaldo Martínez festeja un gol con los brazos abiertos y la camiseta de Vélez Sarsfield',
  // Navbar "Índice a pantalla completa": foto del menú
  menuPortrait: menuSelfie,
  menuPortraitAlt: 'Ronaldo Martínez se saca una selfie con la pelota y la camiseta de Vélez Sarsfield',

  stats: [
    { label: 'Velocidad',      value: 91 },
    { label: 'Definición',     value: 94 },
    { label: 'Regate',         value: 84 },
    { label: 'Juego Aéreo',    value: 90 },
    { label: 'Presión Alta',   value: 82 },
    { label: 'Visión de Juego',value: 79 },
  ],

  seasonStats: [
    { label: 'Partidos',    value: 35 },
    { label: 'Goles',       value: 20 },
    { label: 'Asistencias', value: 8  },
    { label: 'Tiros al arco', value: 56  },
    { label: 'Minutos', value: "4,429'" },
    { label: 'Valoración', value: 8.9 },
  ],

  // goals y apps: goles y partidos en cada club (FotMob, nov 2026; Cerro suma sus
  // tres etapas). Si el panel carga players/{slug}/stats/clubs, manda ese dato.
  clubs: [
    {
      name:    'Vélez Sarsfield',
      country: 'Argentina',
      years:   '2026 — Actualidad',
      logo:    velez,
      titles:  [],
      info:    '',
      goals:   9,
      apps:    10,
    },
    {
      name:    'Talleres',
      country: 'Argentina',
      years:   '2025 — 2026',
      logo:    escudoTalleres,
      titles:  [],
      info:    '',
      goals:   4,
      apps:    24,
    },
    {
      name:    'Selección Paraguay',
      country: 'Paraguay',
      years:   '2024 — 2026',
      logo:    escudoParaguay,
      titles:  [],
      info:    '',
      goals:   0,
      apps:    4,
    },
    {
      name:    'Platense',
      country: 'Argentina',
      years:   '2024 — 2025',
      logo:    escudoPlatense,
      titles:  ['Torneo Apertura 2025'],
      info:    'Goleador del Torneo',
      goals:   22,
      apps:    114,
    },
    {
      name:    'Resistencia SC',
      country: 'Paraguay',
      years:   '2022',
      logo:    escudoResistencia,
      titles:  [],
      info:    '',
      goals:   13,
      apps:    40,
    },
    {
      name:    'The Strongest',
      country: 'Bolivia',
      years:   '2021',
      logo:    escudoStrongest,
      titles:  [],
      info:    'Préstamo',
      goals:   3,
      apps:    16,
    },
    {
      name:    'Central Norte',
      country: 'Argentina',
      years:   '2019',
      logo:    escudoCentralNorte,
      titles:  ['Torneo Regional Federal 2019'],
      info:    'Préstamo',
      goals:   5,
      apps:    12,
    },
    {
      name:    'Capiatá',
      country: 'Paraguay',
      years:   '2018',
      logo:    escudoCapiata,
      titles:  [],
      info:    'Préstamo',
      goals:   3,
      apps:    7,
    },
    {
      name:    'Cerro Porteño',
      country: 'Paraguay',
      years:   '2015 — 2021',
      logo:    escudoCerro,
      titles:  ['Torneo Apertura 2015', 'Torneo Clausura 2017', 'Torneo Apertura 2020'],
      info:    'Debut profesional',
      goals:   4,
      apps:    15,
    },
  ],

  videos: [
    {
      id: 'v1',
      title: 'Goles 2026',
      fullTitle: 'Ronaldo Martinez | Platense 2026 [Highlights]',
      youtubeId: 'HCs1s_BT7uk',
      duration: '4:01',
      season: 'Temporada',
      league: 'Liga Argentina',
      thumbnail: photoGraph,
      cover: photoGraph,
      category: 'Highlights',
      club: 'Platense',
      crests: [
        { src: escudoPlatense, name: 'Platense' },
        { src: escudoTalleres, name: 'Talleres' },
        { src: velez, name: 'Vélez Sarsfield' },
      ],
    },
  ],

  reels: [
    { title: 'Goles ',  club: 'Vélez Sarsfield',    cover: reel1, url: 'https://www.instagram.com/p/DgGZr9yv4Dn/' },
    { title: '+Goles',   club: 'Vélez Sarsfield',    cover: reel2, url: 'https://www.instagram.com/p/De-ghRFNzhp/' },
    { title: "Goleador '25", club: 'Platense', cover: reel3, url: 'https://www.instagram.com/p/DSFkudOERB6/' },
  ],

  press: [
    {
      media: 'El Gráfico',
      logo:  logo1,
      title: 'Se ha inmortalizado en los libros de récords al convertirse en el máximo goleador del Torneo Clausura 2025',
      date:  'Diciembre 2025',
      excerpt: 'Platense volvió a tener al goleador del campeonato de Primera División.',
      club:  'Platense',
      photo: pressPlatense,
      photoAlt: 'Ronaldo Martínez en acción con la camiseta de Platense',
      url:   'https://www.elgrafico.com.ar/articulo/primera-division/95962/cuantas-veces-platense-tuvo-al-goleador-del-campeonato-de-primera-division',
    },
    {
      media: 'La Voz',
      logo:  logo2,
      title: 'El delantero paraguayo puso el 1-0 y fue clave en la noche feliz de la “T” ante Newell’s.',
      date:  'Enero 2026',
      excerpt: 'Figura de Talleres: el gol, la lesión y el festejo a lo Cristiano.',
      club:  'Talleres',
      photo: pressTalleres,
      photoAlt: 'Ronaldo Martínez festeja con la camiseta de Talleres',
      url:   'https://www.lavoz.com.ar/deportes/futbol/ronaldo-martinez-figura-de-talleres-como-esta-de-la-lesion-y-por-que-festejo-a-lo-cristiano/',
    },
    {
      media: 'Cba24N',
      logo:  logo3,
      title: 'Convocado por la selección de Paraguay para participar en la próxima ventana internacional de la fecha FIFA',
      date:  'Marzo 2026',
      excerpt: 'Vuelve a la Albirroja para la ventana internacional.',
      club:  'Selección Paraguay',
      photo: pressSeleccion,
      photoAlt: 'Ronaldo Martínez llega al estadio con la Selección de Paraguay',
      url:   'https://www.cba24n.com.ar/deportes/futbol/talleres/ronaldo-martinez--convocado-a-la-seleccion-de-paraguay-para-la-proxima-ventana-internacional_a69ac304f2128774661b1005d',
    },
  ],

  gallery: [
    { id: 1, src: image1, alt: 'Ronaldo Martínez disputando la pelota en la Liga Profesional 2024', caption: 'Liga Profesional 2024', category: 'Partido', aspect: 'wide' },
    { id: 2, src: image2, alt: 'Ronaldo Martínez celebrando un gol ante Racing', caption: 'Festejo ante Racing', category: 'Festejo', aspect: 'tall' },
    { id: 3, src: image3, alt: 'Ronaldo Martínez durante el entrenamiento de pretemporada 2025', caption: 'Pretemporada 2025', category: 'Entrenamiento', aspect: 'square' },
    { id: 4, src: image4, alt: 'Ronaldo Martínez en partido de Copa Argentina 2024', caption: 'Copa Argentina 2024', category: 'Partido', aspect: 'wide' },
    { id: 5, src: image5, alt: 'Ronaldo Martínez junto al plantel de Talleres 2024', caption: 'Plantel Talleres 2024', category: 'Equipo', aspect: 'wide' },
    { id: 6, src: image6, alt: 'Ronaldo Martínez en sesión fotográfica oficial 2024', caption: 'Foto oficial 2024', category: 'Retrato', aspect: 'tall' },
    { id: 7, src: image7, alt: 'Ronaldo Martínez celebrando un gol con la camiseta de Talleres', caption: 'Gol con Talleres', category: 'Festejo', aspect: 'wide' },
    { id: 8, src: image8, alt: 'Ronaldo Martínez en acción durante un partido de la Liga Profesional', caption: 'Acción en la Liga Profesional', category: 'Partido', aspect: 'wide' },
    { id: 9, src: image9, alt: 'Ronaldo Martínez en entrenamiento con el plantel de Talleres', caption: 'Entrenamiento con Talleres', category: 'Entrenamiento', aspect: 'square' },
    { id: 10, src: image10, alt: 'Ronaldo Martínez celebrando un gol con la selección de Paraguay', caption: 'Gol con Paraguay', category: 'Festejo', aspect: 'wide' },
  ],

  socialMedia: [
    {
      label: 'Instagram',
      icon: FaInstagram,
      iconBg: FaInstagram,
      handle: '@ronaldoivan',
      url: 'https://www.instagram.com/ronaldoivan/',
      hoverColor: '#E1306C',
      hoverGradient: 'insta-gradient',
    },
    {
      label: 'TransferMarkt',
      image: transfermkt,
      iconBg: IoMdStats,
      handle: '@ronaldo-martinez',
      url: 'https://www.transfermarkt.com.ar/ronaldo-martinez/profil/spieler/567736',
      hoverColor: 'brand.brownLight',
    },
  ],

  contact: [
    {
      title:      'Representante Deportivo',
      label:      'Universal Twenty Two',
      icon:       FaEnvelope,
      image:      twentytwo,
      for:        'Clubes y transferencias',
      handle:     '@twentytwo_sm',
      url:        'https://www.instagram.com/twentytwo_sm/',
      hoverColor: 'rgba(139,69,19,0.18)',
    },
    {
      title:      'Contacto Marketing',
      label:      'LED Sports Marketing',
      image: ledsports,
      for:        'Marcas y acciones comerciales',
      handle:     '@_ledsports',
      url:        'https://www.instagram.com/_ledsports/',
      hoverColor: 'rgba(212,168,75,0.18)',
    },
  ],
}
