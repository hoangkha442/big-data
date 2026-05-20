import { renderWithProviders } from "@pigdata/util/testUtils/testUtilities"
import Frame from "."

describe('Frame', () => {
    const configFrame = {
        key: 'Key 1',
        label: 'Frame 1',
        icon: '',
        style: {},
        to: 'dashboard',
    }
    test('Render', () => {
        renderWithProviders(<Frame config={[configFrame]} />)
    })
})