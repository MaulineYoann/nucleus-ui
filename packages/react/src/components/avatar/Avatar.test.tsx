import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Avatar } from './Avatar'

describe('Avatar', () => {
  afterEach(() => vi.useRealTimers())
  it('shows fallback while loading then image after load', () => {
    render(
      <Avatar.Root>
        <Avatar.Image src="/yoann.jpg" alt="Yoann Mauline" />
        <Avatar.Fallback>YM</Avatar.Fallback>
      </Avatar.Root>,
    )
    expect(screen.getByText('YM')).toBeInTheDocument()
    fireEvent.load(screen.getByAltText('Yoann Mauline'))
    expect(screen.queryByText('YM')).not.toBeInTheDocument()
    expect(screen.getByAltText('Yoann Mauline')).toBeInTheDocument()
  })
  it('shows fallback after image error', () => {
    render(
      <Avatar.Root>
        <Avatar.Image src="/missing.jpg" alt="Yoann Mauline" />
        <Avatar.Fallback>YM</Avatar.Fallback>
      </Avatar.Root>,
    )
    fireEvent.error(screen.getByAltText('Yoann Mauline'))
    expect(screen.queryByAltText('Yoann Mauline')).not.toBeInTheDocument()
    expect(screen.getByText('YM')).toBeInTheDocument()
  })
  it('respects fallback delay', () => {
    vi.useFakeTimers()
    render(
      <Avatar.Root>
        <Avatar.Image src="/slow.jpg" alt="Yoann" />
        <Avatar.Fallback delayMs={600}>YM</Avatar.Fallback>
      </Avatar.Root>,
    )
    expect(screen.queryByText('YM')).not.toBeInTheDocument()
    act(() => vi.advanceTimersByTime(600))
    expect(screen.getByText('YM')).toBeInTheDocument()
  })
  it('shows fallback without src', () => {
    render(
      <Avatar.Root>
        <Avatar.Image alt="" />
        <Avatar.Fallback>YM</Avatar.Fallback>
      </Avatar.Root>,
    )
    expect(screen.getByText('YM')).toBeInTheDocument()
  })
})
