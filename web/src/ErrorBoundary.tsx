import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

/**
 * 页面与关键视图兜底组件：捕获渲染异常，防止整页白屏。
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || '视图渲染发生未知错误',
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="flex-1 h-full min-h-[240px] flex flex-col items-center justify-center p-6 text-center bg-theme-page text-theme-text-primary">
          <div className="max-w-sm w-full p-6 rounded-sheet apple-squircle bg-theme-card border border-theme-border-subtle shadow-apple-card flex flex-col items-center">
            <div className="w-11 h-11 rounded-full bg-theme-subtle border border-theme-border-subtle flex items-center justify-center mb-3.5 text-theme-error">
              <AlertTriangle className="w-4 h-4 stroke-[2]" />
            </div>
            <h3 className="text-[15px] font-semibold mb-1.5 tracking-tight">
              {this.props.fallbackTitle || '页面渲染出现异常'}
            </h3>
            <p
              className="text-xs text-theme-text-secondary max-w-xs mb-5 break-words leading-relaxed line-clamp-3"
              title={this.state.errorMessage}
            >
              {this.state.errorMessage}
            </p>
            <div className="flex items-center space-x-2.5">
              <button
                onClick={this.handleReset}
                className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full bg-theme-subtle hover:bg-theme-subtle-hover border border-theme-border-subtle text-xs font-semibold apple-press"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>重试渲染</span>
              </button>
              <button
                onClick={() => window.location.reload()}
                className="px-4 py-2 rounded-full bg-theme-accent text-theme-accent-contrast text-xs font-semibold hover:bg-theme-accent-hover shadow-low apple-press"
              >
                刷新页面
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
