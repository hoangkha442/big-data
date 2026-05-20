// Redux
import { configureStore } from '@reduxjs/toolkit';
import tableReducer from './tablesModel';
import ipReducer from './ipModel';
import languageReducer from './langueModel';
import loadingReducer from './loadingModel';
import serviceReducer from './serviceModel';
import typeReducer from './typeModel';
import linkServiceReducer from './serviceLinkModel'
import spanReducer from './spanModel'
import hostnameReducer from './hostnameModel'
import pageReducer from './pageModel'
import searchClickReducer from './searchClickModel';
import timeReducer from './timeModel'
// Slice
import themeReducer from './themeSlice'
import refreshReducer from './refreshModel';

const store = configureStore({
    reducer: {
        tables: tableReducer,
        ip: ipReducer,
        language: languageReducer,
        loading: loadingReducer,
        theme: themeReducer,
        service: serviceReducer,
        type: typeReducer,
        serviceLink: linkServiceReducer,
        span: spanReducer,
        hostname: hostnameReducer,
        page: pageReducer,
        searchClick: searchClickReducer,
        time: timeReducer,
        refresh: refreshReducer
    },
    preloadedState: {}
})

export default store;
export type rootState = ReturnType<typeof store.getState>;
export type AppStore = typeof store;
export type AppDispatch = typeof store.dispatch