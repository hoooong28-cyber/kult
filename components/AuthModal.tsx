'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { enableBrowserArchive } from '@/lib/userStore';

export default function AuthModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useId();
  const description = useId();
  const [error, setError] = useState(false);

  useEffect(() => {
    const element = dialog.current;
    if (isOpen) {
      if (element && !element.open) element.showModal();
    } else {
      if (element?.open) element.close();
      setError(false);
    }
  }, [isOpen]);

  function start() {
    try {
      enableBrowserArchive();
    } catch {
      setError(true);
      return;
    }
    onClose();
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby={title}
      aria-describedby={description}
      onCancel={event => { event.preventDefault(); onClose(); }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl border border-[#E6DFD3]/20 bg-[#1C1C1A] p-6 text-[#FCF9F5] shadow-2xl backdrop:bg-black/75 sm:p-8"
    >
      <button type="button" onClick={onClose} aria-label="닫기" className="absolute right-3 top-3 grid size-11 place-items-center rounded-full hover:bg-[#2D2D2A]">
        <X className="size-5" />
      </button>
      <h3 id={title} className="pr-9 font-serif text-2xl font-bold">이 브라우저에 저장</h3>
      <p id={description} className="mt-3 text-sm text-stone-300">
        이메일이나 비밀번호 없이 사용할 수 있어요. 저장한 장소는 이 브라우저에만 남고 다른 기기와 동기화되지 않아요.
      </p>
      {error && <p role="alert" className="mt-3 text-sm text-amber-200">브라우저에 저장할 수 없어요. 사이트 저장을 허용한 뒤 다시 시도해 주세요.</p>}
      <button type="button" onClick={start} className="mt-6 min-h-11 w-full rounded-xl bg-[#BF703A] px-4 py-3 text-sm font-semibold text-white hover:bg-[#D98952]">
        이 브라우저에서 시작
      </button>
    </dialog>
  );
}
