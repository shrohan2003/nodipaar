import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from '../App'
import { bag, wishlist } from '../lib/bag'

const open = (path: string) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)

beforeEach(() => {
  bag.set([])
  wishlist.set([])
})

describe('store', () => {
  it('asks for a size, then adds the item to the bag', async () => {
    const user = userEvent.setup()
    open('/products/deck-stripe-tee')
    await user.click(screen.getByRole('button', { name: 'Add to bag' }))
    expect(screen.getByText('Choose a size first.')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'M' }))
    await user.click(screen.getByRole('button', { name: 'Add to bag' }))
    expect(bag.get()).toEqual([{ slug: 'deck-stripe-tee', colour: 'stripe', size: 'M', qty: 1 }])
    expect(screen.getByRole('link', { name: 'Bag, 1 item' })).toBeInTheDocument()
  })

  it('narrows the list as filters are chosen', async () => {
    const user = userEvent.setup()
    open('/shop')
    const filters = within(screen.getByRole('form', { name: 'Filters' }))
    await user.click(filters.getByRole('button', { name: 'Yellow' }))
    expect(screen.getByText('3 pieces')).toBeInTheDocument()
    await user.type(filters.getByRole('searchbox'), 'cap')
    expect(screen.getByRole('link', { name: 'Pathshala cap' })).toBeInTheDocument()
    expect(screen.getByText('1 piece')).toBeInTheDocument()
  })

  it('keeps the focus on a filter after arriving through the menu', async () => {
    const user = userEvent.setup()
    open('/about')
    await user.click(screen.getAllByRole('link', { name: 'Women' })[0]!)
    const box = screen.getByRole('checkbox', { name: 'Hide sold-out pieces' })
    await user.click(box)
    expect(box).toHaveFocus()
  })

  it('shows the template message instead of placing an order', async () => {
    const user = userEvent.setup()
    const request = vi.spyOn(globalThis, 'fetch')
    bag.set([{ slug: 'pathshala-cap', colour: 'mustard', size: 'One size', qty: 1 }])
    open('/checkout')

    await user.click(screen.getByRole('button', { name: 'Confirm order' }))
    expect(screen.getByText('Enter an 11-digit mobile number that starts with 01.')).toBeInTheDocument()
    expect(screen.queryByText(/This is just a template/)).not.toBeInTheDocument()

    await user.type(screen.getByLabelText('Full name'), 'Test Person')
    await user.type(screen.getByLabelText('Mobile number'), '01712 345678')
    await user.type(screen.getByLabelText('Address'), 'House 1, Road 2')
    await user.type(screen.getByLabelText('City or district'), 'Dhaka')
    await user.click(screen.getByRole('button', { name: 'Confirm order' }))

    expect(screen.getByRole('heading', { name: 'This is just a template. You can have one made for your company.' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ask for a store like this' })).toHaveAttribute('href', 'https://shanjidul-rohan.netlify.app/#contact')
    expect(request).not.toHaveBeenCalled()
    expect(JSON.stringify(localStorage)).not.toContain('Test Person')
    expect(bag.get()).toHaveLength(1)
  })

  it('starts at night and remembers day mode', async () => {
    const user = userEvent.setup()
    open('/')
    await user.click(screen.getByRole('button', { name: 'Switch to day mode' }))
    expect(document.documentElement.dataset.mode).toBe('day')
    expect(localStorage.getItem('nodipaar-mode')).toBe('day')
    await user.click(screen.getByRole('button', { name: 'Switch to night mode' }))
    expect(document.documentElement.dataset.mode).toBe('night')
  })
})
