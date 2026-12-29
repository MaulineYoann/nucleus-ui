import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useState,
  type HTMLAttributes,
  type ImgHTMLAttributes,
  type ReactEventHandler,
} from 'react'

type AvatarStatus = 'idle' | 'loading' | 'loaded' | 'error'
const AvatarContext = createContext<{ status: AvatarStatus; setStatus: (s: AvatarStatus) => void }>(
  {
    status: 'idle',
    setStatus: () => undefined,
  },
)

export type AvatarRootProps = HTMLAttributes<HTMLSpanElement>
export type AvatarImageProps = ImgHTMLAttributes<HTMLImageElement>
export interface AvatarFallbackProps extends HTMLAttributes<HTMLSpanElement> {
  delayMs?: number
}

const Root = forwardRef<HTMLSpanElement, AvatarRootProps>(function AvatarRoot(props, ref) {
  const [status, setStatus] = useState<AvatarStatus>('idle')
  return (
    <AvatarContext.Provider value={{ status, setStatus }}>
      <span {...props} ref={ref} data-state={status} />
    </AvatarContext.Provider>
  )
})

const Image = forwardRef<HTMLImageElement, AvatarImageProps>(function AvatarImage(
  { src, onLoad, onError, alt = '', ...props },
  ref,
) {
  const { status, setStatus } = useContext(AvatarContext)
  useEffect(() => {
    setStatus(src ? 'loading' : 'error')
  }, [src, setStatus])

  if (!src || status === 'error') return null

  const handleLoad: ReactEventHandler<HTMLImageElement> = (event) => {
    setStatus('loaded')
    onLoad?.(event)
  }
  const handleError: ReactEventHandler<HTMLImageElement> = (event) => {
    setStatus('error')
    onError?.(event)
  }
  return (
    <img
      {...props}
      ref={ref}
      src={src}
      alt={alt}
      onLoad={handleLoad}
      onError={handleError}
      data-state={status}
    />
  )
})

const Fallback = forwardRef<HTMLSpanElement, AvatarFallbackProps>(function AvatarFallback(
  { delayMs = 0, ...props },
  ref,
) {
  const { status } = useContext(AvatarContext)
  const [delayElapsed, setDelayElapsed] = useState(delayMs <= 0)
  useEffect(() => {
    if (delayMs <= 0) {
      setDelayElapsed(true)
      return
    }
    setDelayElapsed(false)
    const timer = window.setTimeout(() => setDelayElapsed(true), delayMs)
    return () => window.clearTimeout(timer)
  }, [delayMs])

  if (status === 'loaded' || !delayElapsed) return null
  return <span {...props} ref={ref} data-state={status} />
})

export const Avatar = { Root, Image, Fallback }
