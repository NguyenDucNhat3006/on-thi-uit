export default function Illustration() {
  return (
    <svg className="art" viewBox="0 0 510 270" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="cap" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#536ae1" />
          <stop offset=".5" stopColor="#243675" />
          <stop offset="1" stopColor="#172559" />
        </linearGradient>
        <linearGradient id="brim">
          <stop stopColor="#101f55" />
          <stop offset=".27" stopColor="#233881" />
          <stop offset=".7" stopColor="#101943" />
          <stop offset="1" stopColor="#304496" />
        </linearGradient>
        <linearGradient id="blue" x2=".2" y2="1">
          <stop stopColor="#689bff" />
          <stop offset=".55" stopColor="#396bff" />
          <stop offset="1" stopColor="#2843d0" />
        </linearGradient>
        <linearGradient id="paper">
          <stop stopColor="#bacbf1" />
          <stop offset=".1" stopColor="#f9fbff" />
          <stop offset=".85" stopColor="#f3f7ff" />
          <stop offset="1" stopColor="#b3c7f6" />
        </linearGradient>
        <linearGradient id="gold">
          <stop stopColor="#ff981d" />
          <stop offset=".54" stopColor="#ffca37" />
          <stop offset="1" stopColor="#ffdf70" />
        </linearGradient>
        <linearGradient id="violet" x2="0" y2="1">
          <stop stopColor="#b0a5ff" />
          <stop offset="1" stopColor="#7956ee" />
        </linearGradient>
        <filter id="blur" x="-40%" width="180%" y="-90%" height="280%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <g id="star">
          <path d="M0 -12Q1 -1 11 0Q1 1 0 12Q-1 1 -11 0Q-1 -1 0 -12" />
        </g>
      </defs>
      <ellipse cx="270" cy="242" rx="144" ry="10" fill="#667fe1" opacity=".24" filter="url(#blur)" />
      <path
        d="M13 185C93 214 129 158 93 156C63 154 76 205 151 194M368 139C456 143 454 87 409 102C386 112 414 136 436 96L450 72"
        stroke="#7894ea"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="5 7"
      />
      <g transform="translate(410 51) rotate(-12)">
        <path d="M1 8L71 0L29 43L24 22Z" fill="#7c9fff" />
        <path d="M24 22L71 0L29 43Z" fill="#244bd3" />
        <path d="M27 26L71 0L48 47Z" fill="url(#blue)" />
        <path d="M1 8L71 0L24 22Z" fill="#6191ff" />
      </g>
      <g transform="translate(0 4)">
        <path
          d="M156 195Q140 207 154 222L296 254Q306 256 316 251L396 211Q402 207 396 203L246 170Z"
          fill="#3439be"
        />
        <path d="M307 219L395 181Q389 193 396 205L311 246Q303 249 297 247L294 220Z" fill="url(#paper)" />
        <path d="M312 228L385 195M316 237L391 202" stroke="#b1bfec" strokeWidth="1.4" />
        <path
          d="M149 196Q146 185 162 180L244 144L396 176Q405 180 396 186L311 226Q297 233 297 243L304 255L155 223Q144 219 149 196"
          fill="url(#violet)"
        />
        <path
          d="M155 184L299 216Q308 218 304 225Q294 234 303 254L156 222C140 219 143 184 155 184"
          fill="#6857df"
        />
        <path d="M159 191L289 220" stroke="#a29aff" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M170 192Q166 203 171 217M179 196Q175 206 180 220" stroke="#c8c0ff" strokeWidth="3.5" />
        <path d="M131 185L256 217Q263 219 271 216L367 180L246 147Z" fill="#e58c22" />
        <path d="M134 166L259 193L266 211L137 181Z" fill="url(#paper)" />
        <path d="M138 172L244 198M147 179L249 204" stroke="#ccd4ed" strokeWidth="1.2" />
        <path
          d="M128 158L228 122L362 152Q376 155 369 176Q368 181 361 183L267 218Q250 216 256 198Q258 191 251 191L129 164Q123 162 128 158"
          fill="url(#gold)"
        />
        <path
          d="M261 194L368 156Q373 159 370 173Q370 179 363 182L266 218Q252 217 256 201L256 197Z"
          fill="#ffaf25"
        />
        <path d="M282 193L349 170" stroke="#ffe287" strokeWidth="3" strokeLinecap="round" />
        <path
          d="M158 148L289 181Q299 184 310 179L398 145Q404 149 397 154L304 192Q297 195 288 193L157 162Z"
          fill="#1946c7"
        />
        <path d="M295 155L396 120Q389 134 396 149L303 187Q298 189 290 187Z" fill="url(#paper)" />
        <path d="M305 166L387 134M302 178L391 143" stroke="#c0cdf4" strokeWidth="1.4" />
        <path d="M331 151L349 144Q351 164 353 187L342 183L333 195Q330 166 331 151" fill="#ff6544" />
        <path
          d="M155 126L249 94Q255 92 265 94L395 119Q404 122 395 126L302 163Q298 165 286 163Z"
          fill="#729cff"
        />
        <path
          d="M158 125L299 156Q305 158 301 164Q291 174 299 193L158 163Q147 161 148 142Q149 128 158 125"
          fill="url(#blue)"
        />
        <path d="M166 134L287 161" stroke="#8dbbff" strokeWidth="2.5" strokeLinecap="round" />
        <path
          d="M175 136Q170 145 174 159M184 138Q179 148 183 161M276 158Q271 167 275 181"
          stroke="#c1dcff"
          strokeWidth="3.5"
        />
      </g>
      <ellipse cx="268" cy="135" rx="78" ry="11" fill="#18298c" filter="url(#blur)" opacity=".34" />
      <g transform="translate(-5 -4) rotate(6 270 84)">
        <path d="M197 82L203 130Q258 160 340 123L341 75" fill="url(#brim)" />
        <path d="M203 129Q260 153 340 122" stroke="#172557" strokeWidth="4" />
        <path d="M218 103L220 127" stroke="#516abe" strokeWidth="5" strokeLinecap="round" opacity=".4" />
        <path
          d="M145 77L272 29L393 63L393 70L275 123L145 84Z"
          fill="#101e4b"
          stroke="#131e51"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M145 77L270 26L393 63L273 115Z"
          fill="url(#cap)"
          stroke="#314389"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path
          d="M153 76L269 30L386 64"
          stroke="#788df5"
          strokeWidth="2"
          strokeLinecap="round"
          opacity=".7"
        />
        <path
          d="M269 68L188 99Q181 102 181 110L181 142"
          stroke="#c97714"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M269 66L187 96Q179 99 179 108L179 142"
          stroke="#ffcf38"
          strokeWidth="4.4"
          strokeLinecap="round"
        />
        <ellipse cx="269" cy="66" rx="11" ry="6" fill="#172653" />
        <ellipse cx="268" cy="64" rx="10" ry="5" fill="#647ee2" />
        <path d="M179 139Q168 145 170 171Q180 178 191 170Q191 149 179 139" fill="url(#gold)" />
        <path d="M179 147L177 170M182 148L185 170" stroke="#e78923" strokeWidth="1.5" />
        <circle cx="180" cy="139" r="6.5" fill="#ffb126" stroke="#de8421" strokeWidth="1.3" />
      </g>
      <use href="#star" transform="translate(122 55) scale(1.22)" fill="#ffb719" />
      <use href="#star" transform="translate(83 101) scale(.7)" fill="#5984ff" />
      <use href="#star" transform="translate(426 189) scale(1.12)" fill="#ffb122" />
      <use href="#star" transform="translate(360 32) scale(.7)" fill="#8f83ff" />
      <circle cx="119" cy="226" r="4" fill="#7e8ffa" />
      <circle cx="393" cy="99" r="3" fill="#ffae31" />
      <circle cx="161" cy="30" r="3" fill="#8f9efd" />
      <path
        d="M127 105L115 96M125 117L106 116M451 169L461 159M458 181L474 179"
        stroke="#8ca7ff"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  )
}
