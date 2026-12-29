import {
  forwardRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type MouseEvent,
} from 'react'

type NativeButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color'>
type NativeAnchorProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'color'>

export type ButtonProps =
  | ({ as?: 'button'; disabled?: boolean } & NativeButtonProps)
  | ({ as: 'a'; disabled?: boolean } & Omit<NativeAnchorProps, 'href'> & { href?: string })

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button(props, ref) {
    if (props.as === 'a') {
      const { disabled = false, href, onClick, tabIndex, children, ...rest } = props
      delete (rest as { as?: unknown }).as
      const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
        if (disabled) {
          event.preventDefault()
          return
        }
        onClick?.(event)
      }
      return (
        <a
          {...rest}
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={disabled ? undefined : href}
          aria-disabled={disabled || undefined}
          data-disabled={disabled || undefined}
          tabIndex={disabled ? -1 : tabIndex}
          onClick={handleClick}
        >
          {children}
        </a>
      )
    }

    const { type = 'button', disabled = false, ...rest } = props
    delete (rest as { as?: unknown }).as
    return (
      <button
        {...rest}
        ref={ref as React.Ref<HTMLButtonElement>}
        type={type}
        disabled={disabled}
        data-disabled={disabled || undefined}
      />
    )
  },
)
