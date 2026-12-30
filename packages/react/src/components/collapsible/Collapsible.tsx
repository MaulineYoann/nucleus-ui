import {
  createContext,
  forwardRef,
  useContext,
  useId,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { useControllableState } from '../../hooks/useControllableState.js'

interface CollapsibleContextValue {
  open: boolean
  disabled: boolean
  contentId: string
  toggle: () => void
}
const CollapsibleContext = createContext<CollapsibleContextValue | null>(null)
function useCollapsibleContext() {
  const context = useContext(CollapsibleContext)
  if (!context) throw new Error('Collapsible subcomponents must be used inside Collapsible.Root')
  return context
}

export interface CollapsibleRootProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  disabled?: boolean
  children?: ReactNode
}
export type CollapsibleTriggerProps = ButtonHTMLAttributes<HTMLButtonElement>
export type CollapsibleContentProps = HTMLAttributes<HTMLDivElement>

const Root = forwardRef<HTMLDivElement, CollapsibleRootProps>(function CollapsibleRoot(
  { open, defaultOpen = false, onOpenChange, disabled = false, children, ...props },
  ref,
) {
  const [isOpen, setOpen] = useControllableState({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  })
  const contentId = useId()
  const toggle = () => {
    if (!disabled) setOpen(!isOpen)
  }
  return (
    <CollapsibleContext.Provider value={{ open: isOpen, disabled, contentId, toggle }}>
      <div
        {...props}
        ref={ref}
        data-state={isOpen ? 'open' : 'closed'}
        data-disabled={disabled || undefined}
      >
        {children}
      </div>
    </CollapsibleContext.Provider>
  )
})

const Trigger = forwardRef<HTMLButtonElement, CollapsibleTriggerProps>(function CollapsibleTrigger(
  { type = 'button', disabled, onClick, ...props },
  ref,
) {
  const context = useCollapsibleContext()
  const isDisabled = disabled || context.disabled
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event)
    if (!event.defaultPrevented) context.toggle()
  }
  return (
    <button
      {...props}
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-expanded={context.open}
      aria-controls={context.contentId}
      data-state={context.open ? 'open' : 'closed'}
      data-disabled={isDisabled || undefined}
      onClick={handleClick}
    />
  )
})

const Content = forwardRef<HTMLDivElement, CollapsibleContentProps>(
  function CollapsibleContent(props, ref) {
    const context = useCollapsibleContext()
    return (
      <div
        {...props}
        ref={ref}
        id={context.contentId}
        hidden={!context.open}
        data-state={context.open ? 'open' : 'closed'}
      />
    )
  },
)

export const Collapsible = { Root, Trigger, Content }
