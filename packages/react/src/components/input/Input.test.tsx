import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it } from 'vitest'
import { Input } from './Input'

describe('Input', () => {
  it('is labelled and accepts uncontrolled typing', async () => {
    render(
      <>
        <label htmlFor="email">Email</label>
        <Input id="email" name="email" type="email" />
      </>,
    )
    const input = screen.getByLabelText('Email')
    await userEvent.type(input, 'yoann@example.com')
    expect(input).toHaveValue('yoann@example.com')
  })
  it('supports controlled value', async () => {
    function Example() {
      const [value, setValue] = useState('a')
      return (
        <>
          <label htmlFor="name">Name</label>
          <Input id="name" value={value} onChange={(e) => setValue(e.target.value)} />
        </>
      )
    }
    render(<Example />)
    await userEvent.type(screen.getByLabelText('Name'), 'b')
    expect(screen.getByLabelText('Name')).toHaveValue('ab')
  })
  it('exposes invalid, required, readOnly and describedby', () => {
    render(
      <>
        <label htmlFor="email">Email</label>
        <Input id="email" invalid required readOnly aria-describedby="email-error" />
        <p id="email-error">Invalid email</p>
      </>,
    )
    const input = screen.getByLabelText('Email')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAttribute('aria-describedby', 'email-error')
    expect(input).toBeRequired()
    expect(input).toHaveAttribute('readonly')
    expect(input).toHaveAttribute('data-invalid', 'true')
  })
  it('disabled input cannot be edited', async () => {
    render(
      <>
        <label htmlFor="x">X</label>
        <Input id="x" disabled />
      </>,
    )
    const input = screen.getByLabelText('X')
    expect(input).toBeDisabled()
    await userEvent.type(input, 'a')
    expect(input).toHaveValue('')
  })
})
