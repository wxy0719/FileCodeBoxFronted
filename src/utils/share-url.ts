import { apiBaseURL } from '@/services/client'

const getApiPrefix = () => {
  if (!apiBaseURL) return ''
  const url = new URL(apiBaseURL, window.location.origin)
  return url.pathname.replace(/\/+$/, '')
}

export function buildAbsoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path
  }

  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  return `${window.location.origin}${getApiPrefix()}${normalizedPath}`
}

export function buildRetrieveUrl(code: string): string {
  const basePath = window.location.pathname.endsWith('/')
    ? window.location.pathname
    : `${window.location.pathname}/`
  return `${window.location.origin}${basePath}#/?code=${code}`
}

export function resolveSetupPath(rawPath: string): string {
  if (!rawPath || /^https?:\/\//i.test(rawPath)) return rawPath
  const prefix = getApiPrefix()
  if (!prefix || rawPath === prefix || rawPath.startsWith(`${prefix}/`)) return rawPath
  return `${prefix}${rawPath.startsWith('/') ? rawPath : `/${rawPath}`}`
}

export function buildDownloadUrl(downloadUrl: string | null): string {
  return downloadUrl ? buildAbsoluteUrl(downloadUrl) : ''
}

export function buildReceivedRecordQrValue(record: {
  code: string
  downloadUrl: string | null
}): string {
  return record.downloadUrl ? buildDownloadUrl(record.downloadUrl) : buildRetrieveUrl(record.code)
}

export function buildSentRecordQrValue(record: { retrieveCode: string }): string {
  return buildRetrieveUrl(record.retrieveCode)
}

export function buildWgetCommand(retrieveCode: string, fileName: string): string {
  return `wget ${buildAbsoluteUrl(`/share/select?code=${retrieveCode}`)} -O "${fileName}"`
}
