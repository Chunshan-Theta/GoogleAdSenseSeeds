import type { CodeReviewChallenge } from './types';

export const CODE_REVIEW_CHALLENGES: CodeReviewChallenge[] = [
  {
    id: 'pr-sql-auth',
    prNumber: 142,
    title: 'feat: 新增使用者登入查詢 API',
    author: 'alex.chen',
    branch: 'feat/login-api → main',
    fileName: 'src/api/login.ts',
    language: 'typescript',
    difficulty: '初階',
    summary: '根據信箱與密碼查詢資料庫中的使用者帳號。',
    code: `export async function login(db: any, email: string, password: string) {
  const query = \`SELECT id, name, password_hash FROM users WHERE email = '\${email}'\`;
  const user = await db.query(query);

  if (!user) {
    return { ok: false, message: 'User not found' };
  }
  if (user.password_hash !== password) {
    return { ok: false, message: 'Invalid password' };
  }
  return { ok: true, userId: user.id };
}`,
    options: [
      {
        id: 'sqli',
        label: 'SQL Injection 風險：不應直接拼接 email 字串至 SQL',
        severity: 'security',
        isIssue: true,
        lines: [2],
        explanation: '應改用參數化查詢（Prepared Statement / Placeholder），避免惡意輸入竄改 SQL。',
      },
      {
        id: 'plaintext-pwd',
        label: '安全問題：直接以明文比對 password_hash 而未雜湊驗證',
        severity: 'security',
        isIssue: true,
        lines: [8],
        explanation: '應使用 bcrypt / argon2 等 timing-safe 的雜湊驗證函式比對密碼。',
      },
      {
        id: 'missing-await',
        label: '缺少 await 導致 db.query 回傳 Promise',
        severity: 'bug',
        isIssue: false,
        explanation: '第 3 行已經有加上 await db.query(query)，這裡不是問題。',
      },
      {
        id: 'wrong-return-type',
        label: 'return 物件內不能同時包含 ok 與 userId',
        severity: 'style',
        isIssue: false,
        explanation: 'JavaScript/TypeScript 完全允許回傳多欄位物件，屬於合法語法。',
      },
    ],
  },
  {
    id: 'pr-cart-total',
    prNumber: 158,
    title: 'fix: 計算購物車結帳金額與折扣',
    author: 'mina.lin',
    branch: 'fix/cart-discount → main',
    fileName: 'src/utils/cart.ts',
    language: 'typescript',
    difficulty: '初階',
    summary: '加總購物車商品價格並套用滿額折抵。',
    code: `interface Item { price: number; qty: number; }

export function calcTotal(items: Item[], discount = 0) {
  let total = 0;
  for (let i = 0; i <= items.length; i++) {
    total += items[i].price * items[i].qty;
  }
  const finalAmount = total - discount;
  return finalAmount;
}`,
    options: [
      {
        id: 'off-by-one',
        label: 'Off-by-one 錯誤：迴圈條件 i <= items.length 會越界',
        severity: 'bug',
        isIssue: true,
        lines: [5, 6],
        explanation: '最後一圈 items[items.length] 為 undefined，讀取 .price 會直接拋出 TypeError。',
      },
      {
        id: 'negative-total',
        label: '邏輯漏洞：discount 大於 total 時會產生負數結帳金額',
        severity: 'logic',
        isIssue: true,
        lines: [8],
        explanation: '應加上 Math.max(0, total - discount)，防止折抵後變成倒貼金額。',
      },
      {
        id: 'discount-default',
        label: '參數預設值 discount = 0 在 TypeScript 中語法錯誤',
        severity: 'style',
        isIssue: false,
        explanation: 'TypeScript 完全支援預設參數語法 discount = 0。',
      },
      {
        id: 'let-const-err',
        label: 'total 應該宣告成 const 才能用 += 累加',
        severity: 'bug',
        isIssue: false,
        explanation: '重新賦值必須使用 let，改成 const 反而會直接編譯錯誤。',
      },
    ],
  },
  {
    id: 'pr-react-timer',
    prNumber: 173,
    title: 'feat: 新增即時倒數計時元件',
    author: 'kevin.wu',
    branch: 'feat/countdown-hook → main',
    fileName: 'src/components/Timer.tsx',
    language: 'tsx',
    difficulty: '中階',
    summary: '每秒自動將倒數秒數減 1 並在畫面顯示。',
    code: `import { useEffect, useState } from 'react';

export function Timer({ start = 60 }: { start?: number }) {
  const [sec, setSec] = useState(start);

  useEffect(() => {
    setInterval(() => {
      setSec(sec - 1);
    }, 1000);
  }, []);

  return <div>剩餘時間：{sec} 秒</div>;
}`,
    options: [
      {
        id: 'memory-leak',
        label: '記憶體洩漏：useEffect 未回傳 cleanup 函式清除 interval',
        severity: 'performance',
        isIssue: true,
        lines: [7, 10],
        explanation: '元件卸載後 setInterval 仍會繼續執行，應儲存 id 並在 cleanup 呼叫 clearInterval(id)。',
      },
      {
        id: 'stale-closure',
        label: 'Stale Closure：setSec(sec - 1) 會卡在初始值 59',
        severity: 'bug',
        isIssue: true,
        lines: [8],
        explanation: '依賴陣列為空 []，閉包永遠讀取最初的 sec。應改用函式更新 setSec((prev) => Math.max(0, prev - 1))。',
      },
      {
        id: 'no-stop-zero',
        label: '邊界問題：倒數歸零後沒有停止，會變成負數',
        severity: 'logic',
        isIssue: true,
        lines: [8],
        explanation: '應在倒數到 0 時停止或夾限在 0 以上，避免顯示「剩餘 -12 秒」。',
      },
      {
        id: 'usestate-syntax',
        label: 'useState 必須傳入字串，不能直接傳入數字 start',
        severity: 'style',
        isIssue: false,
        explanation: 'useState 可以儲存任何型別，包括數字、陣列或物件。',
      },
      {
        id: 'jsx-return',
        label: 'JSX 回傳 <div> 前缺少 React.Fragment 包裹',
        severity: 'style',
        isIssue: false,
        explanation: '單一根節點 <div> 不需要額外包一層 Fragment。',
      },
    ],
  },
  {
    id: 'pr-xss-profile',
    prNumber: 189,
    title: 'feat: 顯示使用者自訂個人簡介',
    author: 'sophie.ho',
    branch: 'feat/user-bio → main',
    fileName: 'src/components/UserBio.tsx',
    language: 'tsx',
    difficulty: '初階',
    summary: '讓使用者輸入的 HTML 簡介能直接渲染在個人頁面上。',
    code: `export function UserBio({ user }: { user?: { name: string; bio: string } }) {
  const token = 'sk_live_9823410abcdef12345';
  const greeting = \`Hi, \${user.name}\`;

  return (
    <section data-token={token}>
      <h3>{greeting}</h3>
      <div dangerouslySetInnerHTML={{ __html: user.bio }} />
    </section>
  );
}`,
    options: [
      {
        id: 'xss',
        label: 'XSS 漏洞：未過濾 user.bio 就使用 dangerouslySetInnerHTML',
        severity: 'security',
        isIssue: true,
        lines: [8],
        explanation: '惡意使用者可注入 <script> 或事件處理器竊取 Cookie。應直接純文字渲染或使用 DOMPurify 淨化。',
      },
      {
        id: 'hardcoded-secret',
        label: '金鑰外洩：前端程式碼寫死了 sk_live_ 私密 Token',
        severity: 'security',
        isIssue: true,
        lines: [2, 6],
        explanation: '私密金鑰絕不能出現在前端程式碼或 DOM 屬性中，應移至後端環境變數。',
      },
      {
        id: 'null-deref',
        label: 'Null 解引用：user 為選填參數，未檢查就直接讀 user.name',
        severity: 'bug',
        isIssue: true,
        lines: [3, 8],
        explanation: '當 user 為 undefined 時會拋出 TypeError，應先 early return 或使用 Optional Chaining。',
      },
      {
        id: 'section-tag',
        label: 'HTML 中不能把 <h3> 放在 <section> 標籤裡面',
        severity: 'style',
        isIssue: false,
        explanation: '<section> 搭配標題標籤 <h3> 反而符合語意化 HTML 規範。',
      },
    ],
  },
  {
    id: 'pr-async-foreach',
    prNumber: 204,
    title: 'feat: 批次寄送通知信件',
    author: 'david.tsai',
    branch: 'feat/batch-mailer → main',
    fileName: 'src/services/mailer.ts',
    language: 'javascript',
    difficulty: '中階',
    summary: '寄送通知信給所有訂閱者，並回傳已寄送總數。',
    code: `export async function notifyAll(users, sendMail) {
  let sentCount = 0;

  users.forEach(async (user) => {
    await sendMail(user.email);
    sentCount += 1;
  });

  console.log('Total sent:', sentCount);
  return sentCount;
}`,
    options: [
      {
        id: 'async-foreach',
        label: '非同步陷阱：forEach 不會等待 async callback 完成就往下執行',
        severity: 'bug',
        isIssue: true,
        lines: [4, 7, 10],
        explanation: 'forEach 忽略回傳的 Promise，導致函式會立刻回傳 0。應改用 for...of 或 Promise.all。',
      },
      {
        id: 'no-error-handling',
        label: '缺少錯誤處理：單一寄信失敗可能導致未捕捉的 Rejection',
        severity: 'logic',
        isIssue: true,
        lines: [5],
        explanation: '應以 try/catch 或 Promise.allSettled 處理個別寄送失敗，避免影響整批任務。',
      },
      {
        id: 'console-param',
        label: 'console.log 只能接收一個參數，不能用逗號分隔',
        severity: 'style',
        isIssue: false,
        explanation: 'console.log 支援任意數量的參數，這行語法完全正確。',
      },
      {
        id: 'arrow-async',
        label: '箭頭函式不能加上 async 關鍵字',
        severity: 'bug',
        isIssue: false,
        explanation: 'ES2017 起完全支援 async () => {} 箭頭函式。',
      },
    ],
  },
  {
    id: 'pr-py-mutable',
    prNumber: 215,
    title: 'feat: 新增團隊標籤彙整函式',
    author: 'emma.zhao',
    branch: 'feat/tag-helper → main',
    fileName: 'app/tags.py',
    language: 'python',
    difficulty: '中階',
    summary: '將新標籤加入清單，並回傳去重後的結果。',
    code: `def add_tag(tag, tags=[]):
    tags.append(tag)
    try:
        save_to_cache(tags)
    except:
        pass
    return tags`,
    options: [
      {
        id: 'mutable-default',
        label: 'Python 經典陷阱：預設參數 tags=[] 會在多次呼叫間共用同一個 list',
        severity: 'bug',
        isIssue: true,
        lines: [1],
        explanation: '預設可變物件只會初始化一次，應改為 tags=None 並在函式內 if tags is None: tags = []。',
      },
      {
        id: 'bare-except',
        label: '不當吞錯：bare except: pass 會靜默吞掉所有異常（含 KeyboardInterrupt）',
        severity: 'logic',
        isIssue: true,
        lines: [5, 6],
        explanation: '應明確捕捉特定例外（如 except CacheError as e:）並記錄 log。',
      },
      {
        id: 'no-dedup',
        label: '未實作需求：摘要提到要去重，但程式碼沒有移除重複標籤',
        severity: 'logic',
        isIssue: true,
        lines: [2, 7],
        explanation: '直接 append 會保留重複元素，應先檢查 if tag not in tags:。',
      },
      {
        id: 'indent-err',
        label: 'Python 函式最後的 return tags 必須寫在 try 區塊內',
        severity: 'style',
        isIssue: false,
        explanation: 'return 放在 try/except 之後是正常且建議的寫法。',
      },
    ],
  },
  {
    id: 'pr-n-plus-one',
    prNumber: 228,
    title: 'feat: 取得訂單列表與購買者資訊',
    author: 'jay.huang',
    branch: 'feat/orders-list → main',
    fileName: 'src/api/orders.ts',
    language: 'typescript',
    difficulty: '進階',
    summary: '撈取全部訂單並附上每一筆訂單對應的會員姓名。',
    code: `export async function getOrdersWithUsers(db: any) {
  const orders = await db.query('SELECT * FROM orders');
  const results = [];

  for (const order of orders) {
    const user = await db.query('SELECT * FROM users WHERE id = $1', [order.user_id]);
    results.push({ ...order, userName: user.name });
  }
  return results;
}`,
    options: [
      {
        id: 'n-plus-one',
        label: '效能問題：迴圈內逐筆查詢 users 造成 N+1 Query 問題',
        severity: 'performance',
        isIssue: true,
        lines: [5, 6],
        explanation: '若有 1,000 筆訂單會發出 1,001 次查詢。應改用 JOIN 或 WHERE id = ANY($1) 一次撈取。',
      },
      {
        id: 'no-pagination',
        label: '擴展性風險：SELECT * FROM orders 缺少分頁（LIMIT/OFFSET）與欄位篩選',
        severity: 'performance',
        isIssue: true,
        lines: [2],
        explanation: '資料表變大時會造成記憶體爆量與回應逾時，且可能誤回傳敏感欄位。',
      },
      {
        id: 'user-null-check',
        label: '潛在錯誤：若對應 user 已刪除，讀取 user.name 會拋出例外',
        severity: 'bug',
        isIssue: true,
        lines: [7],
        explanation: '應使用 user?.name ?? "Unknown" 做安全防護。',
      },
      {
        id: 'sql-placeholder',
        label: '$1 參數化寫法會造成 SQL 語法錯誤',
        severity: 'security',
        isIssue: false,
        explanation: '$1 是 PostgreSQL 標準且安全的參數化查詢寫法。',
      },
    ],
  },
  {
    id: 'pr-floating-money',
    prNumber: 241,
    title: 'fix: 餘額扣款檢查與更新',
    author: 'leo.chang',
    branch: 'fix/wallet-deduct → main',
    fileName: 'src/services/wallet.ts',
    language: 'typescript',
    difficulty: '進階',
    summary: '確認錢包餘額足夠後扣除指定金額。',
    code: `export async function deduct(db: any, userId: string, amount: number) {
  const wallet = await db.getWallet(userId);
  if (wallet.balance < amount) {
    throw new Error('Insufficient funds');
  }
  const newBalance = wallet.balance - amount;
  await db.updateBalance(userId, newBalance);
  return newBalance;
}`,
    options: [
      {
        id: 'race-condition',
        label: '競態條件（Race Condition）：先讀後寫未鎖定或使用交易，可能被雙重扣款/透支',
        severity: 'security',
        isIssue: true,
        lines: [2, 3, 7],
        explanation: '兩個請求同時讀到足夠餘額時都會通過檢查。應使用 DB Transaction 與原子條件 UPDATE ... WHERE balance >= amount。',
      },
      {
        id: 'negative-amount',
        label: '輸入驗證漏洞：未檢查 amount <= 0，傳入負數金額反而會增加餘額',
        severity: 'security',
        isIssue: true,
        lines: [1, 3],
        explanation: '必須驗證 amount > 0 且為合法有限數值（Number.isFinite）。',
      },
      {
        id: 'float-precision',
        label: '精確度風險：直接以浮點數計算金額可能產生 0.1 + 0.2 誤差',
        severity: 'logic',
        isIssue: true,
        lines: [6],
        explanation: '金融金額建議改以最小貨幣單位整數（cents/分）或 Decimal 型別運算。',
      },
      {
        id: 'throw-in-async',
        label: 'async 函式內不能使用 throw new Error()',
        severity: 'bug',
        isIssue: false,
        explanation: 'async 函式內 throw 會自動轉為 rejected Promise，是標準做法。',
      },
    ],
  },
];
