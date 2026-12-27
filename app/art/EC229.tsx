export default function Illustration() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 300" aria-hidden="true" className="art">
      <defs>
        <linearGradient id="brass" x2="1" y2=".3">
          <stop stopColor="#cc7831" />
          <stop offset=".36" stopColor="#ffca73" />
          <stop offset=".66" stopColor="#ffe4a4" />
          <stop offset="1" stopColor="#c87931" />
        </linearGradient>
        <linearGradient id="pan" x2=".2" y2="1">
          <stop stopColor="#fff1c4" />
          <stop offset=".4" stopColor="#ffcb68" />
          <stop offset="1" stopColor="#d78430" />
        </linearGradient>
        <linearGradient id="paper" x2=".2" y2="1">
          <stop stopColor="#e9d7ba" />
          <stop offset=".45" stopColor="#fffbed" />
          <stop offset="1" stopColor="#fff3d7" />
        </linearGradient>
        <linearGradient id="book" x2="1" y2=".2">
          <stop stopColor="#446bda" />
          <stop offset=".55" stopColor="#193f9b" />
          <stop offset="1" stopColor="#142e72" />
        </linearGradient>
        <linearGradient id="base" x2=".1" y2="1">
          <stop stopColor="#5b88ed" />
          <stop offset=".55" stopColor="#2b50bd" />
          <stop offset="1" stopColor="#1a357c" />
        </linearGradient>
        <g id="plate" strokeLinecap="round" strokeLinejoin="round">
          <circle cy="3" r="5" fill="url(#brass)" stroke="#985625" strokeWidth="1.5" />
          <path d="M0 8L-52 95M0 8L52 95M0 8L-1 95" fill="none" stroke="#a56c32" strokeWidth="2.4" />
          <path
            d="M-56 95Q-48 123 0 124Q46 123 56 95Z"
            fill="url(#pan)"
            stroke="#b47130"
            strokeWidth="1.7"
          />
          <path d="M-48 98Q-34 112 -10 113" fill="none" stroke="#fff1b8" strokeWidth="3.5" />
          <rect
            x="-59"
            y="92"
            rx="3"
            width="118"
            height="7"
            fill="url(#brass)"
            stroke="#ae6225"
            strokeWidth="1.5"
          />
        </g>
        <path id="star" d="M0 -12Q1 -1 10 0Q1 1 0 12Q-1 1 -10 0Q-1 -1 0 -12" />
      </defs>
      <ellipse cx="258" cy="266" rx="203" ry="17" fill="#a0bcf6" opacity=".45" />
      <circle cx="276" cy="151" r="133" fill="#c8ddff" opacity=".64" />
      <circle cx="276" cy="151" r="115" fill="none" stroke="#fbffff" strokeWidth="1.4" opacity=".9" />
      <g fill="#fff" opacity=".85">
        <path d="M41 102q1-15 19-15 6-28 34-15 11 3 12 16 13-5 22 14z" />
        <path d="M355 130q2-14 25-14 17-22 38 1 20-8 26 13z" />
      </g>
      <g fill="#739cea">
        <use href="#star" x="111" y="47" />
        <use href="#star" transform="translate(420 97) scale(.7)" />
        <use href="#star" transform="translate(73 174) scale(.8)" />
      </g>
      <g fill="#e6a53b">
        <use href="#star" x="373" y="33" />
        <use href="#star" transform="translate(157 121) scale(.6)" />
        <circle cx="113" cy="160" r="3.5" />
        <circle cx="312" cy="70" r="3" />
      </g>
      <g transform="translate(395 238) rotate(9)">
        <path d="M0 0q6-48 49-105" stroke="#567dcb" strokeWidth="3" fill="none" />
        <path
          fill="#7199e1"
          d="M11 -29Q5 -62 -12 -67Q-17 -41 11 -29M19 -48Q11 -75 22 -87Q32 -70 19 -48M27 -66Q45 -91 67 -83Q59 -66 27 -66M34 -80Q32 -109 53 -117Q61 -97 34 -80M10 -24Q34 -49 56 -40Q43 -19 10 -24M19 -45Q37 -65 65 -62Q57 -42 19 -45"
        />
      </g>
      <g strokeLinejoin="round" strokeLinecap="round">
        <path
          d="M81 225L314 213 395 224 394 258 165 282 78 264Q60 257 69 235Z"
          fill="#173475"
          stroke="#173475"
          strokeWidth="3"
        />
        <path d="M161 244L391 222Q383 242 391 254L161 277Q146 261 161 244" fill="url(#paper)" />
        <path d="M165 254L385 233M165 269L387 246M167 259L315 245" stroke="#e4cda5" strokeWidth="1.4" />
        <path
          d="M81 223L170 241Q152 260 166 282L79 264Q55 251 81 223"
          fill="url(#base)"
          stroke="#18367e"
          strokeWidth="2"
        />
        <path
          d="M73 229L160 247M73 257L156 275M93 226Q79 238 90 265M145 237Q129 249 140 275"
          fill="none"
          stroke="#edbc67"
          strokeWidth="3"
        />
        <path d="M79 222L304 203 395 221 166 244Z" fill="#4168d9" stroke="#214998" strokeWidth="3" />
        <path d="M201 207L416 200Q429 215 415 230L183 250 110 230 112 205Z" fill="#122c68" />
        <path
          d="M181 212L412 193Q431 198 420 228L181 248Q197 230 181 212Z"
          fill="url(#book)"
          stroke="#162f76"
          strokeWidth="2"
        />
        <path d="M114 205L183 215Q196 228 183 243L114 228Q121 213 114 205" fill="url(#paper)" />
        <path d="M120 211L182 222M120 220L184 232M120 224L181 237" stroke="#e8d5b6" strokeWidth="1.5" />
        <path d="M110 202L336 181 414 193 184 216Z" fill="#507adf" stroke="#183878" strokeWidth="2" />
        <path
          d="M203 220L409 202M204 241L408 221M217 215Q227 222 217 243M226 215Q237 223 226 242M386 200Q396 208 386 229M395 198Q404 207 395 228"
          stroke="#f6c875"
          strokeWidth="2.6"
          fill="none"
        />
        <path
          d="M250 227l41 -4 9 -6 10 4 48 -4M289 225l11 4 12-6"
          stroke="#ffdc8c"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M94 181L310 165 368 177 366 197 149 218 95 204Q80 191 94 181Z"
          fill="#2348a2"
          stroke="#183474"
          strokeWidth="2"
        />
        <path d="M146 191L365 175Q360 186 365 195L147 213Q138 203 146 191" fill="url(#paper)" />
        <path d="M155 201L359 184M154 207L324 192" stroke="#e4d2b4" strokeWidth="1.3" />
        <path d="M94 180L307 163 368 174 148 194Z" fill="#769ff1" stroke="#214598" strokeWidth="2.5" />
        <path
          d="M102 184Q93 193 102 205M130 191Q118 200 129 212"
          stroke="#ffda8d"
          strokeWidth="3.2"
          fill="none"
        />
        <path d="M179 198L210 195 207 229 192 219 176 232Z" fill="#ec8748" />
        <ellipse cx="260" cy="184" rx="61" ry="9" fill="#153675" opacity=".38" />
        <path
          d="M208 177Q209 166 260 165Q310 166 312 177V184Q308 193 260 193Q211 192 208 184Z"
          fill="url(#base)"
          stroke="#163578"
          strokeWidth="2"
        />
        <ellipse cx="260" cy="176" rx="51" ry="8" fill="#476bc6" stroke="#f6c66f" strokeWidth="3" />
        <path
          d="M228 173Q230 164 243 161L252 144H268L277 161Q291 164 292 173Q264 181 228 173Z"
          fill="url(#brass)"
          stroke="#ab642a"
          strokeWidth="1.8"
        />
        <path d="M252 154L255 54H265L269 154Z" fill="url(#brass)" stroke="#aa6325" strokeWidth="2" />
        <rect x="248" y="139" width="24" height="8" rx="4" fill="url(#brass)" stroke="#a25d2a" />
        <path
          d="M259 54Q251 41 260 18Q270 42 261 54"
          stroke="#ab6927"
          strokeWidth="2"
          fill="url(#brass)"
        />
        <path
          d="M141 64C181 77 226 42 260 49C304 54 334 51 376 43L378 51Q348 67 318 64Q272 58 260 61C222 56 182 88 140 72Z"
          fill="url(#brass)"
          stroke="#ae6f27"
          strokeWidth="2"
        />
        <use href="#plate" transform="translate(140 69) scale(.85)" />
        <use href="#plate" transform="translate(378 48) scale(.85)" />
        <circle cx="260" cy="55" r="16" fill="url(#brass)" stroke="#93561e" strokeWidth="2" />
        <circle cx="260" cy="55" r="9" fill="#24499d" stroke="#fff2bf" strokeWidth="2" />
        <circle cx="257" cy="52" r="2.8" fill="#fff" />
      </g>
    </svg>
  )
}
