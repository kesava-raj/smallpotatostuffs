import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class CanvasErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'WebGL rendering failed.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('3D Canvas Error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="flex h-full w-full flex-col items-center justify-center gap-3 bg-neutral-950 p-6 text-center"
        >
          <h1 className="text-xl font-semibold text-neutral-100">
            Unable to initialize 3D view
          </h1>
          <p className="max-w-md text-sm text-neutral-400">
            {this.state.errorMessage}
          </p>
          <p className="text-xs text-neutral-500">
            Make sure hardware acceleration and WebGL are enabled in your browser.
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}
