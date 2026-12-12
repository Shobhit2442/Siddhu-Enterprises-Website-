import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'An unexpected application error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      let friendlyText = this.state.message;
      try {
        const parsed = JSON.parse(this.state.message);
        if (parsed?.error && parsed?.operationType) {
          friendlyText = `Database ${parsed.operationType} error on "${parsed.path || 'collection'}": ${parsed.error}`;
        }
      } catch {
        // Non-JSON error message
      }

      return (
        <div className="min-h-screen bg-[#F3F5F8] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#DCE3EC] p-8">
            <p className="text-xs font-mono text-[#8E6A1E] mb-2">Application Recovery</p>
            <h1 className="text-2xl font-semibold text-[#14284A] mb-3">
              Something went wrong
            </h1>
            <p className="text-sm text-[#4E5E73] leading-relaxed mb-6 break-words">
              {friendlyText}
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, message: '' })}
              className="px-5 py-2.5 text-sm font-medium bg-[#14284A] text-white hover:bg-[#1F3A5F] transition-colors whitespace-nowrap"
            >
              Return to Website
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
