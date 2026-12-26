import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nProvider';

interface SectionErrorBoundaryProps {
  children: ReactNode;
  resetKey?: string;
}

interface SectionErrorBoundaryState {
  hasError: boolean;
  isChunkError: boolean;
}

function SectionErrorFallback({
  isOffline,
  onRetry,
  onReset,
}: {
  isOffline: boolean;
  onRetry: () => void;
  onReset: () => void;
}) {
  const { t } = useI18n();

  const title = isOffline
    ? t('offline.uncachedTitle', 'هذه الصفحة غير محفوظة للاستخدام دون إنترنت')
    : t('error.sectionTitle', 'تعذّر تحميل هذا القسم');
  const body = isOffline
    ? t(
        'offline.uncachedBody',
        'لا يوجد اتصال بالإنترنت حالياً، وهذه الصفحة غير متوفرة في الذاكرة المؤقتة بعد. اتصل بالإنترنت وأعد المحاولة لتحميلها.',
      )
    : t(
        'error.sectionBody',
        'حدث خطأ أثناء تحميل المحتوى. يرجى المحاولة مرة أخرى أو العودة إلى الصفحة الرئيسية.',
      );

  return (
    <div
      className="max-w-[720px] mx-auto px-4 py-16 text-center space-y-4"
      role="alert"
    >
      <h1 className="text-2xl font-bold text-text m-0">{title}</h1>
      <p className="text-text-muted m-0">{body}</p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
        <button
          type="button"
          onClick={onRetry}
          className="px-5 py-2.5 rounded-xl bg-primary text-primary-ink font-bold text-sm"
        >
          {t('error.retry', 'إعادة المحاولة')}
        </button>
        <Link
          to="/"
          onClick={onReset}
          className="px-5 py-2.5 rounded-xl border border-border bg-surface text-text font-bold text-sm hover:border-primary transition"
        >
          {t('error.backHome', 'العودة للرئيسية')}
        </Link>
      </div>
    </div>
  );
}

/**
 * Catches lazy route chunk failures and unexpected render errors so a failed
 * section shows a clear translated fallback instead of a blank screen.
 */
export class SectionErrorBoundary extends Component<
  SectionErrorBoundaryProps,
  SectionErrorBoundaryState
> {
  state: SectionErrorBoundaryState = { hasError: false, isChunkError: false };

  static getDerivedStateFromError(error: Error): SectionErrorBoundaryState {
    const isChunkError =
      error.name === 'ChunkLoadError' ||
      /loading chunk|dynamically imported module/i.test(error.message);
    return { hasError: true, isChunkError };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // No client telemetry is collected; the UI renders a translated fallback.
  }

  componentDidUpdate(prevProps: SectionErrorBoundaryProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, isChunkError: false });
    }
  }

  handleReset = () => {
    this.setState({ hasError: false, isChunkError: false });
  };

  handleRetry = () => {
    if (this.state.isChunkError) {
      window.location.reload();
      return;
    }
    this.handleReset();
  };

  render() {
    if (this.state.hasError) {
      const isOffline =
        typeof navigator !== 'undefined' && navigator.onLine === false;
      return (
        <SectionErrorFallback
          isOffline={isOffline}
          onRetry={this.handleRetry}
          onReset={this.handleReset}
        />
      );
    }
    return this.props.children;
  }
}
