import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Shop remote failed to load.', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="remote-error" role="alert">
          <strong>Shop is currently unavailable.</strong>
          <span>Please start the Shop remote and refresh the page.</span>
        </div>
      );
    }

    return this.props.children;
  }
}
