import React, { PropsWithChildren } from 'react'
import { render } from '@testing-library/react'
import type { RenderOptions } from '@testing-library/react'
import { configureStore } from '@reduxjs/toolkit'
import { Provider } from 'react-redux'

import type { AppStore, rootState } from '@pigdata/store/store'
// As a basic setup, import your same slice reducers
import tableReducer from '@pigdata/store/tablesModel';
import ipReducer from '@pigdata/store/ipModel';
import languageReducer from '@pigdata/store/langueModel';
import loadingReducer from '@pigdata/store/loadingModel';
import serviceReducer from '@pigdata/store/serviceModel';
import typeReducer from '@pigdata/store/typeModel';
import linkServiceReducer from '@pigdata/store/serviceLinkModel'
import spanReducer from '@pigdata/store/spanModel'
import hostnameReducer from '@pigdata/store/hostnameModel'
import pageReducer from '@pigdata/store/pageModel'
import searchClickReducer from '@pigdata/store/searchClickModel';
import themeSlice from '@pigdata/store/themeSlice'
// This type interface extends the default options for render from RTL, as well
// as allows the user to specify other things such as initialState, store.
interface ExtendedRenderOptions extends Omit<RenderOptions, 'queries'> {
    preloadedState?: Partial<rootState>
    store?: AppStore
}



export function renderWithProviders(
    ui: React.ReactElement,
    {
        preloadedState = {},
        // Automatically create a store instance if no store was passed in
        store = configureStore({
            reducer: {
                tables: tableReducer,
                ip: ipReducer,
                language: languageReducer,
                loading: loadingReducer,
                theme: themeSlice,
                service: serviceReducer,
                type: typeReducer,
                serviceLink: linkServiceReducer,
                span: spanReducer,
                hostname: hostnameReducer,
                page: pageReducer,
                searchClick: searchClickReducer
            }, preloadedState: {}
        }),
        ...renderOptions
    }: ExtendedRenderOptions = {}
) {
    function Wrapper({ children }: PropsWithChildren<{}>): JSX.Element {
        return <Provider store={store}>{children}</Provider>
    }

    // Return an object with the store and all of RTL's query functions
    return { store, ...render(ui, { wrapper: Wrapper, ...renderOptions }) }
}