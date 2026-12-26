import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  Shuffle,
  Crown,
  LogIn,
  LogOut,
  Menu,
  X,
  UploadCloud,
  Trophy,
  Award,
  Gamepad2,
} from 'lucide-react';
import { useApp } from './AppContext';
import { AuthModal } from './AuthModal';
import { RewardedAdModal } from './RewardedAdModal';
import { AdFreeModal } from './AdFreeModal';
import { SEED_GAMES } from '../lib/constants';

export function Layout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, openAuthModal, logout, openAdFreeModal, toastMessage } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleRandomGame = () => {
    const pick = SEED_GAMES[Math.floor(Math.random() * SEED_GAMES.length)];
    if (pick.slug === 'marumete-korogashite') {
      router.push('/zh-hant/marumete-korogashite');
    } else {
      router.push(`/games/${pick.slug}`);
    }
    setMobileOpen(false);
  };

  const navItems = [
    { href: '/games', label: '遊戲', icon: Gamepad2 },
    { href: '/leaderboard', label: '排行榜', icon: Trophy },
    { href: '/achievements', label: '成就', icon: Award },
    { href: '/publish', label: '遊戲上架', icon: UploadCloud, accent: true },
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="site-header">
        <div className="container header-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <Link href="/" className="brand-link">
              <span className="brand-mark">C</span>
              <span>CAEN Games</span>
            </Link>

            <nav className="nav-links" aria-label="主導覽">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link ${router.pathname.startsWith(item.href) ? 'active' : ''} ${
                    item.accent ? 'nav-link-publish' : ''
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="header-actions">
            <button className="btn btn-ghost hide-tablet" onClick={handleRandomGame} title="隨機遊戲">
              <Shuffle size={15} />
              <span>隨機</span>
            </button>

            <button className="btn btn-gold btn-sm hide-tablet" onClick={openAdFreeModal}>
              <Crown size={14} />
              <span>{user?.adFree ? '已免廣告' : '免廣告 1,480 日圓'}</span>
            </button>

            <span className="tag hide-tablet" aria-label="語言">
              繁
            </span>

            {user ? (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Link href="/publish" className="avatar-btn" title={user.email}>
                  <span className="avatar-circle">
                    {user.picture ? (
                      <img src={user.picture} alt={user.name} />
                    ) : (
                      user.name.slice(0, 1)
                    )}
                  </span>
                  <span className="hide-tablet" style={{ maxWidth: 110, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {user.name}
                  </span>
                </Link>
                <button className="btn btn-ghost btn-sm" onClick={logout} title="登出">
                  <LogOut size={15} />
                </button>
              </div>
            ) : (
              <button className="btn btn-secondary btn-sm" onClick={openAuthModal}>
                <LogIn size={14} />
                <span>登入帳號</span>
              </button>
            )}

            <button
              className="btn btn-ghost mobile-menu-btn"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="切換選單"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="mobile-drawer">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="btn btn-secondary"
                  style={{ justifyContent: 'flex-start' }}
                  onClick={() => setMobileOpen(false)}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <button
              className="btn btn-gold"
              style={{ justifyContent: 'flex-start' }}
              onClick={() => {
                setMobileOpen(false);
                openAdFreeModal();
              }}
            >
              <Crown size={16} />
              <span>{user?.adFree ? '已啟用免廣告' : '免廣告 1,480 日圓'}</span>
            </button>
            <button
              className="btn btn-ghost"
              style={{ justifyContent: 'flex-start' }}
              onClick={handleRandomGame}
            >
              <Shuffle size={16} />
              <span>隨機挑選一款遊戲</span>
            </button>
          </div>
        )}
      </header>

      <main style={{ flex: 1 }}>{children}</main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <div className="brand-link" style={{ marginBottom: 8 }}>
              <span className="brand-mark">C</span>
              <span>CAEN Games</span>
            </div>
            <p style={{ margin: 0, maxWidth: 380 }}>
              免費即開即玩的 3D / HTML5 網頁小遊戲平台復刻版。支援 Three.js 即時打磨物理、9 種礦物圖鑑、獎勵廣告 (Google AdSense H5 Games)、Google 登入與社群遊戲上架。
            </p>
          </div>
          <div>
            <h4 style={{ margin: '0 0 10px', color: 'var(--ink)' }}>探索</h4>
            <div style={{ display: 'grid', gap: 6 }}>
              <Link href="/zh-hant/marumete-korogashite">磨圓石頭滾出去</Link>
              <Link href="/games">全部遊戲一覽</Link>
              <Link href="/leaderboard">全球排行榜</Link>
              <Link href="/achievements">成就與礦物圖鑑</Link>
            </div>
          </div>
          <div>
            <h4 style={{ margin: '0 0 10px', color: 'var(--ink)' }}>開發者</h4>
            <div style={{ display: 'grid', gap: 6 }}>
              <Link href="/publish">上架我的網頁遊戲</Link>
              <button
                onClick={openAdFreeModal}
                style={{ textAlign: 'left', background: 'none', border: 'none', padding: 0, color: 'inherit' }}
              >
                免廣告方案說明
              </button>
              <Link href="/legacy-assessment">舊版現狀與幸福量表</Link>
            </div>
          </div>
        </div>
      </footer>

      <AuthModal />
      <RewardedAdModal />
      <AdFreeModal />
      {toastMessage && <div className="toast-banner">{toastMessage}</div>}
    </div>
  );
}
