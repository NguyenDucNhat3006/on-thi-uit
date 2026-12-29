import { logo } from '../portal/public'
export const paths = {
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
  paper: 'M6 3h8l5 5v13H5V3h1M14 3v6h5M8 13h8M8 17h5',
  book: 'M12 6v15M12 6Q7 2 2 4v15q5-2 10 2 5-4 10-2V4q-5-2-10 2Z',
  cards:
    'M7 6V4q0-2 2-2h10q2 0 2 2v12q0 2-2 2h-1M5 6h10q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V8q0-2 2-2Zm2 5h6m-6 4h4',
  history: 'M3 5v5h5M3 10a9 9 0 1 1 1.5 7M12 7v5l3 2',
  moon: 'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0',
  shuffle: 'M3 5h2q3 0 5 4l4 7q2 3 5 3h2m-3-3 3 3-3 3M3 19h2q3 0 5-4M14 8q2-3 5-3h2m-3-3 3 3-3 3',
  zap: 'M13 2 4 14h7l-1 8 10-13h-8l1-7Z',
  go: 'M9 5l7 7-7 7',
  prev: 'm15 5-7 7 7 7',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2',
  check: 'M4 12l5 5L20 6',
  x: 'M6 6l12 12M18 6 6 18',
  mc: 'M10 6h11M10 12h11M10 18h11M2 5l2 2 3-4M2 12l2 2 3-4M2 19l2 2 3-4',
  pen: 'M4 16 17 3a1.6 1.6 0 0 1 2 0l2 2a1.6 1.6 0 0 1 0 2L8 20l-5 1 1-5ZM15 5l4 4M4 16l4 4',
  save: 'M6 3h12q1 0 1 1v17l-7-5-7 5V4q0-1 1-1Z',
  wrong: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M9 9l6 6m0-6-6 6',
  calc: 'M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2ZM8 6h8v2H8zM8 12h.1m3.9 0h.1m3.9 0h.1M8 15h.1m3.9 0h.1m3.9 0v3M8 18h.1m3.9 0h.1',
  info: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 11v5m0-9v.1',
  chart: 'M4 20v-6m6 6V9m6 11V4m5 16H2',
  flag: 'M5 22V4q3-3 7-1t8 0v11q-4 2-8 0t-7 1',
  repeat: 'M3 11a9 9 0 1 1 2 7M3 4v7h6',
  cap: 'M1 9l11-6 11 6-11 6zM5 11v6q7 6 14 0v-6M22 10v7',
  layers: 'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  home: 'M3 10L12 3L21 10V21H15V14H9V21H3Z',
}
export const colors = ['#3766f7', '#8a59e6', '#00a384', '#ec8b27', '#dd588c', '#378bce']

export type SymbolName = keyof typeof paths
export function Icon({ name }: { name: SymbolName }) {
  return (
    <svg className="u-icon" aria-hidden="true" viewBox="0 0 24 24">
      <path d={paths[name]} />
    </svg>
  )
}
export function Glyph({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="ui" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}
export function Logo() {
  return (
    <img
      src={logo}
      alt=""
      width="100%"
      height="100%"
      style={{ display: 'block', objectFit: 'contain', borderRadius: 'inherit' }}
    />
  )
}
