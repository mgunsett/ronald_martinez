import { useEffect, useMemo, useRef } from 'react'
import { Box, Flex, Grid, List, ListItem, Text, chakra } from '@chakra-ui/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { playerData } from '../../data/playerData'
import useSeasonStats from '../../hooks/useSeasonStats'
import { seasonTiles, seasonTitle } from '../../lib/seasonTiles'

gsap.registerPlugin(ScrollTrigger)

// Paleta del Dossier en oscuro
const C = {
  A: '#4D93D6', // acento azul
  B: '#D4A84B', // dorado: la cifra principal, el mejor atributo y la valoración
  T: '#FFFFFF',
  S: '#C3CFDD',
  gray: '#7A8CA3',
  line: 'rgba(255,255,255,0.1)',
}

const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const num = (v) => parseFloat(String(v ?? '').replace(/[^\d.]/g, '')) || 0
const RING = 2 * Math.PI * 54

// Busca un dato de temporada por etiqueta, sin importar tildes ni mayúsculas.
function useSeasonItems() {
  const season = useSeasonStats()
  return useMemo(() => {
    const items = season ? seasonTiles(season) : playerData.seasonStats
    const by = (re) => items.find((s) => re.test(norm(s.label)))
    const goles = by(/^goles$/)
    const val = by(/valoracion/)
    const rest = items.filter((s) => s !== goles && s !== val)
    return { season, goles, val, rest, by }
  }, [season])
}

