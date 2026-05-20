import { renderWithProviders } from "@pigdata/util/testUtils/testUtilities";
import ContentHeader from ".";

describe('', () => {
    it('Render Content Header', () => {
        renderWithProviders(<ContentHeader title="APM"  />)
    })
});