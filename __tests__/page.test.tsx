import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import Home from '../src/app/page'

describe('Home Page', () => {
    it('renders the main heading', () => {
        render(<Home />)

        // Check for "Empowering the Future" text
        const heading = screen.getByRole('heading', {
            name: /Empowering the Future/i,
            level: 1
        })

        expect(heading).toBeInTheDocument()
    })

    it('renders the "Donate Now" button', () => {
        render(<Home />)

        const donateButtons = screen.getAllByRole('button', {
            name: /Donate Now/i
        })

        expect(donateButtons.length).toBeGreaterThan(0)
    })
})
