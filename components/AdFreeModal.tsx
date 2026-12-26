import React from 'react';
import { Crown, Check, X } from 'lucide-react';
import { useApp } from './AppContext';

export function AdFreeModal() {
  const { adFreeModalOpen, closeAdFreeModal, user, toggleAdFreeDemo } = useApp();

  if (!adFreeModalOpen) return null;

  return (
    <div className="modal-backdrop" onClick={closeAdFreeModal} role="dialog" aria-modal="true">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={closeAdFreeModal} aria-label="關閉">
          <X size={16} />
        </button>

        <div
          style={{
            width: 50,
            height: 50,
            borderRadius: 15,
            background: 'var(--gold-soft)',
            color: '#9c6a0d',
            display: 'grid',
            placeItems: 'center',
            marginBottom: 12,
          }}
        >
          <Crown size={26} />
        </div>
        <h2 style={{ margin: '0 0 6px', fontSize: '1.35rem', fontWeight: 900 }}>
          免廣告方案 — 1,480 日圓
        </h2>
        <p style={{ margin: '0 0 16px', fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
          一次解鎖全站遊戲免廣告暢玩，包含「顯示凸起」等獎勵功能皆可一鍵直接啟用。
        </p>

        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px', display: 'grid', gap: 10 }}>
          {[
            '移除全站展示型橫幅與插頁廣告',
            '「顯示凸起」引導功能無需觀看廣告直接啟用',
            '支援 Google 帳號跨裝置同步會員狀態',
          ].map((item) => (
            <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.9rem' }}>
              <Check size={16} style={{ color: 'var(--jade)', flexShrink: 0 }} />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <button className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={toggleAdFreeDemo}>
          {user?.adFree ? '取消免廣告體驗模式' : '啟用免廣告體驗（示範切換）'}
        </button>
        <p style={{ margin: '10px 0 0', fontSize: '0.75rem', color: 'var(--ink-muted)', textAlign: 'center' }}>
          此為復刻示範環境，不會進行真實扣款。
        </p>
      </div>
    </div>
  );
}
