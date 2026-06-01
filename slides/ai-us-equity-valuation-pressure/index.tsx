import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';

export const design: DesignSystem = {
  palette: {
    bg: '#071827',
    text: '#f7fbff',
    accent: '#2f80ed',
  },
  fonts: {
    display: '"Inter", "Noto Sans TC", "Microsoft JhengHei", system-ui, sans-serif',
    body: '"Inter", "Noto Sans TC", "Microsoft JhengHei", system-ui, sans-serif',
  },
  typeScale: {
    hero: 104,
    body: 30,
  },
  radius: 10,
};

const palette = {
  navy: '#071827',
  navy2: '#0b2238',
  navy3: '#0f2e4a',
  ink: '#102235',
  text: '#f7fbff',
  soft: '#c7d6e6',
  muted: '#7f95aa',
  paper: '#f8fbff',
  paper2: '#eef5fb',
  line: '#d4e0ea',
  blue: '#2f80ed',
  blue2: '#65a8ff',
  cyan: '#38c6d9',
  gold: '#d6a947',
  green: '#2fb579',
  red: '#d65d5d',
};

const font = design.fonts.body;

const styles = `
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .fade-up { opacity: 0; animation: fadeUp .65s ease forwards; }
`;

const StyleTag = () => <style>{styles}</style>;

const slideBase = (mode: 'dark' | 'light' = 'light'): React.CSSProperties => ({
  width: '100%',
  height: '100%',
  position: 'relative',
  overflow: 'hidden',
  fontFamily: font,
  color: mode === 'dark' ? palette.text : palette.ink,
  background: mode === 'dark' ? palette.navy : palette.paper,
});

const DarkPattern = () => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      background:
        'linear-gradient(120deg, rgba(47,128,237,.18), transparent 38%), radial-gradient(circle at 84% 18%, rgba(56,198,217,.20), transparent 26%), linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)',
      backgroundSize: 'auto, auto, 88px 88px, 88px 88px',
    }}
  />
);

const Footer = ({ page, dark = false }: { page: number; dark?: boolean }) => (
  <div
    style={{
      position: 'absolute',
      left: 86,
      right: 86,
      bottom: 42,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: 18,
      letterSpacing: 1.2,
      color: dark ? 'rgba(255,255,255,.56)' : palette.muted,
    }}
  >
    <span>AI Valuation Pressure Research</span>
    <span>{String(page).padStart(2, '0')} / 15</span>
  </div>
);

const Header = ({ kicker, title }: { kicker: string; title: string }) => (
  <div style={{ marginBottom: 34 }}>
    <div
      style={{
        fontSize: 21,
        color: palette.blue,
        fontWeight: 700,
        letterSpacing: 2.8,
        textTransform: 'uppercase',
        marginBottom: 16,
      }}
    >
      {kicker}
    </div>
    <h2 style={{ margin: 0, fontSize: 60, lineHeight: 1.08, fontWeight: 760, letterSpacing: 0 }}>
      {title}
    </h2>
  </div>
);

const PageShell = ({
  page,
  kicker,
  title,
  children,
}: {
  page: number;
  kicker: string;
  title: string;
  children: React.ReactNode;
}) => (
  <div style={slideBase('light')}>
    <StyleTag />
    <div style={{ position: 'absolute', inset: 0, padding: '76px 86px 90px' }}>
      <Header kicker={kicker} title={title} />
      {children}
    </div>
    <Footer page={page} />
  </div>
);

