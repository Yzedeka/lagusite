import { DownloadIcon, LinuxIcon, MusicIcon, WindowsIcon } from '@/icons'
import {
  APP,
  LINUX_DEB_URL,
  LINUX_FLATPAK_URL,
  REPO_URL,
  WINDOWS_DOWNLOAD_URL,
  WINDOWS_PORTABLE_URL
} from '@/config'

const PACKAGES: {
  name: string
  detail: string
  icon: typeof WindowsIcon
  href: string
  action: string
}[] = [
  {
    name: 'Windows Installer',
    detail: 'NSIS installer for Windows 10/11 (x64)',
    icon: WindowsIcon,
    href: WINDOWS_DOWNLOAD_URL,
    action: 'Download installer'
  },
  {
    name: 'Windows Portable',
    detail: 'Single portable executable (x64)',
    icon: WindowsIcon,
    href: WINDOWS_PORTABLE_URL,
    action: 'Download portable exe'
  },
  {
    name: 'Linux .deb',
    detail: 'Debian and Ubuntu package (amd64)',
    icon: LinuxIcon,
    href: LINUX_DEB_URL,
    action: 'Download .deb'
  },
  {
    name: 'Linux Flatpak',
    detail: 'Single-file Flatpak bundle (x86_64)',
    icon: LinuxIcon,
    href: LINUX_FLATPAK_URL,
    action: 'Download Flatpak'
  }
]

export function DownloadsPage() {
  return (
    <section className="downloads-page">
      <a className="back-link" href="#/">
        <span aria-hidden>←</span> Back to home
      </a>

      <div className="page-head">
        <span className="badge">{APP.versionLabel}</span>
        <h1 className="page-title">Download {APP.name}</h1>
        <p className="page-lead">
          {APP.name} {APP.versionLabel} is available for Windows and Linux. Choose the package
          that fits your system. macOS builds are still on the way.
        </p>
      </div>

      <div className="platform-grid platform-grid--packages">
        {PACKAGES.map((pkg) => {
          const Icon = pkg.icon
          return (
            <article className="platform-card" key={pkg.name}>
              <div className="platform-card__icon">
                <Icon size={22} />
              </div>
              <h2 className="platform-card__name">{pkg.name}</h2>
              <p className="platform-card__detail">{pkg.detail}</p>
              <a className="btn btn--primary btn--full" href={pkg.href} download>
                <DownloadIcon size={17} />
                {pkg.action}
              </a>
            </article>
          )
        })}
      </div>

      <div className="downloads-note">
        <span className="downloads-note__icon">
          <MusicIcon size={19} />
        </span>
        <div>
          <strong>{APP.name} {APP.versionLabel} packages are ready.</strong>
          <p>
            The Windows installer is signed with the Lagu updater key and receives automatic
            updates. The portable exe runs without installing. The Linux .deb installs with apt
            or dpkg, and the Flatpak bundle can be installed with{' '}
            <code>flatpak install --user Lagu*.flatpak</code>. Follow the project on{' '}
            <a href={REPO_URL} target="_blank" rel="noreferrer">
              GitHub
            </a>{' '}
            for updates. {APP.name} is a local-first music player for music you already own, with
            no streaming, no accounts and no lock-in.
          </p>
        </div>
      </div>
    </section>
  )
}
