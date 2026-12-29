import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Button } from './Button'

describe('Button', () => {
  it('renders a button with type=button by default and handles click', async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Save</Button>)
    const button = screen.getByRole('button', { name: 'Save' })
    expect(button).toHaveAttribute('type', 'button')
    await userEvent.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
  })
  it('supports submit and disabled', async () => {
    const onClick = vi.fn()
    render(
      <Button type="submit" disabled onClick={onClick}>
        Send
      </Button>,
    )
    const button = screen.getByRole('button', { name: 'Send' })
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('data-disabled', 'true')
    await userEvent.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })
  it('renders a real link with as="a" and forwards ref', () => {
    const ref = createRef<HTMLAnchorElement>()
    render(
      <Button as="a" href="/docs" ref={ref}>
        Docs
      </Button>,
    )
    expect(screen.getByRole('link', { name: 'Docs' })).toHaveAttribute('href', '/docs')
    expect(ref.current?.tagName).toBe('A')
  })
  it('makes a disabled link non-focusable and prevents click', async () => {
    const onClick = vi.fn()
    render(
      <Button as="a" href="/docs" disabled onClick={onClick}>
        Docs
      </Button>,
    )
    const link = screen.getByText('Docs')
    expect(link).not.toHaveAttribute('href')
    expect(link).toHaveAttribute('aria-disabled', 'true')
    expect(link).toHaveAttribute('tabindex', '-1')
    await userEvent.click(link)
    expect(onClick).not.toHaveBeenCalled()
  })
})
