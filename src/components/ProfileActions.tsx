import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Share2 } from 'lucide-react';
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
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function ProfileActions() {
  const [copiedState, setCopiedState] = useState<'idle' | 'copied' | 'shared'>('idle');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const scheduleReset = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopiedState('idle');
    }, 2200);
  };

  const handleCopyLink = async () => {
    const url = window.location.href;
    const ok = await copyTextToClipboard(url);
    if (ok) {
      setCopiedState('copied');
      scheduleReset();
    }
  };

  const handleShareProfile = async () => {
    const url = window.location.href;
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `${PROFILE_DATA.name} (${PROFILE_DATA.username})`,
          text: PROFILE_DATA.introduction,
          url,
        });
        setCopiedState('shared');
        scheduleReset();
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
        // Fall through to clipboard fallback if Web Share fails
      }
    }

    const ok = await copyTextToClipboard(url);
    if (ok) {
      setCopiedState('copied');
      scheduleReset();
    }
  };

  const isCopied = copiedState === 'copied';
  const isShared = copiedState === 'shared';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
      style={{ transform: 'translateZ(16px)' }}
      className="grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 sm:gap-3"
    >
      <motion.button
        type="button"
        onClick={handleCopyLink}
        whileHover={{ y: -2 }}
        whileTap={{ y: 2, scale: 0.98 }}
        className={`luxury-3d-slab flex min-h-[46px] w-full min-w-0 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium whitespace-nowrap transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] sm:text-[13px] ${
          isCopied
            ? 'border-[#d4af37]/65 text-[#f6e29c]'
            : 'border-white/[0.11] text-zinc-200 hover:border-[#d4af37]/45 hover:text-white'
        }`}
      >
        {isCopied ? (
          <>
            <Check className="h-3.5 w-3.5 shrink-0 text-[#f3dc99]" aria-hidden="true" />
            <span className="truncate">Link Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5 shrink-0 text-[#d4af37]" aria-hidden="true" />
            <span className="truncate">Copy Profile Link</span>
          </>
        )}
      </motion.button>

      <motion.button
        type="button"
        onClick={handleShareProfile}
        whileHover={{ y: -2 }}
        whileTap={{ y: 2, scale: 0.98 }}
        className={`flex min-h-[46px] w-full min-w-0 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium whitespace-nowrap transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] sm:text-[13px] ${
          isShared
            ? 'border-[#d4af37]/70 bg-gradient-to-b from-[#d4af37]/25 to-[#d4af37]/10 text-[#f6e29c]'
            : 'border-[#d4af37]/38 bg-gradient-to-b from-[#d4af37]/20 to-[#9c7a1b]/10 text-[#f6e29c] shadow-[0_5px_0_rgba(5,5,7,0.92),0_12px_24px_-10px_rgba(212,175,55,0.28),inset_0_1px_0_rgba(246,226,156,0.35)] hover:border-[#d4af37]/65 hover:from-[#d4af37]/28 hover:to-[#9c7a1b]/16'
        }`}
      >
        {isShared ? (
          <>
            <Check className="h-3.5 w-3.5 shrink-0 text-[#f3dc99]" aria-hidden="true" />
            <span className="truncate">Shared</span>
          </>
        ) : (
          <>
            <Share2 className="h-3.5 w-3.5 shrink-0 text-[#f3dc99]" aria-hidden="true" />
            <span className="truncate">Share Profile</span>
          </>
        )}
      </motion.button>
    </motion.div>
  );
}
