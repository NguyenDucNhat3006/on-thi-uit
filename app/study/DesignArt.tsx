import type { ReactNode } from 'react'
const icons: Record<string, ReactNode> = {
  store: (
    <>
      <path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" />
      <path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244" />
      <path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />
    </>
  ),
  layers: (
    <>
      <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
      <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
      <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <path d="M16 3.128a4 4 0 0 1 0 7.744" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <circle cx="9" cy="7" r="4" />
    </>
  ),
  classes: (
    <>
      <rect x="16" y="16" width="6" height="6" rx="1" />
      <rect x="2" y="16" width="6" height="6" rx="1" />
      <rect x="9" y="2" width="6" height="6" rx="1" />
      <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" />
      <path d="M12 12V8" />
    </>
  ),
  seq: (
    <>
      <path d="M8 3 4 7l4 4" />
      <path d="M4 7h16" />
      <path d="m16 21 4-4-4-4" />
      <path d="M20 17H4" />
    </>
  ),
  pen: (
    <>
      <path d="M13 21h8" />
      <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
    </>
  ),
  book: (
    <>
      <path d="M12 5v16" />
      <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />
    </>
  ),
  bug: (
    <>
      <path d="M12 20v-9" />
      <path d="M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z" />
      <path d="M14.12 3.88 16 2" />
      <path d="M21 21a4 4 0 0 0-3.81-4" />
      <path d="M21 5a4 4 0 0 1-3.55 3.97" />
      <path d="M22 13h-4" />
      <path d="M3 21a4 4 0 0 1 3.81-4" />
      <path d="M3 5a4 4 0 0 0 3.55 3.97" />
      <path d="M6 13H2" />
      <path d="m8 2 1.88 1.88" />
      <path d="M9 7.13V6a3 3 0 1 1 6 0v1.13" />
    </>
  ),
  video: (
    <>
      <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
      <rect x="2" y="6" width="14" height="12" rx="2" />
    </>
  ),
  heart: (
    <>
      <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
    </>
  ),
  return: (
    <>
      <path d="M9 14 4 9l5-5" />
      <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11" />
    </>
  ),
  bolt: (
    <>
      <path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />
    </>
  ),
  calendar: (
    <>
      <path d="M8 2v3" />
      <path d="M16 2v3" />
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18" />
      <path d="M8 13h.01" />
      <path d="M12 13h.01" />
      <path d="M16 13h.01" />
      <path d="M8 17h.01" />
      <path d="M12 17h.01" />
      <path d="M16 17h.01" />
    </>
  ),
  market: (
    <>
      <path d="M10 12h4" />
      <path d="M10 8h4" />
      <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
      <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" />
      <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
    </>
  ),
  truck: (
    <>
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
      <path d="M15 18H9" />
      <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
      <circle cx="17" cy="18" r="2" />
      <circle cx="7" cy="18" r="2" />
    </>
  ),
  repeat: (
    <>
      <path d="m17 2 4 4-4 4" />
      <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
      <path d="m7 22-4-4 4-4" />
      <path d="M21 13v1a4 4 0 0 1-4 4H3" />
    </>
  ),
  hammer: (
    <>
      <path d="m14 13-8.381 8.38a1 1 0 0 1-3.001-3l8.384-8.381" />
      <path d="m16 16 6-6" />
      <path d="m21.5 10.5-8-8" />
      <path d="m8 8 6-6" />
      <path d="m8.5 7.5 8 8" />
    </>
  ),
  gift: (
    <>
      <path d="M12 7v14" />
      <path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />
      <path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5" />
      <rect x="3" y="7" width="18" height="4" rx="1" />
    </>
  ),
  case: (
    <>
      <path d="M12 12h.01" />
      <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      <path d="M22 13a18.15 18.15 0 0 1-20 0" />
      <rect width="20" height="14" x="2" y="6" rx="2" />
    </>
  ),
  arrow: (
    <>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </>
  ),
  next: (
    <>
      <path d="m9 18 6-6-6-6" />
    </>
  ),
  back: (
    <>
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </>
  ),
  file: (
    <>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path d="M10 9H8" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </>
  ),
  bookmark: (
    <>
      <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
    </>
  ),
  print: (
    <>
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
      <rect x="6" y="14" width="12" height="8" rx="1" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </>
  ),
  moon: (
    <>
      <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
    </>
  ),
  check: (
    <>
      <path d="M20 6 9 17l-5-5" />
    </>
  ),
  x: (
    <>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </>
  ),
  search: (
    <>
      <path d="m21 21-4.34-4.34" />
      <circle cx="11" cy="11" r="8" />
    </>
  ),
  folder: (
    <>
      <path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />
    </>
  ),
  shuffle: (
    <>
      <path d="m18 14 4 4-4 4" />
      <path d="m18 2 4 4-4 4" />
      <path d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22" />
      <path d="M2 6h1.972a4 4 0 0 1 3.6 2.2" />
      <path d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45" />
    </>
  ),
  zoom: (
    <>
      <path d="M8 3H5a2 2 0 0 0-2 2v3" />
      <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
      <path d="M3 16v3a2 2 0 0 0 2 2h3" />
      <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
    </>
  ),
  time: (
    <>
      <line x1="10" x2="14" y1="2" y2="2" />
      <line x1="12" x2="15" y1="14" y2="11" />
      <circle cx="12" cy="14" r="8" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </>
  ),
  link: (
    <>
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </>
  ),
}
export function DiagramIcon({
  name,
  size = 19,
  filled = false,
}: {
  name: string
  size?: number
  filled?: boolean
}) {
  return (
    <svg
      width={size}
      height={size}
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {icons[name]}
    </svg>
  )
}
export const sketches = [
  <div className="example">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 640 202"
      role="img"
      aria-label="Kiến trúc hệ thống"
      style={{ background: 'white', fontFamily: "'Be Vietnam Pro',sans-serif" }}
    >
      <defs>
        <marker
          id="x1arrow"
          viewBox="-1 0 14 12"
          markerWidth="14"
          markerHeight="15"
          refX="11"
          refY="6"
          orient="auto"
          markerUnits="userSpaceOnUse"
        >
          <path d="M1,1 L11,6 1,11Z" fill="#193d51" stroke="#193d51" strokeWidth="1.45" />
        </marker>
        <marker
          id="x1open"
          viewBox="-1 0 14 12"
          markerWidth="14"
          markerHeight="15"
          refX="11"
          refY="6"
          orient="auto"
          markerUnits="userSpaceOnUse"
        >
          <path d="M1,1 L11,6 1,11" fill="none" stroke="#193d51" strokeWidth="1.45" />
        </marker>
        <marker
          id="x1general"
          viewBox="-1 0 14 12"
          markerWidth="18"
          markerHeight="15"
          refX="11"
          refY="6"
          orient="auto"
          markerUnits="userSpaceOnUse"
        >
          <path d="M1,1 L11,6 1,11Z" fill="white" stroke="#193d51" strokeWidth="1.45" />
        </marker>
        <marker
          id="x1diamond"
          viewBox="-1 0 14 12"
          markerWidth="14"
          markerHeight="15"
          refX="0"
          refY="6"
          orient="auto"
          markerUnits="userSpaceOnUse"
        >
          <path d="M0,6 L6,2 12,6 6,10Z" fill="#193d51" stroke="#193d51" strokeWidth="1.45" />
        </marker>
      </defs>
      <rect
        x="24"
        y="38"
        width="165"
        height="53"
        rx="5"
        fill="white"
        stroke="#08766c"
        strokeWidth="1.5"
      />
      <text x="106" y="70" fontWeight="600" fontSize="17" fill="#193d51" textAnchor="middle">
        Web / Mobile
      </text>
      <rect
        x="236"
        y="38"
        width="165"
        height="53"
        rx="5"
        fill="#e4f6f1"
        stroke="#08766c"
        strokeWidth="1.5"
      />
      <text x="318" y="70" fontWeight="600" fontSize="17" fill="#193d51" textAnchor="middle">
        Checkout Service
      </text>
      <rect
        x="448"
        y="38"
        width="165"
        height="53"
        rx="5"
        fill="white"
        stroke="#08766c"
        strokeWidth="1.5"
      />
      <text x="530" y="70" fontWeight="600" fontSize="17" fill="#193d51" textAnchor="middle">
        Order DB
      </text>
      <path
        d="M190 64 L235 64"
        stroke="#193d51"
        strokeWidth="1.7"
        strokeLinejoin="round"
        fill="none"
        markerEnd="url(#x1arrow)"
      />
      <path
        d="M402 64 L447 64"
        stroke="#193d51"
        strokeWidth="1.7"
        strokeLinejoin="round"
        fill="none"
        markerEnd="url(#x1arrow)"
      />
      <rect
        x="235"
        y="146"
        width="165"
        height="43"
        rx="5"
        fill="#ffefe0"
        stroke="#b54c19"
        strokeWidth="1.5"
        strokeDasharray="5 3"
      />
      <text x="317" y="173" fontWeight="600" fontSize="16" fill="#b54c19" textAnchor="middle">
        Cổng thanh toán
      </text>
      <path
        d="M278 92 L278 145"
        stroke="#193d51"
        strokeWidth="1.7"
        strokeLinejoin="round"
        fill="none"
        markerEnd="url(#x1arrow)"
      />
      <path
        d="M359 145 L359 92"
        stroke="#193d51"
        strokeWidth="1.7"
        strokeLinejoin="round"
        fill="none"
        markerEnd="url(#x1open)"
        strokeDasharray="6 5"
      />
      <text x="264" y="125" fontWeight="500" fontSize="15" fill="#193d51" textAnchor="end">
        Tạo giao dịch qua API
      </text>
      <text x="375" y="125" fontWeight="500" fontSize="15" fill="#193d51" textAnchor="start">
        Nhận kết quả qua IPN
      </text>
      <text x="107" y="24" fontWeight="500" fontSize="14" fill="#193d51" textAnchor="middle">
        Presentation
      </text>
      <text x="318" y="24" fontWeight="500" fontSize="14" fill="#193d51" textAnchor="middle">
        Business
      </text>
      <text x="531" y="24" fontWeight="500" fontSize="14" fill="#193d51" textAnchor="middle">
        Data
      </text>
    </svg>
  </div>,
  <div className="example">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 640 202"
      role="img"
      aria-label="Use Case và yêu cầu"
      style={{ background: 'white', fontFamily: "'Be Vietnam Pro',sans-serif" }}
    >
      <defs>
        <marker
          id="x2arrow"
          viewBox="-1 0 14 12"
          markerWidth="14"
          markerHeight="15"
          refX="11"
          refY="6"
          orient="auto"
          markerUnits="userSpaceOnUse"
        >
          <path d="M1,1 L11,6 1,11Z" fill="#193d51" stroke="#193d51" strokeWidth="1.45" />
        </marker>
        <marker
          id="x2open"
          viewBox="-1 0 14 12"
          markerWidth="14"
          markerHeight="15"
          refX="11"
          refY="6"
          orient="auto"
          markerUnits="userSpaceOnUse"
        >
          <path d="M1,1 L11,6 1,11" fill="none" stroke="#193d51" strokeWidth="1.45" />
        </marker>
        <marker
          id="x2general"
          viewBox="-1 0 14 12"
          markerWidth="18"
          markerHeight="15"
          refX="11"
          refY="6"
          orient="auto"
          markerUnits="userSpaceOnUse"
        >
          <path d="M1,1 L11,6 1,11Z" fill="white" stroke="#193d51" strokeWidth="1.45" />
        </marker>
        <marker
          id="x2diamond"
          viewBox="-1 0 14 12"
          markerWidth="14"
          markerHeight="15"
          refX="0"
          refY="6"
          orient="auto"
          markerUnits="userSpaceOnUse"
        >
          <path d="M0,6 L6,2 12,6 6,10Z" fill="#193d51" stroke="#193d51" strokeWidth="1.45" />
        </marker>
      </defs>
      <rect
        x="120"
        y="6"
        width="510"
        height="185"
        rx="5"
        fill="white"
        stroke="#08766c"
        strokeWidth="1.5"
      />
      <text x="132" y="30" fontWeight="600" fontSize="15" fill="#08766c" textAnchor="start">
        Shop
      </text>
      <circle cx="56" cy="55" r="11" fill="#e4f6f1" stroke="#193d51" strokeWidth="2" />
      <path
        d="M56 66v31m-21 -20h42m-37 41l16 -21 16 21"
        stroke="#193d51"
        strokeWidth="2"
        strokeLinejoin="round"
        fill="none"
      />
      <text x="56" y="139" fontWeight="600" fontSize="15" fill="#193d51" textAnchor="middle">
        Khách
      </text>
      <path d="M75 77 L167 99" stroke="#193d51" strokeWidth="1.7" strokeLinejoin="round" fill="none" />
      <ellipse cx="235" cy="99" rx="85" ry="27" fill="#e4f6f1" stroke="#08766c" strokeWidth="1.7" />
      <text x="235" y="104" fontWeight="500" fontSize="17" fill="#193d51" textAnchor="middle">
        Thanh toán
      </text>
      <ellipse cx="517" cy="53" rx="85" ry="27" fill="#e4f6f1" stroke="#08766c" strokeWidth="1.7" />
      <text x="517" y="58" fontWeight="500" fontSize="17" fill="#193d51" textAnchor="middle">
        Kiểm tra tồn
      </text>
      <ellipse cx="517" cy="145" rx="85" ry="27" fill="#e4f6f1" stroke="#08766c" strokeWidth="1.7" />
      <text x="517" y="150" fontWeight="500" fontSize="17" fill="#193d51" textAnchor="middle">
        Áp mã
      </text>
      <path
        d="M310 86 L441 65"
        stroke="#193d51"
        strokeWidth="1.7"
        strokeLinejoin="round"
        fill="none"
        markerEnd="url(#x2open)"
        strokeDasharray="6 5"
      />
      <text x="360" y="55" fontWeight="600" fontSize="15" fill="#b54c19" textAnchor="middle">
        «include»
      </text>
      <path
        d="M441 132 L310 112"
        stroke="#193d51"
        strokeWidth="1.7"
        strokeLinejoin="round"
        fill="none"
        markerEnd="url(#x2open)"
        strokeDasharray="6 5"
      />
      <text x="360" y="150" fontWeight="600" fontSize="15" fill="#b54c19" textAnchor="middle">
        «extend»
      </text>
    </svg>
  </div>,
  <div className="example">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 640 202"
      role="img"
      aria-label="Class Diagram và dữ liệu"
      style={{ background: 'white', fontFamily: "'Be Vietnam Pro',sans-serif" }}
    >
      <defs>
        <marker
          id="x3arrow"
          viewBox="-1 0 14 12"
          markerWidth="14"
          markerHeight="15"
          refX="11"
          refY="6"
          orient="auto"
          markerUnits="userSpaceOnUse"
        >
          <path d="M1,1 L11,6 1,11Z" fill="#193d51" stroke="#193d51" strokeWidth="1.45" />
        </marker>
        <marker
          id="x3open"
          viewBox="-1 0 14 12"
          markerWidth="14"
          markerHeight="15"
          refX="11"
          refY="6"
          orient="auto"
          markerUnits="userSpaceOnUse"
        >
          <path d="M1,1 L11,6 1,11" fill="none" stroke="#193d51" strokeWidth="1.45" />
        </marker>
        <marker
          id="x3general"
          viewBox="-1 0 14 12"
          markerWidth="18"
          markerHeight="15"
          refX="11"
          refY="6"
          orient="auto"
          markerUnits="userSpaceOnUse"
        >
          <path d="M1,1 L11,6 1,11Z" fill="white" stroke="#193d51" strokeWidth="1.45" />
        </marker>
        <marker
          id="x3diamond"
          viewBox="-1 0 14 12"
          markerWidth="14"
          markerHeight="15"
          refX="0"
          refY="6"
          orient="auto"
          markerUnits="userSpaceOnUse"
        >
          <path d="M0,6 L6,2 12,6 6,10Z" fill="#193d51" stroke="#193d51" strokeWidth="1.45" />
        </marker>
      </defs>
      <rect
        x="8"
        y="25"
        width="145"
        height="125"
        rx="0"
        fill="white"
        stroke="#193d51"
        strokeWidth="1.5"
      />
      <rect
        x="8"
        y="25"
        width="145"
        height="39"
        rx="0"
        fill="#e4f6f1"
        stroke="#193d51"
        strokeWidth="1.5"
      />
      <path d="M8 108 L153 108" stroke="#193d51" strokeWidth="1.7" strokeLinejoin="round" fill="none" />
      <text x="80" y="50" fontWeight="700" fontSize="17" fill="#193d51" textAnchor="middle">
        Order
      </text>
      <text x="80" y="92" fontWeight="400" fontSize="17" fill="#193d51" textAnchor="middle">
        − id: int
      </text>
      <text x="80" y="134" fontWeight="400" fontSize="17" fill="#193d51" textAnchor="middle">
        + total()
      </text>
      <rect
        x="248"
        y="25"
        width="145"
        height="125"
        rx="0"
        fill="white"
        stroke="#193d51"
        strokeWidth="1.5"
      />
      <rect
        x="248"
        y="25"
        width="145"
        height="39"
        rx="0"
        fill="#e4f6f1"
        stroke="#193d51"
        strokeWidth="1.5"
      />
      <path
        d="M248 108 L393 108"
        stroke="#193d51"
        strokeWidth="1.7"
        strokeLinejoin="round"
        fill="none"
      />
      <text x="320" y="50" fontWeight="700" fontSize="17" fill="#193d51" textAnchor="middle">
        OrderItem
      </text>
      <text x="320" y="92" fontWeight="400" fontSize="17" fill="#193d51" textAnchor="middle">
        − qty: int
      </text>
      <text x="320" y="134" fontWeight="400" fontSize="17" fill="#193d51" textAnchor="middle">
        + subtotal()
      </text>
      <rect
        x="488"
        y="25"
        width="145"
        height="125"
        rx="0"
        fill="white"
        stroke="#193d51"
        strokeWidth="1.5"
      />
      <rect
        x="488"
        y="25"
        width="145"
        height="39"
        rx="0"
        fill="#e4f6f1"
        stroke="#193d51"
        strokeWidth="1.5"
      />
      <path
        d="M488 108 L633 108"
        stroke="#193d51"
        strokeWidth="1.7"
        strokeLinejoin="round"
        fill="none"
      />
      <text x="560" y="50" fontWeight="700" fontSize="17" fill="#193d51" textAnchor="middle">
        Product
      </text>
      <text x="560" y="92" fontWeight="400" fontSize="17" fill="#193d51" textAnchor="middle">
        − sku: String
      </text>
      <text x="560" y="134" fontWeight="400" fontSize="17" fill="#193d51" textAnchor="middle">
        + getPrice()
      </text>
      <path
        d="M153 85 L248 85"
        stroke="#193d51"
        strokeWidth="1.7"
        strokeLinejoin="round"
        fill="none"
        markerStart="url(#x3diamond)"
      />
      <text x="171" y="71" fontWeight="500" fontSize="15" fill="#193d51" textAnchor="middle">
        1
      </text>
      <text x="227" y="71" fontWeight="500" fontSize="15" fill="#193d51" textAnchor="middle">
        1..*
      </text>
      <path d="M393 85 L488 85" stroke="#193d51" strokeWidth="1.7" strokeLinejoin="round" fill="none" />
      <text x="411" y="71" fontWeight="500" fontSize="15" fill="#193d51" textAnchor="middle">
        0..*
      </text>
      <text x="467" y="71" fontWeight="500" fontSize="15" fill="#193d51" textAnchor="middle">
        1
      </text>
      <text x="320" y="182" fontWeight="500" fontSize="16" fill="#193d51" textAnchor="middle">
        Thoi đặc ở Order. Mỗi dòng đơn tham chiếu một Product.
      </text>
    </svg>
  </div>,
  <div className="example">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 640 202"
      role="img"
      aria-label="Sequence và tự luận"
      style={{ background: 'white', fontFamily: "'Be Vietnam Pro',sans-serif" }}
    >
      <defs>
        <marker
          id="x4arrow"
          viewBox="-1 0 14 12"
          markerWidth="14"
          markerHeight="15"
          refX="11"
          refY="6"
          orient="auto"
          markerUnits="userSpaceOnUse"
        >
          <path d="M1,1 L11,6 1,11Z" fill="#193d51" stroke="#193d51" strokeWidth="1.45" />
        </marker>
        <marker
          id="x4open"
          viewBox="-1 0 14 12"
          markerWidth="14"
          markerHeight="15"
          refX="11"
          refY="6"
          orient="auto"
          markerUnits="userSpaceOnUse"
        >
          <path d="M1,1 L11,6 1,11" fill="none" stroke="#193d51" strokeWidth="1.45" />
        </marker>
        <marker
          id="x4general"
          viewBox="-1 0 14 12"
          markerWidth="18"
          markerHeight="15"
          refX="11"
          refY="6"
          orient="auto"
          markerUnits="userSpaceOnUse"
        >
          <path d="M1,1 L11,6 1,11Z" fill="white" stroke="#193d51" strokeWidth="1.45" />
        </marker>
        <marker
          id="x4diamond"
          viewBox="-1 0 14 12"
          markerWidth="14"
          markerHeight="15"
          refX="0"
          refY="6"
          orient="auto"
          markerUnits="userSpaceOnUse"
        >
          <path d="M0,6 L6,2 12,6 6,10Z" fill="#193d51" stroke="#193d51" strokeWidth="1.45" />
        </marker>
      </defs>
      <rect
        x="16"
        y="5"
        width="132"
        height="33"
        rx="5"
        fill="#e4f6f1"
        stroke="#08766c"
        strokeWidth="1.5"
      />
      <text x="82" y="27" fontWeight="600" fontSize="17" fill="#08766c" textAnchor="middle">
        UI
      </text>
      <path
        d="M82 38 L82 194"
        stroke="#476272"
        strokeWidth="1.7"
        strokeLinejoin="round"
        fill="none"
        strokeDasharray="6 5"
      />
      <rect
        x="252"
        y="5"
        width="132"
        height="33"
        rx="5"
        fill="#e4f6f1"
        stroke="#08766c"
        strokeWidth="1.5"
      />
      <text x="318" y="27" fontWeight="600" fontSize="17" fill="#08766c" textAnchor="middle">
        Order
      </text>
      <path
        d="M318 38 L318 194"
        stroke="#476272"
        strokeWidth="1.7"
        strokeLinejoin="round"
        fill="none"
        strokeDasharray="6 5"
      />
      <rect
        x="488"
        y="5"
        width="132"
        height="33"
        rx="5"
        fill="#e4f6f1"
        stroke="#08766c"
        strokeWidth="1.5"
      />
      <text x="554" y="27" fontWeight="600" fontSize="17" fill="#08766c" textAnchor="middle">
        Inventory
      </text>
      <path
        d="M554 38 L554 194"
        stroke="#476272"
        strokeWidth="1.7"
        strokeLinejoin="round"
        fill="none"
        strokeDasharray="6 5"
      />
      <path
        d="M82 79 L318 79"
        stroke="#193d51"
        strokeWidth="1.7"
        strokeLinejoin="round"
        fill="none"
        markerEnd="url(#x4arrow)"
      />
      <text x="200" y="68" fontWeight="500" fontSize="16" fill="#193d51" textAnchor="middle">
        1. Call cancel(id)
      </text>
      <rect
        x="14"
        y="91"
        width="612"
        height="103"
        rx="0"
        fill="none"
        stroke="#193d51"
        strokeWidth="1.5"
      />
      <text
        x="31"
        y="114"
        fontWeight="600"
        fontSize="15"
        fill="#b54c19"
        textAnchor="start"
        stroke="white"
        strokeWidth="6"
        strokeLinejoin="round"
        paintOrder="stroke"
      >
        opt [được hủy]
      </text>
      <path
        d="M318 129 L554 129"
        stroke="#193d51"
        strokeWidth="1.7"
        strokeLinejoin="round"
        fill="none"
        markerEnd="url(#x4arrow)"
      />
      <text x="436" y="119" fontWeight="500" fontSize="16" fill="#193d51" textAnchor="middle">
        2. Call restock(items)
      </text>
      <path
        d="M554 178 L318 178"
        stroke="#193d51"
        strokeWidth="1.7"
        strokeLinejoin="round"
        fill="none"
        markerEnd="url(#x4open)"
        strokeDasharray="6 5"
      />
      <text x="436" y="166" fontWeight="500" fontSize="16" fill="#193d51" textAnchor="middle">
        3. Return success
      </text>
    </svg>
  </div>,
]