const Card = ({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <div
    style={{
      background: '#ffffff',
      border: `1px solid ${palette.line}`,
      borderRadius: 8,
      boxShadow: '0 18px 42px rgba(16,34,53,.08)',
      ...style,
    }}
  >
    {children}
  </div>
);

const MetricCard = ({ label, value, note, color = palette.blue }: { label: string; value: string; note: string; color?: string }) => (
  <Card style={{ padding: 28, minHeight: 176 }}>
    <div style={{ fontSize: 21, color: palette.muted, marginBottom: 18 }}>{label}</div>
    <div style={{ fontSize: 54, color, fontWeight: 780, lineHeight: 1 }}>{value}</div>
    <div style={{ marginTop: 16, fontSize: 22, lineHeight: 1.28, color: palette.ink }}>{note}</div>
  </Card>
);

const BulletList = ({ items, size = 27 }: { items: React.ReactNode[]; size?: number }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
    {items.map((item, index) => (
      <div key={index} style={{ display: 'grid', gridTemplateColumns: '18px 1fr', gap: 16, alignItems: 'start' }}>
        <span style={{ width: 9, height: 9, borderRadius: '50%', background: palette.blue, marginTop: 12 }} />
        <div style={{ fontSize: size, lineHeight: 1.34 }}>{item}</div>
      </div>
    ))}
  </div>
);

const MiniLineChart = ({
  series,
  labels,
  colors,
  yLabels,
}: {
  series: number[][];
  labels: string[];
  colors: string[];
  yLabels?: string[];
}) => {
  const width = 960;
  const height = 430;
  const pad = 58;
  const all = series.flat();
  const min = Math.min(...all) * .94;
  const max = Math.max(...all) * 1.06;
  const x = (i: number, count: number) => pad + (i * (width - pad * 2)) / (count - 1);
  const y = (v: number) => height - pad - ((v - min) / (max - min)) * (height - pad * 2);
  const pathFor = (values: number[]) => values.map((v, i) => `${i === 0 ? 'M' : 'L'} ${x(i, values.length)} ${y(v)}`).join(' ');

  return (
    <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: '100%' }}>
      <rect x="0" y="0" width={width} height={height} rx="8" fill="#fff" />
      {[0, 1, 2, 3].map((g) => {
        const gy = pad + (g * (height - pad * 2)) / 3;
        return <line key={g} x1={pad} x2={width - pad} y1={gy} y2={gy} stroke={palette.line} strokeWidth="2" />;
      })}
      {yLabels?.map((label, i) => (
        <text key={label} x="18" y={pad + i * 105} fontSize="18" fill={palette.muted}>{label}</text>
      ))}
      {series.map((values, i) => (
        <path key={i} d={pathFor(values)} fill="none" stroke={colors[i]} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      ))}
      {series.map((values, si) => values.map((v, i) => (
        <circle key={`${si}-${i}`} cx={x(i, values.length)} cy={y(v)} r="8" fill={colors[si]} stroke="#fff" strokeWidth="4" />
      )))}
      {labels.map((label, i) => (
        <text key={label} x={x(i, labels.length)} y={height - 18} textAnchor="middle" fontSize="20" fill={palette.muted}>{label}</text>
      ))}
    </svg>
  );
};

const BarChart = ({ values, labels, color = palette.blue }: { values: number[]; labels: string[]; color?: string }) => {
  const max = Math.max(...values);
  return (
    <div style={{ height: '100%', display: 'flex', alignItems: 'end', gap: 34, padding: '34px 38px 24px' }}>
      {values.map((v, i) => (
        <div key={labels[i]} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <div style={{ fontSize: 23, fontWeight: 760, color: palette.ink }}>{v.toFixed(1)}</div>
          <div style={{ width: '100%', height: 300, display: 'flex', alignItems: 'end', borderBottom: `2px solid ${palette.line}` }}>
            <div style={{ width: '100%', height: `${(v / max) * 100}%`, background: `linear-gradient(180deg, ${palette.cyan}, ${color})`, borderRadius: '8px 8px 0 0' }} />
          </div>
          <div style={{ fontSize: 20, color: palette.muted }}>{labels[i]}</div>
        </div>
      ))}
    </div>
  );
};

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <div style={{ fontSize: 22, color: palette.blue, fontWeight: 760, marginBottom: 16 }}>{children}</div>
);

