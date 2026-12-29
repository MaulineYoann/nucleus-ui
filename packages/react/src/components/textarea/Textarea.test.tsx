import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it } from 'vitest'
import { Textarea } from './Textarea'

describe('Textarea', () => {
  it('is labelled and accepts uncontrolled typing', async () => {
    render(
      <>
        <label htmlFor="message">Message</label>
        <Textarea id="message" name="message" rows={5} />
      </>,
    )
    const field = screen.getByLabelText('Message')
    await userEvent.type(field, 'Hello')
    expect(field).toHaveValue('Hello')
  })
  it('supports controlled value and invalid state', async () => {
    function Example() {
      const [value, setValue] = useState('')
      return (
        <>
          <label htmlFor="bio">Bio</label>
          <Textarea id="bio" invalid value={value} onChange={(e) => setValue(e.target.value)} />
        </>
      )
    }
    render(<Example />)
    const field = screen.getByLabelText('Bio')
    await userEvent.type(field, 'React')
    expect(field).toHaveValue('React')
    expect(field).toHaveAttribute('aria-invalid', 'true')
  })
  it('disabled and readOnly states are exposed', () => {
    render(
      <>
        <label htmlFor="a">A</label>
        <Textarea id="a" disabled />
        <label htmlFor="b">B</label>
        <Textarea id="b" readOnly required />
      </>,
    )
    expect(screen.getByLabelText('A')).toBeDisabled()
    expect(screen.getByLabelText('B')).toHaveAttribute('readonly')
    expect(screen.getByLabelText('B')).toBeRequired()
  })
})