export default function StatsDossier() {
  const ref = useRef(null)
  const { season, goles, val, rest, by } = useSeasonItems()

  const G = num(goles?.value)
  const PJ = num(by(/^partidos$/)?.value)
  const T = num(by(/^tiros al arco$/)?.value)
  const MIN = num(by(/^minutos$/)?.value)
  const A = num(by(/^asistencias$/)?.value)
  const V = num(val?.value)

  // Lecturas que salen de cruzar los números; si falta un dato, no se muestra.
  const reads = [
    MIN && G && [`${Math.round(MIN / G)}'`, 'minutos en cancha por cada gol'],
    PJ && G && [(G / PJ).toFixed(2).replace('.', ','), 'goles por partido jugado'],
    T && G && [`${Math.round((G / T) * 100)}%`, 'de sus tiros al arco terminan en gol'],
    G && A && [G + A, 'goles y asistencias en total'],
  ].filter(Boolean)

  const attrs = [...playerData.stats].sort((a, b) => b.value - a.value)
  const media = Math.round(attrs.reduce((t, a) => t + a.value, 0) / (attrs.length || 1))
  const yearShort = (season?.temporada ?? '').toString() || '2026'

  const ficha = [
    ['Posición', playerData.position],
    ['Pie hábil', playerData.foot],
    ['Edad', `${playerData.age} años`],
    ['Altura', playerData.height.replace('m', ' m')],
    ['Peso', playerData.weight.replace('kg', ' kg')],
    ['Origen', playerData.birthPlace.replace('Paraguay', 'PAR')],
  ]

  // Una sola coreografía al entrar en pantalla: columnas, barras y el círculo.
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 75%', once: true } })
      tl.from('.dz-rv', { y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' })
        .from('.dz-bar', { scaleX: 0, duration: 1.1, stagger: 0.08, ease: 'power2.out' }, 0.3)
        .from('.dz-ring', { attr: { 'stroke-dashoffset': RING }, duration: 1.4, ease: 'power2.out' }, 0.35)
    }, el)
    return () => ctx.revert()
  }, [season])

  return (
    <Box ref={ref}>
      <Box {...lbl} display="flex" gap="18px" alignItems="center" mb="14px">
        <Box as="span">Dossier N.º <Box as="b" color={C.B}>{playerData.number}</Box></Box>
        <Box as="i" flex={1} h="1px" bg={C.line} />
        <Box as="span">{seasonTitle(season, 'Temporada 2025 / 2026')}</Box>
      </Box>
      <Box mb={{ base: 7, lg: 10 }}>
        <Text fontFamily="mono" fontSize="11px" fontWeight={700} letterSpacing="0.24em"
          textTransform="uppercase" color={C.B} mb={1}>
          Informe de la temporada
        </Text>
        <Text as="h2" fontFamily="heading" fontSize={{ base: '44px', md: 'clamp(44px, 5.4vw, 84px)' }} lineHeight={0.9} color={C.A}>
          Estadísticas
        </Text>
      </Box>

      <Grid
        templateColumns={{ base: '1fr', md: '1fr 1fr', xl: 'minmax(0,1.05fr) minmax(0,1fr) minmax(0,1fr)' }}
        borderTop={`2px solid ${C.T}`}
      >
        {/* Portada: la cifra que lo define y las lecturas */}
        <Box className="dz-rv" {...col} pl={0}>
          <Box {...lbl}>La cifra que lo define</Box>
          {goles && (
            <Flex align="flex-end" gap="14px" mt="14px">
              <Box as="b" {...heading} lineHeight={0.8} color={C.B}
                fontSize={{ base: '44vw', md: '180px', xl: 'clamp(150px, 14vw, 240px)' }}>
                {goles.value}
              </Box>
              <Box as="span" fontFamily="mono" fontSize="15px" fontWeight={700} letterSpacing="0.18em"
                textTransform="uppercase" color={C.T} pb="12px" lineHeight={1.3}>
                {goles.label}<br />en {yearShort}
              </Box>
            </Flex>
          )}
          <List listStyleType="none" mt="24px" borderTop={`1px solid ${C.line}`}>
            {reads.map(([b, t]) => (
              <ListItem key={t} display="grid" gridTemplateColumns="84px 1fr" gap="14px" alignItems="baseline"
                py="13px" borderBottom={`1px solid ${C.line}`} fontSize="15px" color={C.S} lineHeight={1.35}>
                <Box as="b" {...heading} fontSize="32px" color={C.A} lineHeight={1}>{b}</Box>
                <Box as="span">{t}</Box>
              </ListItem>
            ))}
          </List>
        </Box>

        {/* Tablero */}
        <Flex className="dz-rv" direction="column" {...col} {...divider} pl={{ base: 0, md: '24px', xl: '28px' }}>
          <Box {...lbl}>Tablero</Box>
          <Grid flex={1} templateColumns="1fr 1fr" templateRows="auto auto 1fr" mt="14px">
            {rest.map((s, i) => (
              <Box key={s.label} py="18px" borderBottom={`1px solid ${C.line}`}
                {...(i % 2 && { pl: '20px', borderLeft: `1px solid ${C.line}` })}>
                <Box as="b" display="block" {...heading} lineHeight={0.9} color={C.T}
                  fontSize={{ base: '52px', xl: 'clamp(48px, 4.2vw, 72px)' }}>
                  {s.value}
                </Box>
                <Text as="small" {...small} mt="8px">{s.label}</Text>
              </Box>
            ))}
            {val && (
              <Flex gridColumn="1 / -1" direction="column" align="center" justify="center"
                gap="14px" pt="22px" pb="6px" textAlign="center">
                <Text as="small" {...small}>{val.label}</Text>
                <Box position="relative" w={{ base: '170px', xl: 'clamp(150px, 13vw, 190px)' }} aspectRatio="1">
                  <chakra.svg viewBox="0 0 120 120" aria-hidden="true"
                    w="100%" h="100%" transform="rotate(-90deg)" overflow="visible">
                    <chakra.circle cx="60" cy="60" r="54" fill="none" strokeWidth={9} stroke={C.line} />
                    <chakra.circle className="dz-ring" cx="60" cy="60" r="54" fill="none" strokeWidth={9}
                      stroke={C.B} strokeLinecap="round" filter="drop-shadow(0 0 10px rgba(212,168,75,0.45))"
                      strokeDasharray={RING} strokeDashoffset={RING * (1 - Math.min(V, 10) / 10)} />
                  </chakra.svg>
                  <Flex as="b" position="absolute" inset={0} align="center" justify="center"
                    {...heading} lineHeight={1} color={C.T} fontSize={{ base: '64px', xl: 'clamp(56px, 5vw, 80px)' }}>
                    {val.value}
                  </Flex>
                </Box>
              </Flex>
            )}
          </Grid>
        </Flex>

        {/* Atributos, de mayor a menor */}
        <Box className="dz-rv" {...col} pr={0} pl={{ base: 0, xl: '28px' }}
          gridColumn={{ md: '1 / -1', xl: 'auto' }}
          borderLeft={{ base: 0, xl: `1px solid ${C.line}` }}
          borderTop={{ base: `1px solid ${C.line}`, xl: 0 }}>
          <Box {...lbl}>Atributos, de mayor a menor</Box>
          <Box mt="14px">
            {attrs.map((a, i) => {
              const first = i === 0
              return (
                <Grid key={a.label} templateColumns="26px minmax(0,1fr) 48px" templateAreas={'"n l v" "n u v"'}
                  gap="6px 12px" alignItems="center" py={first ? '14px' : '11px'} borderBottom={`1px solid ${C.line}`}>
                  <Box as="i" gridArea="n" fontStyle="normal" fontFamily="mono" fontSize="12px" color={C.gray}>
                    {String(i + 1).padStart(2, '0')}
                  </Box>
                  <Box as="span" gridArea="l" fontSize={first ? '19px' : '16px'} fontWeight={first ? 700 : 500} color={C.T}>
                    {first && (
                      <Text as="span" display="block" fontFamily="mono" fontSize="11px" fontWeight={700}
                        letterSpacing="0.2em" textTransform="uppercase" color={C.B} mb="2px">
                        Su mejor arma
                      </Text>
                    )}
                    {a.label}
                  </Box>
                  <Box as="b" gridArea="v" justifySelf="end" {...heading} fontSize={first ? '40px' : '30px'}
                    lineHeight={1} color={first ? C.B : C.A}>
                    {a.value}
                  </Box>
                  <Box gridArea="u" h={first ? '6px' : '4px'} bg={C.line} borderRadius="2px" overflow="hidden">
                    <Box className="dz-bar" h="100%" w={`${a.value}%`} bg={first ? C.B : C.A}
                      borderRadius="2px" transformOrigin="left" />
                  </Box>
                </Grid>
              )
            })}
          </Box>
          <Flex {...lbl} fontWeight={400} justify="space-between" align="baseline" mt="16px">
            Media general
            <Box as="b" {...heading} fontSize="28px" color={C.T} letterSpacing={0}>{media}</Box>
          </Flex>
        </Box>
      </Grid>

      {/* Ficha al pie */}
      <Grid
        templateColumns={{ base: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)', xl: 'repeat(6, minmax(0,1fr))' }}
        borderTop={`1px solid ${C.line}`} borderBottom={`2px solid ${C.T}`}
      >
        {ficha.map(([k, v], i) => (
          <Box key={k} py="16px" pr="16px" borderBottom={{ base: `1px solid ${C.line}`, xl: 0 }} {...fichaSide(i)}>
            <Text as="small" {...small} mt={0}>{k}</Text>
            <Box as="b" display="block" mt="6px" fontSize="16px" fontWeight={700} color={C.T}>{v}</Box>
          </Box>
        ))}
      </Grid>
    </Box>
  )
}

