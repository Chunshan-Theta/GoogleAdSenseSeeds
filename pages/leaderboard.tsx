import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Trophy } from 'lucide-react';
import { MINERAL_MAP } from '../lib/constants';
import type { LeaderboardEntry } from '../lib/types';

export default function LeaderboardPage() {
  const [period, setPeriod] = useState<'today' | 'week' | 'all'>('all');
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/leaderboard?game=marumete-korogashite&period=${period}`)
      .then((r) => r.json())
      .then((d) => setEntries(Array.isArray(d.entries) ? d.entries : []))
      .catch(() => setEntries([]))
      .finally(() => setLoading(false));
  }, [period]);

  return (
    <>
      <Head>
        <title>全球分數排行榜 | CAEN Games</title>
      </Head>
      <div className="container" style={{ padding: '28px 20px 44px' }}>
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
              <Trophy size={30} style={{ color: 'var(--gold)' }} />
              <span>磨圓石頭滾出去 排行榜</span>
            </h1>
            <p style={{ margin: '6px 0 0', color: 'var(--ink-secondary)' }}>
              無論是重新修整後的紀錄，還是使用凸起標紅引導的紀錄，皆計入排行榜。
            </p>
          </div>
          <Link href="/zh-hant/marumete-korogashite" className="btn btn-primary">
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
            <p style={{ color: 'var(--ink-muted)' }}>目前沒有此區間的紀錄。</p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="lb-table">
                <thead>
                  <tr>
                    <th>名次</th>
                    <th>玩家</th>
                    <th>滾動距離</th>
                    <th>礦物</th>
                    <th>圓度</th>
                    <th>直徑</th>
                    <th>光滑度</th>
                    <th>引導</th>
                  </tr>
                </thead>
                <tbody>
                  {entries.map((e, i) => {
                    const m = MINERAL_MAP[e.mineralId];
                    return (
                      <tr key={e.id}>
                        <td>
                          <span className={`lb-rank ${i < 3 ? `lb-rank-${i + 1}` : ''}`}>
                            {i + 1}
                          </span>
                        </td>
                        <td style={{ fontWeight: 700 }}>{e.playerName}</td>
                        <td style={{ fontWeight: 900, color: 'var(--accent)' }}>
                          {e.distance.toFixed(1)}m
                        </td>
                        <td>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                            <span
                              className="hud-mineral-dot"
                              style={{ background: m?.baseHex ?? '#777' }}
                            />
                            <span>{m?.name ?? '原石'}</span>
                          </span>
                        </td>
                        <td>{e.roundness}%</td>
                        <td>{e.diameter}cm</td>
                        <td>{e.smoothness}%</td>
                        <td>
                          <span className={`tag ${e.usedGuide ? 'tag-gold' : 'tag-jade'}`}>
                            {e.usedGuide ? '有使用' : '純手動'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