const Cover: Page = () => (
  <div style={slideBase('dark')}>
    <StyleTag />
    <DarkPattern />
    <div style={{ position: 'absolute', inset: 0, padding: '112px 120px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div className="fade-up" style={{ animationDelay: '.05s', fontSize: 23, letterSpacing: 3.6, color: palette.blue2, fontWeight: 720 }}>
        FINANCIAL RESEARCH PRESENTATION
      </div>
      <div>
        <h1 className="fade-up" style={{ animationDelay: '.12s', margin: 0, fontSize: 100, lineHeight: 1.04, letterSpacing: 0, fontWeight: 820, maxWidth: 1320 }}>
          AI 是否推升<br />美股估值壓力？
        </h1>
        <div className="fade-up" style={{ animationDelay: '.24s', marginTop: 34, width: 980, height: 3, background: `linear-gradient(90deg, ${palette.blue2}, transparent)` }} />
        <p className="fade-up" style={{ animationDelay: '.34s', margin: '34px 0 0', fontSize: 34, lineHeight: 1.42, color: palette.soft, maxWidth: 1180 }}>
          以 AI-related Buffett Indicator 與 AI Market Bubble Pressure Index 為核心之研究
        </p>
      </div>
      <div className="fade-up" style={{ animationDelay: '.46s', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22, maxWidth: 920 }}>
        {['報告人：XXX', '課程名稱：XXX', '日期：XXX'].map((item) => (
          <div key={item} style={{ borderTop: '1px solid rgba(255,255,255,.28)', paddingTop: 18, fontSize: 24, color: palette.soft }}>{item}</div>
        ))}
      </div>
    </div>
    <Footer page={1} dark />
  </div>
);

const Motivation: Page = () => (
  <PageShell page={2} kicker="Research Motivation" title="AI 熱潮帶來估值擴張，也帶來估值疑慮">
    <div style={{ display: 'grid', gridTemplateColumns: '1.1fr .9fr', gap: 36 }}>
      <Card style={{ padding: 38 }}>
        <SectionLabel>研究背景</SectionLabel>
        <BulletList items={[
          '生成式 AI 帶動晶片、雲端、資料中心與 AI 應用公司市值上升',
          'NVIDIA、Microsoft、Alphabet、Amazon、Meta 成為美股上漲的重要推手',
          'AI 被視為長期生產力革命，但市場同步出現估值過高疑慮',
          '傳統 Buffett Indicator 難以辨識估值上升是否主要由 AI 公司推動',
        ]} />
      </Card>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <MetricCard label="核心研究問題" value="AI?" note="AI 是否已成為推升美股估值壓力的重要來源？" color={palette.gold} />
        <Card style={{ padding: 30, background: palette.navy, color: palette.text }}>
          <div style={{ fontSize: 25, color: palette.blue2, fontWeight: 760, marginBottom: 18 }}>分析切入點</div>
          <div style={{ fontSize: 27, lineHeight: 1.48, color: palette.soft }}>
            GDP、市值集中度、基本面偏離與私募資金熱度，四個面向共同衡量 AI 估值壓力。
          </div>
        </Card>
      </div>
    </div>
  </PageShell>
);

const ResearchQuestions: Page = () => {
  const rows = [
    ['H1', 'AI 市值相對 GDP 的擴張程度高於整體市場'],
    ['H2', 'AI 公司對整體市場估值的貢獻度提高'],
    ['H3', 'AI 市值成長速度高於營收基本面成長速度'],
    ['H4', 'AI 資金熱度與泡沫壓力同向變動'],
  ];
  return (
    <PageShell page={3} kicker="Hypotheses" title="檢驗 AI 是否相較整體市場出現更強估值擴張">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 34 }}>
        <Card style={{ padding: 34 }}>
          <SectionLabel>研究假說</SectionLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {rows.map(([h, text]) => (
              <div key={h} style={{ display: 'grid', gridTemplateColumns: '86px 1fr', gap: 18, alignItems: 'center', padding: '18px 0', borderBottom: `1px solid ${palette.line}` }}>
                <div style={{ fontSize: 32, color: palette.blue, fontWeight: 820 }}>{h}</div>
                <div style={{ fontSize: 26, lineHeight: 1.32 }}>{text}</div>
              </div>
            ))}
          </div>
        </Card>
        <Card style={{ padding: 34, background: palette.navy, color: palette.text }}>
          <SectionLabel>對應分析面向</SectionLabel>
          <BulletList size={29} items={[
            <span>相對整體市場是否擴張更快</span>,
            <span>是否造成市場市值集中度提高</span>,
            <span>市值成長是否快於基本面</span>,
            <span>私募資金熱度是否同步升高</span>,
          ]} />
        </Card>
      </div>
    </PageShell>
  );
};

