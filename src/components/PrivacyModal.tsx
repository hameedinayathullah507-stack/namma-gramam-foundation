import { useEffect, useRef } from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-labelledby="privacy-modal-title"
      className="m-auto w-[min(92vw,34rem)] rounded-lg border border-[#DDD7CB] bg-[#FAF8F3] p-0 text-[#243A35] shadow-2xl backdrop:bg-[#1B2D29]/65 backdrop:backdrop-blur-[2px]"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#586BB0]">
            <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.footer.privacyModal.badge}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.footer.privacyModal.close}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#465853] hover:text-[#243A35] hover:bg-[#E6E9E1] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <h2 id="privacy-modal-title" className="mt-3 text-xl sm:text-2xl font-bold text-[#243A35]">
          {t.footer.privacyModal.title}
        </h2>

        <div className="mt-4 space-y-3 text-sm sm:text-[15px] text-[#465853] leading-relaxed">
          {t.footer.privacyModal.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-[#DDD7CB] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-4 py-2 rounded-md bg-[#243A35] text-[#F4F1E9] text-sm font-semibold hover:bg-[#1B2D29] transition-colors cursor-pointer"
          >
            {t.footer.privacyModal.close}
          </button>
        </div>
      </div>
    </dialog>
  );
}
