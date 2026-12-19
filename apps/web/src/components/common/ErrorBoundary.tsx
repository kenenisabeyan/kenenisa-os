import { Component, type ErrorInfo, type ReactNode } from 'react';
import { ErrorStateCard } from '../ui/StateCard.js';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Unhandled React Error Boundary caught:', error, errorInfo);
  }

  private handleReset = (): void => {
    const msg = this.state.error?.message || '';
    const isStaleChunk =
      msg.includes('Failed to fetch dynamically imported module') ||
      msg.includes('Importing a module script failed') ||
      msg.includes('ChunkLoadError');

    if (isStaleChunk && typeof window !== 'undefined') {
      window.location.reload();
      return;
    }

    this.setState({ hasError: false, error: undefined });
  };

  public render(): ReactNode {
    if (this.state.hasError) {
      const msg = this.state.error?.message || '';
      const isStaleChunk =
        msg.includes('Failed to fetch dynamically imported module') ||
        msg.includes('Importing a module script failed') ||
        msg.includes('ChunkLoadError');

      return (
        <div className="p-4 sm:p-8 max-w-2xl mx-auto my-8 sm:my-12">
          <ErrorStateCard
            title={
              isStaleChunk
                ? 'A newer deployment is available'
                : 'An unexpected application error occurred'
            }
            message={
              isStaleChunk
                ? 'The app was updated cleanly in production. Tap retry to load the latest deployed assets.'
                : this.state.error?.message || 'Something went wrong while rendering this section.'
            }
            onRetry={this.handleReset}
          />
        </div>
      );
    }

    return this.props.children;
  }
}
