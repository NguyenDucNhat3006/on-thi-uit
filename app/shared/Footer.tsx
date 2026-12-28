import { Maintenance } from '../portal/Portal'
import { site } from '../portal/public'
const profile = 'https://github.com/NguyenDucNhat3006'
const external = { target: '_blank', rel: 'noopener noreferrer' }
export function Footer() {
  return (
    <>
      <Maintenance />
      <footer className="uit-footer" aria-label="Tác giả và dự án">
        <div className="uit-byline">
          Phát triển bởi <strong>{site.author}</strong>
          <a className="admin-link" href="admin.html">
            Quản trị
          </a>
        </div>
        <div className="uit-socials">
          <a href={site.facebook || 'https://www.facebook.com/ducnhat.306/'} {...external}>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="uit-facebook">
              <path
                fill="currentColor"
                d="M23 12a11 11 0 1 0-12.72 10.87v-7.69H7.49V12h2.79V9.58c0-2.76 1.64-4.29 4.16-4.29 1.21 0 2.47.22 2.47.22v2.71h-1.39c-1.37 0-1.8.85-1.8 1.72V12h3.05l-.49 3.18h-2.56v7.69A11 11 0 0 0 23 12Z"
              />
            </svg>
            Facebook
          </a>
          <a href={site.github || profile} {...external}>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="uit-github">
              <path
                fill="currentColor"
                d="M12 .9a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.13.68-3.79-1.32-3.79-1.32-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.71 2.63 1.22 3.27.93.1-.72.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.11-.29-.5-1.43.11-2.97 0 0 .95-.3 3.09 1.15a10.8 10.8 0 0 1 5.63 0c2.14-1.45 3.08-1.15 3.08-1.15.62 1.54.23 2.68.12 2.97.72.79 1.15 1.79 1.15 3.02 0 4.32-2.63 5.27-5.14 5.55.41.35.77 1.03.77 2.08v3.09c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .9Z"
              />
            </svg>
            GitHub
          </a>
          <a href={site.instagram || 'https://www.instagram.com/dnht.g/'} {...external}>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="uit-instagram"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
              <circle cx="12" cy="12" r="4.5" />
              <circle cx="17.8" cy="6.3" r="1.3" stroke="none" fill="currentColor" />
            </svg>
            Instagram
          </a>
        </div>
        <a
          className="uit-repo"
          href={profile + '/on-thi-uit'}
          {...external}
          title="Mở repo Ôn thi UIT rồi bấm Star"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="#ffcc4b"
            stroke="#be7506"
            strokeWidth="1.4"
            strokeLinejoin="round"
          >
            <path d="m12 2 3.13 6.36 7.02 1.02-5.07 4.95 1.19 6.99L12 18.02l-6.27 3.3 1.19-6.99-5.07-4.95 7.02-1.02Z" />
          </svg>
          Tặng mình 1 sao trên GitHub
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 18 18 6M7 6h11v11" />
          </svg>
        </a>
      </footer>
    </>
  )
}
