import licenseText from '../../public/licenses/ZSAL-v1.txt?raw'

export function LicensePage() {
  return (
    <section className="downloads-page">
      <a className="back-link" href="#/">
        <span aria-hidden>←</span> Back to home
      </a>

      <div className="page-head">
        <span className="badge">Legal</span>
        <h1 className="page-title">Zeax Source-Available License v1</h1>
        <p className="page-lead">
          Lagu Music Player is source-available under the Zeax Source-Available License v1
          (ZSAL v1). Read the full license below or download a plain-text copy.
        </p>
      </div>

      <div className="license-actions">
        <a className="btn btn--primary" href="/licenses/ZSAL-v1.txt" download="ZSAL-v1.txt">
          Download ZSAL v1 (.txt)
        </a>
      </div>

      <pre className="license-text">{licenseText}</pre>
    </section>
  )
}
