import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'

const HASH_WAIT_MS = 4000

const scrollToHash = (id: string) => {
  const reveal = () => {
    const target = document.getElementById(id)
    target?.scrollIntoView()
    return target !== null
  }
  if (reveal()) return undefined
  const observer = new MutationObserver(() => {
    if (reveal()) observer.disconnect()
  })
  observer.observe(document.body, { childList: true, subtree: true })
  const timer = window.setTimeout(() => observer.disconnect(), HASH_WAIT_MS)
  return () => {
    observer.disconnect()
    window.clearTimeout(timer)
  }
}

export const ScrollManager = () => {
  const { pathname, hash } = useLocation()
  const previousPathname = useRef('')

  useEffect(() => {
    const pathnameChanged = previousPathname.current !== pathname
    previousPathname.current = pathname
    if (hash) return scrollToHash(decodeURIComponent(hash.slice(1)))
    if (pathnameChanged) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}
