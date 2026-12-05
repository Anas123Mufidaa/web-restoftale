import { useEffect } from 'react'
import { SITE } from '../config/siteConfig'
export function useDocumentTitle(label) {
  useEffect(() => {
    document.title = label ? `${label} · ${SITE.name}` : SITE.title
  }, [label])
}
