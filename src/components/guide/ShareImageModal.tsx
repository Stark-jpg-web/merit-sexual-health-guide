import { useRef } from 'react';
import { Download, Share2, X } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';

interface ShareImageModalProps {
  imageUrl: string | null;
  blob: Blob | null;
  filename: string;
  title: string;
  onClose: () => void;
}

export function ShareImageModal({
  imageUrl,
  blob,
  filename,
  title,
  onClose,
}: ShareImageModalProps) {
  const { t } = useI18n();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const active = Boolean(imageUrl);

  useBodyScrollLock(active);
  useFocusTrap({
    active,
    containerRef: dialogRef,
    onEscape: onClose,
    initialFocusRef: closeBtnRef,
  });

  if (!imageUrl) return null;

  const file =
    blob && typeof File === 'function'
      ? new File([blob], filename, { type: 'image/png' })
      : null;
  const canShareFile = Boolean(file && navigator.canShare?.({ files: [file] }));

  return (
    <div
      className="fixed inset-0 z-[80] bg-black/60 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="share-image-modal-title"
        tabIndex={-1}
        className="w-full max-w-md rounded-2xl bg-surface border border-border shadow-modal p-4 sm:p-5 space-y-3 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between gap-2">
          <h2
            id="share-image-modal-title"
            className="text-base font-bold text-text m-0"
          >
            {t('shareImage.modalTitle', 'احفظ الصورة للمشاركة')}
          </h2>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t('shareImage.close', 'إغلاق')}
            className="p-1.5 rounded-lg text-text-muted hover:text-text hover:bg-surface-muted transition"
          >
            <X className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <p className="m-0 text-xs sm:text-sm text-text-muted">
          {t(
            'shareImage.longPressHint',
            'اضغط مطولاً على الصورة لحفظها، ثم شاركها عبر واتساب.',
          )}
        </p>

        <div className="rounded-xl overflow-hidden border border-border bg-bg">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-auto block select-all"
          />
        </div>

        <div className="flex items-center justify-end gap-2 pt-1">
          {canShareFile && file && (
            <button
              type="button"
              // A fresh tap: browsers refuse sharing once the first tap expires.
              onClick={() => void navigator.share({ files: [file] }).catch(() => {})}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-ink text-xs sm:text-sm font-bold"
            >
              <Share2 className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              <span>{t('shareImage.shareBtn', 'شارك على واتساب')}</span>
            </button>
          )}
          <a
            href={imageUrl}
            download={filename}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-ink text-xs sm:text-sm font-bold hover:bg-primary-hover transition"
          >
            <Download className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            <span>{t('shareImage.downloadBtn', 'تنزيل الصورة')}</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-border bg-surface-muted text-text text-xs sm:text-sm font-bold hover:border-border-strong transition"
          >
            {t('shareImage.close', 'إغلاق')}
          </button>
        </div>
      </div>
    </div>
  );
}
