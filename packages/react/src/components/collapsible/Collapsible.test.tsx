import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Collapsible } from './Collapsible'

describe('Collapsible', () => {
  it('toggles uncontrolled content with aria-expanded and aria-controls', async () => {
    render(
      <Collapsible.Root>
        <Collapsible.Trigger>Details</Collapsible.Trigger>
        <Collapsible.Content>Hidden text</Collapsible.Content>
      </Collapsible.Root>,
    )
    const trigger = screen.getByRole('button', { name: 'Details' })
    const content = screen.getByText('Hidden text')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(trigger).toHaveAttribute('aria-controls', content.id)
    expect(content).toHaveAttribute('hidden')
    await userEvent.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(content).not.toHaveAttribute('hidden')
  })
  it('supports controlled open and callback', async () => {
    const onOpenChange = vi.fn()
    function Example() {
      const [open, setOpen] = useState(false)
      return (
        <Collapsible.Root
          open={open}
          onOpenChange={(next) => {
            onOpenChange(next)
            setOpen(next)
          }}
        >
          <Collapsible.Trigger>More</Collapsible.Trigger>
          <Collapsible.Content>Body</Collapsible.Content>
        </Collapsible.Root>
      )
    }
    render(<Example />)
    await userEvent.click(screen.getByRole('button', { name: 'More' }))
    expect(onOpenChange).toHaveBeenCalledWith(true)
    expect(screen.getByText('Body')).not.toHaveAttribute('hidden')
  })
  it('disabled root prevents toggling', async () => {
    render(
      <Collapsible.Root disabled>
        <Collapsible.Trigger>Details</Collapsible.Trigger>
        <Collapsible.Content>Body</Collapsible.Content>
      </Collapsible.Root>,
    )
    const trigger = screen.getByRole('button', { name: 'Details' })
    expect(trigger).toBeDisabled()
    await userEvent.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })
  it('defaultOpen renders content visible', () => {
    render(
      <Collapsible.Root defaultOpen>
        <Collapsible.Trigger>Details</Collapsible.Trigger>
        <Collapsible.Content>Body</Collapsible.Content>
      </Collapsible.Root>,
    )
    expect(screen.getByText('Body')).not.toHaveAttribute('hidden')
  })
})
