import { Component } from 'react'
import './ErrorBoundary.css'

// Prevents a blank white screen if something crashes.
export default class ErrorBoundary extends Component {
  state = { hasError: false }
  static getDerivedStateFromError() { return { hasError: true } }
  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div className="error-screen">
        <h1>Something went wrong</h1>
        <p>Please refresh the page or go back to the homepage.</p>
        <a href="/">Back to home</a>
      </div>
    )
  }
}