// Estilos compartidos, como props de Chakra
const lbl = {
  fontFamily: 'mono', fontSize: '11px', fontWeight: 700, letterSpacing: '0.24em',
  textTransform: 'uppercase', color: C.gray,
}

const small = {
  display: 'block', fontFamily: 'mono', fontSize: '11px',
  letterSpacing: '0.2em', color: C.gray, textTransform: 'uppercase',
}

const heading = { fontFamily: 'heading', fontWeight: 400 }

// Cada columna del cuerpo: aire arriba y abajo; a los costados solo en escritorio.
const col = {
  minW: 0,
  pt: { base: '22px', xl: '26px' },
  pb: { base: '22px', xl: '30px' },
  pr: { base: 0, xl: '28px' },
}

// Separador entre columnas: arriba en móvil, a la izquierda desde tablet.
const divider = {
  borderLeft: { base: 0, md: `1px solid ${C.line}` },
  borderTop: { base: `1px solid ${C.line}`, md: 0 },
}

// Ficha: 2 columnas en móvil, 3 en tablet y 6 en escritorio, con su separador a la izquierda.
function fichaSide(i) {
  if (i % 2) {
    return {
      pl: { base: '16px', md: 0, xl: '16px' },
      borderLeft: { base: `1px solid ${C.line}`, md: 0, xl: `1px solid ${C.line}` },
    }
  }
  return i ? { pl: { xl: '16px' }, borderLeft: { xl: `1px solid ${C.line}` } } : {}
}
