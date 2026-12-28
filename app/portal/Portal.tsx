import { useState, useEffect, useRef } from 'react'
import { extraCourses, hasLibrary, publication, site } from './public'
import { lesson } from './model'
import './portal.css'
export function MoreCourses() {
  return extraCourses.map((id) => (
    <a key={id} href={lesson(id)}>
      <b>{id}</b>
      {publication.courses[id].name}
    </a>
  ))
}
export function Bulletin({ course }: { course?: string }) {
  const [dismissed, dismiss] = useState<string[]>([])
  const notes = site.notices.filter((n) => n.visible && !dismissed.includes(n.id))
  const more = course && hasLibrary(course)
  if (!notes.length && !more) return null
  return (
    <div className="admin-extras">
      {notes.map((n) => (
        <section key={n.id}>
          <div>
            <strong>{n.title}</strong>
            <p>{n.body}</p>
          </div>
          <button aria-label="Đóng thông báo" onClick={() => dismiss((prev) => prev.concat(n.id))}>
            ×
          </button>
        </section>
      ))}
      {more && <a href={lesson(course)}>Đề thi và học liệu bổ sung · {course} →</a>}
    </div>
  )
}
export function Maintenance() {
  const code = location.pathname.split('/').pop()?.split('.')[0].toUpperCase() || ''
  const hidden = publication.courses[code]?.hidden
  const modal = useRef<HTMLDialogElement>(null)
  const blocked = site.maintenance || hidden
  useEffect(() => {
    const el = modal.current
    if (!blocked || !el) return
    el.showModal()
    return () => el.close()
  }, [blocked])
  if (!blocked) return null
  return (
    <dialog
      className="portal-closed"
      ref={modal}
      onCancel={(e) => e.preventDefault()}
      aria-label="Thông báo truy cập"
    >
      <section>
        <strong>{site.name}</strong>
        <h1>{hidden ? 'Môn học đang ẩn' : 'Trang đang bảo trì'}</h1>
        <p>{hidden ? 'Bạn có thể chọn môn học khác.' : site.message}</p>
        <a href="./">Trang chủ</a> · <a href="admin.html">Quản trị</a>
      </section>
    </dialog>
  )
}
