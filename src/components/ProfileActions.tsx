import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AlertCircle, Check, Copy, Share2 } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy execCommand fallback
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '0';
    textarea.style.left = '0';
    textarea.style.width = '2em';
    textarea.style.height = '2em';
    textarea.style.padding = '0';
    textarea.style.border = 'none';
    textarea.style.outline = 'none';
    textarea.style.boxShadow = 'none';
    textarea.style.background = 'transparent';
    textarea.style.fontSize = '16px';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);

    textarea.focus({ preventScroll: true });
    textarea.select();
    textarea.setSelectionRange(0, text.length);

    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

type ToastStatus = 'idle' | 'copied' | 'shared' | 'error';

export function ProfileActions() {
  const [status, setStatus] = useState<ToastStatus>('idle');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const showStatus = (next: ToastStatus) => {
    setStatus(next);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setStatus('idle');
    }, 2800);
  };

  const handleCopyLink = async () => {
    const ok = await copyTextToClipboard(PROFILE_DATA.websiteUrl);
    showStatus(ok ? 'copied' : 'error');
  };

  const handleShareProfile = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: PROFILE_DATA.shareTitle,
          text: PROFILE_DATA.shareText,
          url: PROFILE_DATA.websiteUrl,
        });
        showStatus('shared');
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
        // Web Share failed or blocked in current context; fall back to clipboard
      }
    }

    const ok = await copyTextToClipboard(PROFILE_DATA.websiteUrl);
    showStatus(ok ? 'copied' : 'error');
  };

  const isCopied = status === 'copied';
  const isShared = status === 'shared';
  const isError = status === 'error';

  const notificationNode =
    status !== 'idle' && typeof document !== 'undefined'
      ? createPortal(
          <div
            role="status"
            aria-live="polite"
            className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4 sm:bottom-7"
          >
            <div
              className={`flex max-w-sm items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-medium shadow-[0_18px_45px_-10px_rgba(0,0,0,0.92),0_0_32px_-8px_rgba(212,175,55,0.38)] ${
                isError
                  ? 'border-rose-400/45 bg-[#180c10]/95 text-rose-100'
                  : 'border-[#d4af37]/55 bg-[#111116]/95 text-[#f6e29c]'
              }`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                  isError
                    ? 'border-rose-400/40 bg-rose-500/20 text-rose-300'
                    : 'border-[#d4af37]/45 bg-[#d4af37]/20 text-[#f3dc99]'
                }`}
                aria-hidden="true"
              >
                {isError ? (
                  <AlertCircle className="h-3.5 w-3.5" />
                ) : (
                  <Check className="h-3.5 w-3.5" />
                )}
              </span>
              <span>
                {isError
                  ? 'Could not copy link automatically.'
                  : isShared
                    ? 'Profile Shared Successfully!'
                    : 'Link Copied Successfully!'}
              </span>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <div className="pointer-events-auto grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 sm:gap-3">
        <button
          type="button"
          onClick={handleCopyLink}
          className={`luxury-3d-slab pointer-events-auto flex min-h-[46px] w-full min-w-0 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] sm:text-[13px] ${
            isCopied
              ? 'border-[#d4af37]/65 text-[#f6e29c]'
              : 'border-white/[0.11] text-zinc-200 hover:border-[#d4af37]/45 hover:text-white'
          }`}
        >
          {isCopied ? (
            <>
              <Check className="h-3.5 w-3.5 shrink-0 text-[#f3dc99]" aria-hidden="true" />
              <span className="truncate">Link Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 shrink-0 text-[#d4af37]" aria-hidden="true" />
              <span className="truncate">Copy Profile Link</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleShareProfile}
          className={`pointer-events-auto flex min-h-[46px] w-full min-w-0 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] sm:text-[13px] ${
            isShared
              ? 'border-[#d4af37]/70 bg-gradient-to-b from-[#d4af37]/25 to-[#d4af37]/10 text-[#f6e29c]'
              : 'border-[#d4af37]/38 bg-gradient-to-b from-[#d4af37]/20 to-[#9c7a1b]/10 text-[#f6e29c] shadow-[0_4px_0_rgba(5,5,7,0.92),0_12px_24px_-10px_rgba(212,175,55,0.28),inset_0_1px_0_rgba(246,226,156,0.35)] hover:border-[#d4af37]/65 hover:from-[#d4af37]/28 hover:to-[#9c7a1b]/16'
          }`}
        >
          {isShared ? (
            <>
              <Check className="h-3.5 w-3.5 shrink-0 text-[#f3dc99]" aria-hidden="true" />
              <span className="truncate">Shared!</span>
            </>
          ) : (
            <>
              <Share2 className="h-3.5 w-3.5 shrink-0 text-[#f3dc99]" aria-hidden="true" />
              <span className="truncate">Share Profile</span>
            </>
          )}
        </button>
      </div>

      {notificationNode}
    </>
  );
}
