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
  Globe,
} from 'lucide-react';
import { useApp } from './AppContext';
import { AuthModal } from './AuthModal';
import { RewardedAdModal } from './RewardedAdModal';
import { AdFreeModal } from './AdFreeModal';
import { SEED_GAMES } from '../lib/constants';
import { SUPPORTED_LOCALES, type SupportedLocale } from '../lib/i18n';

export function Layout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { locale, t, setLocale, user, openAuthModal, logout, openAdFreeModal, toastMessage } =
    useApp();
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
    { href: '/games', label: t.navGames, icon: Gamepad2 },
    { href: '/leaderboard', label: t.navLeaderboard, icon: Trophy },
    { href: '/achievements', label: t.navAchievements, icon: Award },
    { href: '/publish', label: t.navPublish, icon: UploadCloud, accent: true },
  ];

  const handleLocaleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const next = e.target.value as SupportedLocale;
    const isGameRoute =
      router.pathname === '/' || router.pathname.endsWith('/marumete-korogashite');
    setLocale(next, isGameRoute);
  };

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
            <button className="btn btn-ghost hide-tablet" onClick={handleRandomGame} title={t.randomGame}>
              <Shuffle size={15} />
              <span>{t.randomGame}</span>
            </button>

            <button className="btn btn-gold btn-sm hide-tablet" onClick={openAdFreeModal}>
              <Crown size={14} />
              <span>{user?.adFree ? t.adFreeActive : t.adFreeCta}</span>
            </button>

            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                background: 'var(--bg-subtle)',
                border: '1px solid var(--line)',
                borderRadius: 'var(--radius-pill)',
                padding: '4px 10px',
                fontSize: '0.78rem',
                fontWeight: 700,
              }}
              aria-label="選擇語言"
            >
              <Globe size={13} style={{ color: 'var(--ink-secondary)' }} />
              <select
                value={locale}
                onChange={handleLocaleChange}
                aria-label="Language switcher"
                style={{
                  border: 'none',
                  background: 'transparent',
                  fontWeight: 700,
                  fontSize: '0.78rem',
                  cursor: 'pointer',
                  outline: 'none',
                }}
              >
                {SUPPORTED_LOCALES.map((loc) => (
                  <option key={loc.code} value={loc.code}>
                    {loc.label}
                  </option>
                ))}
              </select>
            </label>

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
                  <span
                    className="hide-tablet"
                    style={{ maxWidth: 110, overflow: 'hidden', textOverflow: 'ellipsis' }}
                  >
                    {user.name}
                  </span>
                </Link>
                <button className="btn btn-ghost btn-sm" onClick={logout} title={t.logoutTitle}>
                  <LogOut size={15} />
                </button>
              </div>
            ) : (
              <button className="btn btn-secondary btn-sm" onClick={openAuthModal}>
                <LogIn size={14} />
                <span>{t.loginBtn}</span>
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
              <span>{user?.adFree ? t.adFreeActive : t.adFreeCta}</span>
            </button>
            <button
              className="btn btn-ghost"
              style={{ justifyContent: 'flex-start' }}
              onClick={handleRandomGame}
            >
              <Shuffle size={16} />
              <span>{t.randomGame}</span>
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
            <p style={{ margin: 0, maxWidth: 380 }}>{t.footerDesc}</p>
          </div>
          <div>
            <h4 style={{ margin: '0 0 10px', color: 'var(--ink)' }}>Explore</h4>
            <div style={{ display: 'grid', gap: 6 }}>
              <Link href="/zh-hant/marumete-korogashite">{t.gameTitle}</Link>
              <Link href="/games">{t.allGamesLink}</Link>
              <Link href="/leaderboard">{t.navLeaderboard}</Link>
              <Link href="/achievements">{t.navAchievements}</Link>
            </div>
          </div>
          <div>
            <h4 style={{ margin: '0 0 10px', color: 'var(--ink)' }}>Links</h4>
            <div style={{ display: 'grid', gap: 6 }}>
              <Link href="/publish">{t.publishMyGame}</Link>
              <Link href="/sitemap.xml">Sitemap XML</Link>
              <Link href="/llms.txt">llms.txt (AIEO)</Link>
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
