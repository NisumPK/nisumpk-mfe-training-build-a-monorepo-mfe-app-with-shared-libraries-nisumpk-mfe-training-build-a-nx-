import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props { children: ReactNode; fallback: ReactNode; }
interface State { hasError: boolean; }

export class ErrorBoundary extends Component<Props, State> {
  override state: State = { hasError: false };

  static getDerivedStateFromError(): State { return { hasError: true }; }

  override componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Shop remote failed to load', error, info);
  }

  override render() { return this.state.hasError ? this.props.fallback : this.props.children; }
}
