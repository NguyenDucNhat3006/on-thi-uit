export default function Illustration() {
  return (
    <svg viewBox="0 0 520 260" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="spine" x2="0" y2="1">
          <stop stopColor="#487aea" />
          <stop offset=".18" stopColor="#3462cf" />
          <stop offset=".8" stopColor="#214ead" />
          <stop offset="1" stopColor="#153784" />
        </linearGradient>
        <linearGradient id="cap" x1="0" y1="0" x2="1" y2=".4">
          <stop stopColor="#658cf4" />
          <stop offset=".6" stopColor="#3a6cde" />
          <stop offset="1" stopColor="#2454b9" />
        </linearGradient>
        <linearGradient id="capBand">
          <stop stopColor="#102d6e" />
          <stop offset=".22" stopColor="#3159be" />
          <stop offset=".68" stopColor="#1e46a4" />
          <stop offset="1" stopColor="#112d74" />
        </linearGradient>
        <linearGradient id="page" x2=".1" y2="1">
          <stop stopColor="#c5d9fb" />
          <stop offset=".23" stopColor="white" />
          <stop offset=".75" stopColor="#f6fbff" />
          <stop offset="1" stopColor="#aec7ee" />
        </linearGradient>
        <linearGradient id="gold" x2=".8" y2=".2">
          <stop stopColor="#fdad34" />
          <stop offset=".5" stopColor="#ffdf87" />
          <stop offset="1" stopColor="#f79c24" />
        </linearGradient>
        <path id="spark" d="M0-12Q1.5-1 10 0 1 1 0 12-2 1-10 0-1-1 0-12" />
        <g id="sprig" fill="#87afea">
          <path d="M2 1Q7-44 51-96" stroke="#6c98de" strokeWidth="2" fill="none" />
          <path d="M14-41Q-8-50-4-69Q11-67 14-41M22-56Q10-75 25-87Q35-75 22-56M37-75Q40-101 61-107Q64-87 37-75M31-65Q59-83 76-69Q65-55 31-65M19-45Q45-63 65-48Q49-34 19-45M10-25Q32-42 50-27Q42-18 10-25" />
        </g>
      </defs>
      <ellipse cx="270" cy="229" rx="210" ry="15" fill="#7099e5" opacity=".23" />
      <circle cx="261" cy="133" r="122" fill="#bcd6ff" opacity=".58" />
      <circle cx="261" cy="135" r="104" fill="none" stroke="white" opacity=".86" strokeWidth="1.5" />
      <g fill="#fff" opacity=".85">
        <path d="M25 123q0-13 18-15 8-24 30-17 13 2 15 18 16-4 20 14Z" />
        <path d="M378 128q2-15 17-14 9-25 33-9 14-5 18 13 16-5 20 10Z" />
      </g>
      <g fill="#5f8fde">
        <use href="#spark" x="103" y="52" />
        <use href="#spark" transform="translate(463 148) scale(.65)" />
        <circle cx="56" cy="165" r="3" />
      </g>
      <g fill="#eea733">
        <use href="#spark" x="365" y="36" />
        <use href="#spark" transform="translate(116 138) scale(.76)" />
        <circle cx="336" cy="104" r="3" />
        <circle cx="436" cy="79" r="3" />
      </g>
      <use href="#sprig" transform="translate(359 219) rotate(12)" />
      <use href="#sprig" transform="translate(143 222) scale(-.79 .79) rotate(-15)" />
      <g strokeLinejoin="round" strokeLinecap="round">
        <path
          d="M378 87q32 0 27-19t-16-3q-6 19 45-4"
          stroke="#709be4"
          strokeWidth="1.8"
          strokeDasharray="4 5"
          fill="none"
        />
        <g stroke="#486fd0" strokeWidth="1.6">
          <path fill="white" d="m415 48 64-23-29 43-11-12-10 5-1-11Z" />
          <path fill="#6d96e7" d="m429 61 5-7 45-29-51 25Z" />
          <path fill="#bdd6ff" d="m439 56-5-2 45-29Z" />
        </g>
        <path
          d="M124 189 310 166l83 25-1 32-196 18-73-21q-20-9 1-31Z"
          fill="#163577"
          stroke="#133474"
          strokeWidth="2.5"
        />
        <path d="m190 209 198-17q-10 16-1 27l-197 18Z" fill="url(#page)" />
        <path
          d="M205 218l167-15m-158 23 107-9m-81 13 139-12"
          fill="none"
          stroke="#b2c9ed"
          strokeWidth="1.5"
        />
        <path d="m124 189 73 20q-11 14-1 31l-74-21q-14-13 2-30Z" fill="url(#spine)" />
        <path
          d="M132 192q-12 12-1 29m9-27q-10 15 0 29m40-18q-12 12 0 30"
          stroke="#ffcb60"
          strokeWidth="3"
          fill="none"
        />
        <path d="m309 212 24-2 2 29-12-6-12 10Z" fill="#ee8734" stroke="#db7526" />
        <path
          d="m150 161 179-10 76 20q8 17-4 28l-176 14-76-21q-14-13 1-31Z"
          fill="#234baf"
          stroke="#193c89"
          strokeWidth="2.5"
        />
        <path d="m151 164 77 19q-10 14-4 26l-74-20q-10-12 1-25" fill="url(#page)" />
        <path d="m153 173 64 16m-58-7 41 11" stroke="#afc5eb" strokeWidth="1.5" />
        <path d="m226 182 179-12q9 14-4 28l-176 14q-9-16 1-30Z" fill="url(#spine)" />
        <path
          d="M239 184q-7 9-2 22m9-22q-7 11-2 22m142-33q6 11-3 23m10-24q7 11-3 23m-119-1 83-6"
          fill="none"
          stroke="#ffce76"
          strokeWidth="2.6"
        />
        <path d="m150 161 175-11 80 20-179 12Z" fill="#739ff6" stroke="#214797" strokeWidth="2" />
        <path
          d="m128 136 174-13 73 15-2 28-175 16-70-18q-14-12 0-28Z"
          fill="#173879"
          stroke="#173879"
          strokeWidth="2"
        />
        <path d="m193 154 177-14q-7 12-1 23l-176 15Z" fill="url(#page)" />
        <path d="m219 161 141-12m-160 21 132-11" stroke="#b6cdef" strokeWidth="1.5" />
        <path d="m129 136 69 17q-9 12 0 28l-70-17q-13-11 1-28Z" fill="url(#spine)" />
        <path
          d="M140 139q-9 9-1 26m8-24q-9 9-1 26m36-17q-8 13 0 26"
          stroke="#ffcf77"
          strokeWidth="2.8"
          fill="none"
        />
        <path d="m128 136 176-15 71 17-177 16Z" fill="#5684eb" stroke="#214797" strokeWidth="2" />
        <ellipse cx="245" cy="132" rx="78" ry="12" fill="#224ca9" opacity=".65" />
        <path
          d="M172 76v42q5 21 74 22 66-1 75-21V75Z"
          fill="url(#capBand)"
          stroke="#163880"
          strokeWidth="2"
        />
        <path d="M179 116q63 32 135 0" fill="none" stroke="#5176cc" strokeWidth="2" />
        <path d="M118 67v6l125 44 133-45v-6L246 31Z" fill="#122e71" stroke="#122e71" strokeWidth="2.5" />
        <path d="m118 67 130-41 128 40-132 44Z" fill="url(#cap)" stroke="#193e92" strokeWidth="2.4" />
        <path d="m132 67 116-36 112 35-116 39Z" fill="none" stroke="#9fbefb" strokeWidth="1.3" />
        <path d="m243 67 72 21q8 1 8 11v24" stroke="#a66726" fill="none" strokeWidth="6" />
        <path d="m243 66 72 21q8 1 8 11v25" stroke="#ffcf64" fill="none" strokeWidth="4" />
        <ellipse cx="243" cy="66" rx="9" ry="5" fill="url(#gold)" stroke="#bc771f" strokeWidth="1.7" />
        <path
          d="M321 121q-9 10-9 37l10 3 11-4q0-25-8-36Z"
          fill="url(#gold)"
          stroke="#b67526"
          strokeWidth="1.7"
        />
        <path d="M322 132q-4 17-3 23m7-23 2 23" stroke="#e98c27" strokeWidth="1.4" fill="none" />
        <circle cx="323" cy="122" r="6" fill="url(#gold)" stroke="#b67526" strokeWidth="1.6" />
        <g transform="translate(35 226) rotate(-12)" strokeWidth="1.6">
          <path d="M0 0 23-8h102v16H23Z" fill="#ffe6b5" stroke="#b67729" />
          <path d="M23-8h96V8H23l-5-4 5-5-5-3Z" fill="#ffb734" stroke="#c47c23" />
          <path d="M21-3h90" stroke="#ffe89e" strokeWidth="5" />
          <path d="M24 5h90" stroke="#f49329" strokeWidth="4" />
          <path d="m0 0 10-3v6Z" fill="#183b82" stroke="#183b82" />
          <path d="M119-8h10q12 8 0 16h-10Z" fill="#ff8964" stroke="#bf573e" />
          <path d="M111-8h10V8h-10Z" fill="#e6eeff" stroke="#5374b7" />
        </g>
      </g>
    </svg>
  )
}
