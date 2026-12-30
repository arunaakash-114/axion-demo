import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import { Component, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App.jsx'

class AppBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return <main className="wrap py-5" role="alert">
      <h1>STM MEXA couldn’t display this page</h1>
      <p>Reload the page to try again.</p>
      <button className="primary" onClick={() => window.location.reload()}>Reload page</button>
    </main>
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppBoundary><App /></AppBoundary>
  </StrictMode>,
)
