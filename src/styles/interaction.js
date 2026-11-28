// Ayudas de interacción compartidas, para usar dentro de `sx` en cada componente.

// Curva de salida (Emil): rápida al empezar y suave al terminar.
export const EASE_OUT = 'cubic-bezier(0.23,1,0.32,1)'

// Hover solo en dispositivos con mouse: en táctil el :hover queda "pegado".
export const onHover = (styles) => ({ '@media (hover: hover) and (pointer: fine)': styles })

// Sin transiciones para quien pide menos movimiento.
export const noMotion = { '@media (prefers-reduced-motion: reduce)': { transition: 'none' } }
