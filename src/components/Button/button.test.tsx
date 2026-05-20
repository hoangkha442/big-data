import { Button } from "."
import { render } from "@testing-library/react"

describe('Button', () => {
    test('rendered successfully', () => {
        const { container } = render(<Button />)
        // expect(container.firstChild as  HTMLElement).tohave
    })
})  