import { forwardRef, type TextareaHTMLAttributes } from 'react'

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { invalid = false, disabled, readOnly, required, 'aria-invalid': ariaInvalid, ...props },
  ref,
) {
  return (
    <textarea
      {...props}
      ref={ref}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      aria-invalid={invalid ? true : ariaInvalid}
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
      data-readonly={readOnly || undefined}
      data-required={required || undefined}
    />
  )
})
