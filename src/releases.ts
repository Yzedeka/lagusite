/**
 * Release metadata shown across the site.
 * Windows and Linux packages are available; macOS builds follow.
 */
export const APP = {
  name: 'Lagu',
  version: 'r1.0',
  versionLabel: 'r1.0',
  tagline: 'A lightweight, local-first desktop music player for your own library.'
} as const

export const WINDOWS_DOWNLOAD_URL = '/downloads/Lagu%20Music%20Player_1.0.0_x64-setup.exe'
export const WINDOWS_PORTABLE_URL = '/downloads/Lagu%20Music%20Player_1.0.0_x64-portable.exe'
export const LINUX_DEB_URL = '/downloads/Lagu%20Music%20Player_1.0.0_amd64.deb'
export const LINUX_FLATPAK_URL = '/downloads/Lagu%20Music%20Player_1.0.0_x86_64.flatpak'
export const LATEST_MANIFEST_URL = '/downloads/latest.json'

export type Os = 'windows' | 'macos' | 'linux'
