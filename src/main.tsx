// Libraries
import React, { Profiler } from 'react'
import ReactDOM from 'react-dom/client'
import "@preact/signals-react/auto"
import App from './App.tsx'
import './App.css'

// Store
import store from './store/store.ts'

// React-redux
import { Provider } from 'react-redux'

// i18n
import './locales/i18n.ts'
import { BrowserRouter } from 'react-router-dom'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Provider store={store}>
      <App />
    </Provider>
  </BrowserRouter>
)