const Literature: Page = () => (
  <PageShell page={4} kicker="Literature Review" title="AI Boom 期間已出現 speculative bubble 特徵">
    <div style={{ display: 'grid', gridTemplateColumns: '.95fr 1.05fr', gap: 34 }}>
      <Card style={{ padding: 36, background: palette.navy, color: palette.text }}>
        <div style={{ fontSize: 38, fontWeight: 780, marginBottom: 18 }}>Basele, Phillips & Shi (2025)</div>
        <div style={{ fontSize: 27, lineHeight: 1.42, color: palette.soft }}>
          研究 Nasdaq 與 Magnificent Seven 在 AI boom 期間是否存在 speculative bubbles。
        </div>
        <div style={{ marginTop: 34, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
          <MetricCard label="Period" value="2017-2025" note="月資料研究期間" color={palette.blue2} />
          <MetricCard label="Method" value="GSADF" note="PSY bubble detection" color={palette.cyan} />
        </div>
      </Card>
      <Card style={{ padding: 36 }}>
        <SectionLabel>文獻重點與本研究延伸</SectionLabel>
        <BulletList items={[
          'Nasdaq 與 Mag-7 股票在 AI boom 期間呈現 speculative bubble 特徵',
          '2022 年 12 月至 2025 年 1 月期間，七巨頭中六家公司仍存在投機性泡沫特徵',
          '本文延伸至 GDP、市值集中度、基本面偏離與資金熱度，衡量 AI 對整體美股估值壓力的影響',
        ]} />
      </Card>
    </div>
  </PageShell>
);

const DataDesign: Page = () => {
  const groups = [
    ['AI 晶片 / 算力', 'NVIDIA, AMD, Broadcom'],
    ['AI 雲端 / 平台', 'Microsoft, Alphabet, Amazon, Oracle'],
    ['AI 應用 / 軟體', 'Meta, Palantir, Adobe, Salesforce'],
    ['AI 供應鏈', 'TSMC, Super Micro Computer'],
  ];
  return (
    <PageShell page={5} kicker="Data & Sample" title="2020Q1-2025Q4：以季度資料建立 AI 估值樣本">
      <div style={{ display: 'grid', gridTemplateColumns: '1.05fr .95fr', gap: 34 }}>
        <Card style={{ padding: 34 }}>
          <SectionLabel>AI 公司樣本</SectionLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {groups.map(([cat, names]) => (
              <div key={cat} style={{ display: 'grid', gridTemplateColumns: '230px 1fr', gap: 18, alignItems: 'center', padding: 18, background: palette.paper2, borderRadius: 8 }}>
                <div style={{ fontSize: 24, color: palette.blue, fontWeight: 760 }}>{cat}</div>
                <div style={{ fontSize: 24, lineHeight: 1.28 }}>{names}</div>
              </div>
            ))}
          </div>
        </Card>
        <Card style={{ padding: 34 }}>
          <SectionLabel>主要變數與處理</SectionLabel>
          <BulletList size={25} items={[
            '美國名目 GDP、整體市場市值 proxy、AI 公司總市值',
            'AI 公司總營收、AI Funding Heat、AI-BI、AI Contribution',
            'Fundamental Gap 與 AMBPI 綜合指標',
            'TSMC 財務資料以季度平均匯率轉換為 billion USD',
          ]} />
          <div style={{ marginTop: 28, padding: 22, background: '#fff7df', border: '1px solid #ecd68e', borderRadius: 8, fontSize: 24, lineHeight: 1.36 }}>
            注意：樣本納入大型科技公司與 TSMC，因此指標應解讀為 AI-related valuation pressure，而非純 AI 營收估值。
          </div>
        </Card>
      </div>
    </PageShell>
  );
};

const Method: Page = () => {
  const formulas = [
    ['Traditional BI', 'Total Market Cap / GDP', '衡量整體市場相對經濟規模的高低'],
    ['AI-BI', 'AI Total Market Cap / GDP', '衡量 AI 公司市值相對 GDP 的擴張'],
    ['AI Contribution', 'AI Total Market Cap / Total Market Cap', '衡量 AI 公司占整體市場比例'],
    ['Fundamental Gap', 'AI Market Cap Growth - AI Revenue Growth', '衡量市值是否快於營收基本面'],
    ['AMBPI', 'Average of standardized indicators', '綜合 AI 泡沫壓力指標'],
  ];
  return (
    <PageShell page={6} kicker="Methodology" title="由 Buffett Indicator 延伸出 AI 泡沫壓力指標">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {formulas.map(([name, eq, desc]) => (
          <Card key={name} style={{ padding: 28 }}>
            <div style={{ fontSize: 28, color: palette.blue, fontWeight: 800 }}>{name}</div>
            <div style={{ margin: '18px 0', padding: '18px 20px', background: palette.navy, color: palette.text, borderRadius: 8, fontSize: 25, fontFamily: 'ui-monospace, SFMono-Regular, Consolas, monospace' }}>{eq}</div>
            <div style={{ fontSize: 23, lineHeight: 1.34, color: palette.ink }}>{desc}</div>
          </Card>
        ))}
      </div>
    </PageShell>
  );
};

const ResultOne: Page = () => (
  <PageShell page={7} kicker="Finding 1" title="AI-BI 明顯上升，且相對成長幅度高於整體 BI">
    <div style={{ display: 'grid', gridTemplateColumns: '1.25fr .75fr', gap: 34 }}>
      <Card style={{ padding: 26, height: 536 }}>
        <MiniLineChart
          labels={['2020Q1', '2021', '2022', '2023', '2024', '2025Q4']}
          series={[[1.288, 1.62, 1.36, 1.74, 2.12, 2.327], [0.115, 0.18, 0.16, 0.29, 0.54, 0.669]]}
          colors={[palette.muted, palette.blue]}
          yLabels={['High', '', '', 'Low']}
        />
        <div style={{ display: 'flex', gap: 26, justifyContent: 'center', fontSize: 22 }}>
          <span style={{ color: palette.muted }}>Traditional BI</span><span style={{ color: palette.blue }}>AI-BI</span>
        </div>
      </Card>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        <MetricCard label="AI-BI" value="0.115 → 0.669" note="約 11.5% 上升至 66.9%" />
        <MetricCard label="Traditional BI" value="1.288 → 2.327" note="整體市場估值亦同步升高" color={palette.muted} />
        <Card style={{ padding: 24 }}><div style={{ fontSize: 25, lineHeight: 1.36 }}><b>H1 部分支持：</b>長期幅度較大，但逐季比較並非每季皆高於整體市場。</div></Card>
      </div>
    </div>
  </PageShell>
);

const ResultTwo: Page = () => (
  <PageShell page={8} kicker="Finding 2" title="AI 市值占比提高，美股估值愈來愈集中於 AI 企業">
    <div style={{ display: 'grid', gridTemplateColumns: '1.15fr .85fr', gap: 34 }}>
      <Card style={{ padding: 26, height: 548 }}>
        <MiniLineChart labels={['2020Q1', '2021', '2022', '2023Q1', '2024Q4', '2025Q4']} series={[[8.91, 11.2, 12.6, 14.47, 25.72, 28.75]]} colors={[palette.blue]} />
      </Card>
      <Card style={{ padding: 38, background: palette.navy, color: palette.text }}>
        <div style={{ fontSize: 26, color: palette.blue2, fontWeight: 760, marginBottom: 22 }}>主要發現</div>
        <div style={{ fontSize: 76, lineHeight: 1, fontWeight: 820, color: palette.text }}>8.91%</div>
        <div style={{ fontSize: 36, color: palette.soft, margin: '18px 0' }}>to</div>
        <div style={{ fontSize: 76, lineHeight: 1, fontWeight: 820, color: palette.cyan }}>28.75%</div>
        <p style={{ fontSize: 27, lineHeight: 1.42, color: palette.soft, marginTop: 32 }}>
          AI 相關公司已從整體市場的一小部分，成長為接近三成市值的重要組成。
        </p>
        <div style={{ marginTop: 26, fontSize: 25, color: palette.text }}><b>H2 支持</b></div>
      </Card>
    </div>
  </PageShell>
);

const ResultThree: Page = () => (
  <PageShell page={9} kicker="Finding 3" title="市值成長在多個季度領先營收，投資容錯空間下降">
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30 }}>
      <Card style={{ padding: 26, height: 416 }}>
        <MiniLineChart labels={['2020', '2021', '2022', '2023', '2024', '2025']} series={[[100, 178, 164, 290, 520, 640], [100, 132, 158, 188, 222, 248]]} colors={[palette.blue, palette.green]} />
        <div style={{ display: 'flex', gap: 24, justifyContent: 'center', fontSize: 21 }}><span style={{ color: palette.blue }}>Market Cap Index</span><span style={{ color: palette.green }}>Revenue Index</span></div>
      </Card>
      <Card style={{ padding: 26, height: 416 }}>
        <MiniLineChart labels={['2020Q1', '2021', '2022', '2023', '2025Q3', '2025Q4']} series={[[11.93, 17.2, 15.5, 22.8, 37.0, 33.14]]} colors={[palette.gold]} />
        <div style={{ textAlign: 'center', fontSize: 21, color: palette.gold }}>AI P/S Ratio</div>
      </Card>
      <Card style={{ gridColumn: '1 / span 2', padding: 28 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
          <BulletList size={25} items={['Fundamental Gap 在 2023Q1、2024Q2、2025Q2 等季度明顯為正', 'AI P/S 從 11.93 倍上升至 33.14 倍，2025Q3 曾達約 37.00 倍']} />
          <div style={{ fontSize: 25, lineHeight: 1.38, color: palette.ink }}>
            <b>H3 部分支持。</b>市值領先基本面並不必然代表泡沫，但代表市場對未來 AI 成長的期待已被大量 priced in。
          </div>
        </div>
      </Card>
    </div>
  </PageShell>
);

const ResultFour: Page = () => (
  <PageShell page={10} kicker="Finding 4" title="AI Funding Heat 上升，公開與私募市場同步追逐 AI 主題">
    <div style={{ display: 'grid', gridTemplateColumns: '1.1fr .9fr', gap: 34 }}>
      <Card style={{ height: 536 }}>
        <BarChart labels={['2020', '2021', '2022', '2023', '2024', '2025E']} values={[23.6, 47.5, 48.0, 67.2, 109.1, 109.1]} />
      </Card>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        <MetricCard label="Private AI Investment" value="23.6 → 109.1" note="billion USD, 2020 至 2024" />
        <Card style={{ padding: 28 }}><BulletList size={25} items={['2025 年完整資料尚未取得，沿用 2024 年數值作保守估計', 'Funding Heat 為年度 proxy，主要衡量年度資金熱度趨勢']} /></Card>
        <Card style={{ padding: 24, background: palette.navy, color: palette.text }}><div style={{ fontSize: 25, lineHeight: 1.36 }}><b>H4 支持：</b>Funding Heat 上升期間，AMBPI 在 2024 年後明顯提高。</div></Card>
      </div>
    </div>
  </PageShell>
);

const Ambpi: Page = () => (
  <PageShell page={11} kicker="Composite Index" title="AMBPI 顯示 AI 泡沫壓力於 2024 年後明顯升高">
    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr .8fr', gap: 34 }}>
      <Card style={{ padding: 26, height: 540 }}>
        <MiniLineChart labels={['2020', '2021', '2022', '2023', '2024Q2', '2025Q2', '2025Q4']} series={[[-0.55, -0.18, -0.42, 0.22, 1.54, 1.44, 0.81]]} colors={[palette.red]} />
      </Card>
      <Card style={{ padding: 34 }}>
        <SectionLabel>AMBPI 組成</SectionLabel>
        <BulletList size={24} items={['Z(AI-BI)', 'Z(AI Contribution)', 'Z(AI Excess Expansion)', 'Z(AI P/S)', 'Z(Fundamental Gap)', 'Z(AI Funding Heat)']} />
        <div style={{ marginTop: 28, padding: 24, background: palette.paper2, borderRadius: 8, fontSize: 24, lineHeight: 1.38 }}>
          指標不是一路上升，代表市場仍會受到修正、財報與利率環境影響。
        </div>
      </Card>
    </div>
  </PageShell>
);

const HypothesisSummary: Page = () => {
  const rows = [
    ['H1', '部分支持', 'AI-BI 長期成長幅度較大，但逐季不一定皆高於 BI'],
    ['H2', '支持', 'AI Contribution 從 8.91% 上升至 28.75%'],
    ['H3', '部分支持', '多個關鍵季度 Fundamental Gap 為正，AI P/S 明顯上升'],
    ['H4', '支持', 'Funding Heat 上升，AMBPI 在 2024 年後達高點'],
  ];
  return (
    <PageShell page={12} kicker="Hypothesis Test" title="假說檢驗：AI 推升估值壓力，但不等於泡沫已形成">
      <Card style={{ overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '120px 160px 1fr', background: palette.navy, color: palette.text, fontSize: 25, fontWeight: 760 }}>
          {['假說', '結果', '重點說明'].map((h) => <div key={h} style={{ padding: 22 }}>{h}</div>)}
        </div>
        {rows.map((row, i) => (
          <div key={row[0]} style={{ display: 'grid', gridTemplateColumns: '120px 160px 1fr', background: i % 2 ? '#fff' : palette.paper2, fontSize: 25, borderBottom: `1px solid ${palette.line}` }}>
            <div style={{ padding: 22, color: palette.blue, fontWeight: 820 }}>{row[0]}</div>
            <div style={{ padding: 22, fontWeight: 760 }}>{row[1]}</div>
            <div style={{ padding: 22, lineHeight: 1.3 }}>{row[2]}</div>
          </div>
        ))}
      </Card>
      <div style={{ marginTop: 30, padding: 28, background: palette.navy, color: palette.text, borderRadius: 8, fontSize: 31, lineHeight: 1.35 }}>
        總結：AI 確實推升美股估值壓力，但較適合解讀為「泡沫化壓力升高」，不宜直接斷定泡沫已形成。
      </div>
    </PageShell>
  );
};

const Limitations: Page = () => (
  <PageShell page={13} kicker="Limitations" title="研究限制：指標能描述壓力，但無法單獨證明因果">
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
      {[
        ['AI-related companies 不等於純 AI 公司', '大型科技公司並非所有營收都來自 AI，可能高估 AI 市值與基本面。'],
        ['TSMC 與美國 GDP 口徑錯配', '台灣企業納入 AI 市值後再除以美國 GDP，可能高估 AI-BI 絕對水準。'],
        ['大型科技公司營收高度全球化', '以美國 GDP 作為分母，對全球化營收企業可能產生結構性高估。'],
        ['AI Funding Heat 為年度 proxy', '同一年四季套用相同數值，降低季度市場情緒敏感度。'],
        ['描述性分析限制', '未進行嚴格因果識別，因此結論是關聯性而非唯一原因。'],
      ].map(([title, text]) => (
        <Card key={title} style={{ padding: 28 }}>
          <div style={{ fontSize: 28, color: palette.blue, fontWeight: 780, marginBottom: 14 }}>{title}</div>
          <div style={{ fontSize: 24, lineHeight: 1.38 }}>{text}</div>
        </Card>
      ))}
    </div>
  </PageShell>
);

const Conclusion: Page = () => (
  <PageShell page={14} kicker="Conclusion" title="AI 已成為推升美股估值壓力的重要來源">
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 34 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <MetricCard label="AI-BI" value="0.115 → 0.669" note="AI 市值相對 GDP 快速擴張" />
        <MetricCard label="AI Contribution" value="8.91% → 28.75%" note="市場集中度明顯提高" />
        <MetricCard label="AI P/S" value="11.93x → 33.14x" note="估值倍數上升" color={palette.gold} />
        <MetricCard label="Funding Heat" value="23.6 → 109.1" note="billion USD" color={palette.cyan} />
      </div>
      <Card style={{ padding: 38, background: palette.navy, color: palette.text }}>
        <div style={{ fontSize: 28, color: palette.blue2, fontWeight: 760, marginBottom: 20 }}>最終判斷</div>
        <p style={{ fontSize: 30, lineHeight: 1.45, color: palette.soft, margin: 0 }}>
          本研究不直接斷定 AI 泡沫已形成，因為 AI 相關企業仍有實際營收、獲利能力與長期產業需求支撐。
        </p>
        <p style={{ fontSize: 34, lineHeight: 1.36, color: palette.text, marginTop: 34, fontWeight: 760 }}>
          AI 熱潮已使美股出現明顯估值壓力與泡沫化風險；是否真正形成泡沫，取決於未來商業化、獲利成長與資本支出回報。
        </p>
      </Card>
    </div>
  </PageShell>
);

const QandA: Page = () => (
  <div style={slideBase('dark')}>
    <StyleTag />
    <DarkPattern />
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <div className="fade-up" style={{ fontSize: 130, lineHeight: 1, fontWeight: 840 }}>Thank you</div>
      <div className="fade-up" style={{ animationDelay: '.16s', marginTop: 34, fontSize: 44, color: palette.soft }}>歡迎提問</div>
      <div className="fade-up" style={{ animationDelay: '.28s', marginTop: 54, width: 560, height: 3, background: `linear-gradient(90deg, transparent, ${palette.blue2}, transparent)` }} />
    </div>
    <Footer page={15} dark />
  </div>
);

export const meta: SlideMeta = {
  title: 'AI 是否推升美股估值壓力？',
};

export default [
  Cover,
  Motivation,
  ResearchQuestions,
  Literature,
  DataDesign,
  Method,
  ResultOne,
  ResultTwo,
  ResultThree,
  ResultFour,
  Ambpi,
  HypothesisSummary,
  Limitations,
  Conclusion,
  QandA,
] satisfies Page[];
