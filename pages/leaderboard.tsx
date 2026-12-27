import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Trophy } from 'lucide-react';
import type { LeaderboardEntry } from '../lib/types';
import { SeoHead } from '../components/SeoHead';

export default function LeaderboardPage() {
  const [period, setPeriod] = useState<'today' | 'week' | 'all'>('all');
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/leaderboard?game=code-review&period=${period}`)
      .then((r) => r.json())
      .then((d) => setEntries(Array.isArray(d.entries) ? d.entries : []))
      .catch(() => setEntries([]))
      .finally(() => setLoading(false));
  }, [period]);

  return (
    <>
      <SeoHead
        title="Code Review 全球排行榜 | JobCraft 職感工坊"
        description="查看軟體工程師 Code Review 職業體驗遊戲的今日、本週與總榜最高分紀錄。"
        path="/leaderboard"
      />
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
              <span>軟體工程師：Code Review 排行榜</span>
            </h1>
            <p style={{ margin: '6px 0 0', color: 'var(--ink-secondary)' }}>
              找對問題 +100 分（連擊加成），誤報 -50 分，重複留言 -30 分。
            </p>
          </div>
          <Link href="/zh-hant/code-review" className="btn btn-primary">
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
