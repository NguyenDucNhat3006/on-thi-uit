export function Matrix({ rows }: { rows: string[][] }) {
  if (!rows.length) return null
  return (
    <div className="matrix">
      <table>
        <thead>
          <tr>
            {rows[0].map((v, i) => (
              <th key={i} scope="col">
                {v}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.slice(1).map((row, i) => (
            <tr key={i}>
              {row.map((v, j) => (
                <td key={j}>{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
