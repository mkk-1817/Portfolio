import { BrowserRouter as Router } from 'react-router-dom'
import { Footer } from './components/Footer/Footer'
import { Header } from './components/Header/Header'
import { Main } from './components/Main/Main'
import { GlobalStyle } from './styles/global'
import { Analytics } from "@vercel/analytics/react"

import 'react-toastify/dist/ReactToastify.css'

function App() {
  return (
    <Router>
      {/* @ts-ignore */}
      <GlobalStyle />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <Main />
      <Analytics />
      <Footer />
    </Router>
  )
}

export default App
