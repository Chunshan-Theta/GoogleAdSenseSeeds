import React, { useEffect, useRef, useState } from 'react';
import { X, LogIn, ShieldCheck } from 'lucide-react';
import { useApp } from './AppContext';

declare global {
  interface Window {
    google?: {
      accounts?: {
        id?: {
          initialize: (cfg: {
            client_id: string;
            callback: (resp: { credential?: string }) => void;
          }) => void;
          renderButton: (el: HTMLElement, opts: Record<string, unknown>) => void;
        };
      };
    };
  }
}

export function AuthModal() {
  const { authModalOpen, closeAuthModal, setUser, showToast } = useApp();
  const googleBtnRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [demoName, setDemoName] = useState('實習工程師');
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  useEffect(() => {
    if (!authModalOpen || !clientId) return;

    const initGsi = () => {
      if (!window.google?.accounts?.id || !googleBtnRef.current) return;
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: async (response) => {
          if (!response.credential) return;
          setLoading(true);
          setError(null);
          try {
            const res = await fetch('/api/auth/google', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ credential: response.credential }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || '登入失敗');
            setUser(data.user);
            closeAuthModal();
            showToast(`歡迎回來，${data.user.name}`);
          } catch (err) {
            setError(err instanceof Error ? err.message : '登入失敗');
          } finally {
            setLoading(false);
          }
        },
      });
      googleBtnRef.current.innerHTML = '';
      window.google.accounts.id.renderButton(googleBtnRef.current, {
        theme: 'outline',
        size: 'large',
        text: 'signin_with',
        locale: 'zh-TW',
        width: 320,
      });
    };

    if (window.google?.accounts?.id) {
      initGsi();
    } else {
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      script.onload = initGsi;
      document.head.appendChild(script);
    }
  }, [authModalOpen, clientId, setUser, closeAuthModal, showToast]);

  if (!authModalOpen) return null;

  const handleDemoLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          demo: true,
          name: demoName.trim() || '實習工程師',
          email: 'demo-player@jobcraft.local',
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || '登入失敗');
      setUser(data.user);
      closeAuthModal();
      showToast(`已登入體驗帳號：${data.user.name}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : '登入失敗');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={closeAuthModal} role="dialog" aria-modal="true">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={closeAuthModal} aria-label="關閉">
          <X size={16} />
        </button>

        <h2 style={{ margin: '0 0 6px', fontSize: '1.3rem', fontWeight: 900 }}>登入帳號</h2>
        <p style={{ margin: '0 0 18px', fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
          使用 Google 帳號登入後，即可同步最高分與職業成就、提交 Code Review 排行榜紀錄，並上架你自己的原創遊戲。
        </p>

        {clientId ? (
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
            <div ref={googleBtnRef} />
          </div>
        ) : (
          <div
            style={{
              padding: '10px 12px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-subtle)',
              border: '1px solid var(--line)',
              fontSize: '0.8rem',
              color: 'var(--ink-secondary)',
              marginBottom: 14,
              display: 'flex',
              alignItems: 'flex-start',
              gap: 8,
            }}
          >
            <ShieldCheck size={16} style={{ flexShrink: 0, marginTop: 2, color: 'var(--jade)' }} />
            <span>
              尚未設定 <code>NEXT_PUBLIC_GOOGLE_CLIENT_ID</code>，目前可使用下方「一鍵體驗 Google 登入」完整測試登入後功能。設定環境變數後即會自動啟用官方 Google 登入按鈕。
            </span>
          </div>
        )}

        <form onSubmit={handleDemoLogin} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="form-field">
            <label className="form-label" htmlFor="demo-player-name">
              體驗顯示名稱
            </label>
            <input
              id="demo-player-name"
              className="form-input"
              value={demoName}
              onChange={(e) => setDemoName(e.target.value)}
              maxLength={24}
              placeholder="輸入你想顯示在排行榜的名稱"
            />
          </div>
          {error && (
            <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--danger)', fontWeight: 700 }}>
              {error}
            </p>
          )}
          <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
            <LogIn size={16} />
            {loading ? '登入中...' : '使用 Google 帳號登入（體驗模式）'}
          </button>
        </form>
      </div>
    </div>
  );
}
