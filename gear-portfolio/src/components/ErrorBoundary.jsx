import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Uncaught error:", error, errorInfo);
        this.setState({ error, errorInfo });
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="p-8 bg-red-50 text-red-900 border border-red-200 rounded m-4">
                    <h1 className="text-2xl font-bold mb-4">Bir şeyler ters gitti.</h1>
                    <p className="font-mono text-sm bg-white p-4 border border-red-100 rounded overflow-auto">
                        {this.state.error && this.state.error.toString()}
                    </p>
                    <details className="mt-4">
                        <summary className="cursor-pointer font-bold">Detaylar</summary>
                        <pre className="mt-2 text-xs overflow-auto">
                            {this.state.errorInfo && this.state.errorInfo.componentStack}
                        </pre>
                    </details>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
