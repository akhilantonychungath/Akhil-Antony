import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

function parseFriendlyError(error: Error): string {
  try {
    const parsed = JSON.parse(error.message) as {
      error?: string;
      operationType?: string;
    };
    if (parsed && typeof parsed.error === 'string') {
      if (parsed.error.toLowerCase().includes('permission')) {
        return 'Access denied. Only the authorized admin Gmail account can access this data.';
      }
      return parsed.error;
    }
  } catch {
    // Plain error message
  }
  return error.message || 'An unexpected error occurred.';
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: parseFriendlyError(error),
    };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Application ErrorBoundary caught error:', error, info);
  }

  private handleReload = (): void => {
    this.setState({ hasError: false, errorMessage: '' });
    window.location.hash = '#home';
  };

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#ECF0F3] dark:bg-[#08080B] px-5">
          <div className="surface-card rounded-2xl p-8 max-w-md w-full text-center">
            <div className="w-12 h-12 rounded-xl bg-[#FF014F]/10 text-[#FF014F] flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h1 className="mt-4 text-xl font-extrabold text-[#1E2125] dark:text-[#F8FAFC]">
              Something went wrong
            </h1>
            <p className="mt-2 text-[14px] text-[#64707D] dark:text-[#A1A1AA] leading-relaxed">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="mt-6 px-5 py-2.5 rounded-xl bg-[#FF014F] hover:bg-[#D90042] text-white text-[14px] font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Return to Portfolio</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
