// cols: { head, width, headPad, pad, cell, className }
export default function Table({ cols, rows, width, empty }) {
  const total = cols.reduce((n, c) => n + c.width, 0);
  return (
    <div className="table-box" style={{ maxWidth: width }}>
      <table>
        <colgroup>{cols.map((c, i) => <col key={i} style={{ width: `${(c.width / total) * 100}%` }} />)}</colgroup>
        <thead>
          <tr>{cols.map((c, i) => <th key={i} style={{ paddingLeft: c.headPad }}>{c.head || <span className="sr">Actions</span>}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              {cols.map((c, i) => <td key={i} data-label={c.head} className={c.className} style={{ paddingLeft: c.pad }}>{c.cell(r)}</td>)}
            </tr>
          ))}
          {!rows.length && <tr className="empty"><td colSpan={cols.length}>{empty}</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
