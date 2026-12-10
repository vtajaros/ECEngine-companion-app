import React from 'react'
import { AlertTriangle, RotateCcw } from 'lucide-react'

interface ErrorBoundaryState {
  hasError: boolean
  errorMessage: string
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false, errorMessage: '' }
  }

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error instanceof Error ? error.message : String(error),
    }
  }

  componentDidCatch(error: unknown, info: React.ErrorInfo): void {
    console.error('[ErrorBoundary] Uncaught render error:', error, info.componentStack)
  }

  handleReload = (): void => {
    this.setState({ hasError: false, errorMessage: '' })
    window.location.reload()
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full bg-[#0a0a0a] text-neutral-100 flex items-center justify-center p-6">
          <div className="w-full max-w-sm rounded-2xl border border-red-500/30 bg-neutral-950 p-6 text-center shadow-2xl space-y-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10 border border-red-500/30 text-red-400">
              <AlertTriangle size={24} />
            </div>
            <div className="space-y-1">
              <h1 className="text-base font-bold uppercase tracking-wider text-neutral-100">
                Something Went Wrong
              </h1>
              <p className="text-xs text-neutral-400 font-mono break-words">
                {this.state.errorMessage || 'An unexpected rendering error occurred.'}
              </p>
            </div>
            <button
              type="button"
              onClick={this.handleReload}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#00ff41] text-black py-2.5 px-4 text-xs font-bold uppercase tracking-wider active:scale-95 transition-all"
            >
              <RotateCcw size={14} />
              Reload App
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
