import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Trophy, ArrowLeft, Award } from 'lucide-react';
import { SEED_GAMES } from '../../../lib/constants';
import type { LeaderboardEntry } from '../../../lib/types';
import { SeoHead } from '../../../components/SeoHead';

export default function GameLeaderboardPage() {
  const router = useRouter();
  const slug = typeof router.query.slug === 'string' ? router.query.slug : 'code-review';
  const game = SEED_GAMES.find((g) => g.slug === slug);

  const [period, setPeriod] = useState<'today' | 'week' | 'all'>('all');
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!router.isReady) return;
    setLoading(true);
    fetch(`/api/leaderboard?game=${encodeURIComponent(slug)}&period=${period}`)
      .then((r) => r.json())
      .then((d) => setEntries(Array.isArray(d.entries) ? d.entries : []))
      .catch(() => setEntries([]))
      .finally(() => setLoading(false));
  }, [slug, period, router.isReady]);

  const gameTitle = game?.title ?? slug;
  const playHref = slug === 'code-review' ? '/zh-hant/code-review' : `/games/${slug}`;

  return (
    <>
      <SeoHead
        title={`${gameTitle} 排行榜 | JobCraft 職感工坊`}
        description={`查看「${gameTitle}」的今日、本週與總榜最高分紀錄。`}
        path={`/games/${slug}/leaderboard`}
      />
      <div className="container" style={{ padding: '24px 20px 44px' }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
          <Link href={playHref} className="btn btn-ghost btn-sm">
            <ArrowLeft size={14} />
            <span>返回遊戲</span>
          </Link>
          <Link href={`/games/${slug}/achievements`} className="btn btn-secondary btn-sm">
            <Award size={14} />
            <span>此遊戲的成就</span>
          </Link>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 20,
          }}
        >
          <div>
            <h1 className="game-title" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Trophy size={28} style={{ color: 'var(--gold)' }} />
              <span>{gameTitle} — 排行榜</span>
            </h1>
            <p style={{ margin: '6px 0 0', color: 'var(--ink-secondary)' }}>
              {slug === 'code-review'
                ? '找對問題 +100 分（連擊加成），誤報 -50 分，重複留言 -30 分。'
                : '僅顯示此遊戲的專屬排名紀錄。'}
            </p>
          </div>
          <Link href={playHref} className="btn btn-primary">
            立即挑戰
          </Link>
        </div>

        <div className="card">
          <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
            {[
              { id: 'today', label: '今日' },
              { id: 'week', label: '本週' },
              { id: 'all', label: '總榜' },
            ].map((p) => (
              <button
                key={p.id}
                className={`btn btn-sm ${period === p.id ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setPeriod(p.id as 'today' | 'week' | 'all')}
              >
                {p.label}
              </button>
            ))}
          </div>

          {loading ? (
            <p style={{ color: 'var(--ink-muted)' }}>載入排行榜中...</p>
          ) : entries.length === 0 ? (
            <p style={{ color: 'var(--ink-muted)' }}>此遊戲在該時間區間尚無紀錄，快來搶下第一名！</p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="lb-table">
                <thead>
                  <tr>
                    <th>名次</th>
                    <th>玩家</th>
                    <th>總分</th>
                    <th>評級</th>
                    <th>抓蟲數</th>
                    <th>誤報</th>
                    <th>重複</th>
                    <th>提示</th>
                  </tr>
                </thead>
                <tbody>
                  {entries.map((e, i) => (
                    <tr key={e.id}>
                      <td>
                        <span className={`lb-rank ${i < 3 ? `lb-rank-${i + 1}` : ''}`}>
                          {i + 1}
                        </span>
                      </td>
                      <td style={{ fontWeight: 700 }}>{e.playerName}</td>
                      <td style={{ fontWeight: 900, color: 'var(--accent)' }}>{e.score}</td>
                      <td>
                        <span className="tag tag-gold">{e.rankGrade}</span>
                      </td>
                      <td>{e.issuesFound}</td>
                      <td>{e.wrongCount}</td>
                      <td>{e.duplicateCount}</td>
                      <td>
                        <span className={`tag ${e.usedHint ? 'tag-gold' : 'tag-jade'}`}>
                          {e.usedHint ? '有使用' : '純靠實力'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
