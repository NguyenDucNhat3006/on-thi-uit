export default function Illustration() {
  return (
    <svg
      viewBox="0 0 260 212"
      fill="none"
      aria-hidden="true"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <linearGradient id="crm-blue" x2=".4" y2="1">
          <stop stopColor="#80b6ff" />
          <stop offset=".45" stopColor="#4c88fa" />
          <stop offset="1" stopColor="#2450bf" />
        </linearGradient>
        <linearGradient id="crm-white" x2=".3" y2="1">
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#e1efff" />
        </linearGradient>
        <linearGradient id="crm-gold" x2=".3" y2="1">
          <stop stopColor="#ffe696" />
          <stop offset="1" stopColor="#ffae31" />
        </linearGradient>
        <g id="crm-user" stroke="#193f85" strokeWidth="3">
          <circle r="31" fill="#99c4ff" />
          <circle cy="-3" r="31" fill="url(#crm-white)" />
          <circle cy="-11" r="9.5" fill="url(#crm-blue)" />
          <path d="M-18 14C-17-4 17-4 18 14Q1 30-18 14Z" fill="url(#crm-blue)" />
        </g>
      </defs>
      <ellipse cx="129" cy="187" rx="95" ry="10" fill="#dceaff" />
      <path
        d="M43 106Q98-28 214 87L136 163Z"
        fill="#eef5ff"
        stroke="#9ebdf6"
        strokeWidth="3"
        strokeDasharray="6 10"
      />
      <path d="M46 95 135 126 196 74M135 126 109 50" stroke="#497ec9" strokeWidth="5" />
      <use href="#crm-user" transform="translate(45 104) scale(.9)" />
      <use href="#crm-user" transform="translate(203 73)" />
      <use href="#crm-user" transform="translate(108 44) scale(1.08)" />
      <g stroke="#193f85" strokeWidth="3.5">
        <circle cx="129" cy="134" r="54" fill="#224daf" />
        <circle cx="129" cy="128" r="54" fill="url(#crm-blue)" />
        <circle cx="129" cy="112" r="16" fill="url(#crm-white)" />
        <path d="M96 155C99 122 159 122 162 155Q128 181 96 155Z" fill="url(#crm-white)" />
        <path
          d="M164 151C160 127 180 122 190 136C205 117 228 134 217 152Q208 165 190 176Q169 163 164 151Z"
          fill="url(#crm-gold)"
        />
      </g>
      <path d="M174 143Q176 137 181 138" stroke="white" strokeWidth="4" />
      <path d="M55 26V46M45 36H65M231 121V137M223 129H239" stroke="#e69c27" strokeWidth="5" />
    </svg>
  )
}
