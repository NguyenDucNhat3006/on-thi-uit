export default function Illustration({ cover = false }: { cover?: boolean }) {
  return (
    <svg
      viewBox="0 0 490 290"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      fill="none"
      stroke="#163b80"
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2"
    >
      <defs>
        <pattern id="grid" width="23" height="13" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" stroke="none" fill="#b8d3fc" />
        </pattern>
        <g id="case">
          <path d="M0 25 46 0l45 25-45 25Z" fill="#ffe8bb" />
          <path d="M0 25v50l46 26V50Z" fill="#ffb968" />
          <path d="M46 50v51l45-26V25Z" fill="#f29356" />
          <path d="m17 16 46 25v20l10-6V35L28 10Z" fill="#fff5d5" />
          <path d="m8 63 15 8m-15-2 11 6" strokeWidth="3" />
        </g>
        <g id="tier">
          <path d="M0 0v13q0 4 5 7l87 47q8 4 16 0l87-47q5-3 5-7V0" fill="#3971d6" />
          <path d="M5-6 93-53q7-4 14 0l88 47q10 6 0 12l-88 47q-7 4-14 0L5 6Q-5 0 5-6Z" fill="#d9e8ff" />
          <path d="m16 14 67 36" stroke="#c1dcff" strokeWidth="3" />
          <path d="m167 29 1-.6m6-3.3 1-.6m6-3.3 1-.6" stroke="#c1dcff" strokeWidth="3.5" />
        </g>
      </defs>
      <path
        style={cover ? undefined : { display: 'none' }}
        fill="url(#grid)"
        d="M5 0h485v290H5z"
        stroke="none"
        opacity=".56"
      />
      <g stroke="#89abeb" strokeDasharray="5 6" strokeWidth="1.7">
        <path d="m78 160-50-28 136-74 60 37m118-42 99 54-94 54M71 211l119 65 49-26m67-5 34 20 97-54" />
      </g>
      <g fill="#fbfffc" stroke="#89abeb">
        <circle cx="28" cy="132" r="4" />
        <circle cx="190" cy="276" r="4" />
        <circle cx="441" cy="107" r="4" />
        <circle cx="340" cy="265" r="4" />
      </g>
      <g transform="translate(134 187)">
        <path
          d="M0 14 99-40 203 14l-101 58Z"
          fill="#b8d3fc"
          opacity=".35"
          stroke="none"
          transform="translate(4 11)"
        />
        <use href="#tier" y="4" />
        <use href="#tier" y="-17" />
        <use href="#tier" y="-38" />
        <g transform="translate(28 -127)">
          <path d="m10 60 67-36 67 36v55l-67 37-67-36Z" fill="#fff9e9" />
          <path d="M77 93v59l67-37V56Z" fill="#8eb2f9" />
          <path d="m91 91 39-21v34l-39 21Z" fill="#2957b2" />
          <path d="m97 95 27-15v15l-27 15Z" fill="#b8d3fc" strokeWidth="1.4" />
          <path d="m52 91 17 10v46l-17-10Z" fill="#3971d6" />
          <path d="m19 74 26 14v26l-26-14Z" fill="#b8d3fc" />
          <path d="m25 96 10-5m-5 11 9-5" stroke="white" strokeWidth="3" />
          <path d="m147 67 3-28-74-39L9 36 82 77Z" fill="#fffdf6" />
          <path d="M150 39 82 77l-1 17 69-38Z" fill="#3971d6" />
          <path d="M9 36v12l73 41V77Z" fill="#ffd07a" />
          <path d="m10 48 72 40-10 15L0 63Z" fill="#fff9df" />
          <path
            d="m0 63 10-15 12 7-10 15m12 6 10-15 12 7-10 15m12 7 10-15 12 6-10 16"
            fill="#ff9753"
            strokeWidth="1.5"
          />
          <path
            d="M0 63v7q5 11 12 7v-7l-12-7m24 13v7q6 11 12 7v-7Zm24 14v7q6 11 12 7v-7Z"
            fill="#fa8042"
          />
          <path d="M12 70v7q6 11 12 6v-7Zm24 13v7q6 12 12 7v-7Zm24 14v7q6 11 12 6v-7Z" fill="#fffdf5" />
          <path d="m72 103 10-15v14l-10 8Z" fill="#cb603b" />
          <path d="M82 77 9 36 76 0l74 39Z" fill="#d9e8ff" />
          <path d="M27 36 76 10l56 29-50 27Z" fill="#b8d3fc" stroke="#5689ec" />
          <g transform="translate(59 -12)">
            <path d="M0 0 47 25v36L0 36Z" fill="#2957b2" />
            <path d="m0 0 9-5 47 25-9 5Zm47 25 9-5v36l-9 5Z" fill="#8eb2f9" />
            <path d="m10 15 5 3 4 16 14 7 4-9-20-10" stroke="#fff" strokeWidth="2.7" />
            <path d="m20 40 .5.3m11 5.7 .5.3" stroke="#ffd79a" strokeWidth="4" />
          </g>
        </g>
      </g>
      <g transform="translate(32 149) scale(.89)">
        <use href="#case" />
      </g>
      <g transform="translate(407 160)">
        <ellipse cy="53" rx="37" ry="15" fill="#b8d3fc" stroke="none" />
        <path d="M-36-3v48a36 14 0 0 0 72 0V-3" fill="#5689ec" />
        <path d="M-34 0v44q0 6 11 10V0" stroke="none" fill="#b8d3fc" />
        <path d="M-36 12a36 14 0 0 0 72 0m-72 16a36 14 0 0 0 72 0" />
        <ellipse cy="-3" rx="36" ry="14" fill="#d9e8ff" />
        <path d="M16 15h1m0 16h1m-1 16h1" strokeWidth="4" stroke="#fcf7cb" />
      </g>
      <g transform="translate(58 66)">
        <path d="M0 0l45 24v61L0 61Z" fill="#fff" />
        <path d="M0 0l7-4 45 24-7 4Zm45 24 7-4v60l-7 5Z" fill="#92d5c2" />
        <path d="m8 30 26 14M8 41l26 14M8 51l16 9" stroke="#84bdae" strokeWidth="3" />
        <path d="m8 14 14 8" stroke="#e4793e" strokeWidth="5" />
      </g>
      <g transform="translate(355 28)">
        <path d="M0 26 62-9q7-4 7 4v44q0 6-6 9L38 62 24 83l-1-13-17 9q-6 3-6-5Z" fill="#fff" />
        <path d="M13 58V47m12 4V33m12 11V30m12 7V14" strokeWidth="7" stroke="#168674" />
        <path d="M49 37V14" stroke="#ff9753" strokeWidth="7" />
      </g>
      <path
        d="M136 49v16m-8-8h16m205 140v14m-7-7h14M46 43v8m-4-4h8m399 79v11m-5-5h10"
        stroke="#168674"
        strokeWidth="2.6"
      />
    </svg>
  )
}
