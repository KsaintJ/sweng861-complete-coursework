import React from 'react';
import { ErrorAlert } from './ErrorAlert';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    // Here you could add error reporting service
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-4">
          <ErrorAlert error={this.state.error} />
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;