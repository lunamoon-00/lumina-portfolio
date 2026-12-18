'use client';
import { useState } from 'react';

/** メールアドレスをコピーするボタン（メールアプリがない人向け） */
export function CopyMail({ email }: { email: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setDone(true);
          setTimeout(() => setDone(false), 2000);
        } catch {
          window.prompt('このアドレスをコピーしてください', email);
        }
      }}
    >
      {done ? 'コピーしました' : 'アドレスをコピー'}
    </button>
  );
}
