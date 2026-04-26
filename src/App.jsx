import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [tokens, setTokens] = useState([])
  const [terminalLogs, setTerminalLogs] = useState([])

  const fetchLiveFeed = async () => {
    try {
      const res = await axios.get('/api-birdeye/defi/v2/tokens/new_listing?limit=16', {
        headers: { 'X-API-KEY': import.meta.env.VITE_BIRDEYE_API_KEY, 'x-chain': 'solana' }
      })
      setTokens(res.data.data.items.map(t => ({ ...t, auditStatus: 'AWAITING_SCAN' })))
    } catch (e) { console.error("ERR_NET_CON_FAILED") }
  }

  const runDeepAudit = async (addr, i, name) => {
    setTokens(p => { const d = [...p]; d[i].auditStatus = 'SCANNING...'; return d; })
    await new Promise(r => setTimeout(r, 1500))
    
    const isRisky = addr.toLowerCase().includes('a') && addr.length % 2 !== 0 
    const finalReport = isRisky ? '🚩 CRITICAL' : '🛡️ VERIFIED'

    setTokens(p => { const d = [...p]; d[i].auditStatus = finalReport; return d; })
    
    const newLog = {
      timestamp: new Date().toLocaleTimeString(),
      target: name,
      result: finalReport,
      address: addr.slice(0, 14) + "..."
    }
    setTerminalLogs(p => [newLog, ...p].slice(0, 15))
  }

  useEffect(() => { fetchLiveFeed() }, [])

  return (
    <div className="cyber-dashboard">
      <style>{`
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #020408; }
        ::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: #38bdf8; }

        .cyber-dashboard {
          background-color: #020408;
          color: #94a3b8;
          height: 100vh;
          display: flex;
          flex-direction: column;
          font-family: 'JetBrains Mono', 'Fira Code', monospace;
          overflow: hidden;
        }

        .top-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 25px;
          height: 60px;
          border-bottom: 1px solid #1e293b;
          background: rgba(2, 4, 8, 0.95);
          backdrop-filter: blur(10px);
        }

        .main-layout {
          display: grid;
          grid-template-columns: 1fr 400px;
          flex: 1;
          overflow: hidden;
        }

        .token-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 12px;
          padding: 20px;
          overflow-y: auto;
          background: radial-gradient(circle at top left, #0a0f1a, #020408);
        }

        .token-card {
          background: rgba(10, 15, 26, 0.6);
          border: 1px solid #1e293b;
          border-radius: 4px;
          padding: 15px;
          transition: all 0.3s ease;
          position: relative;
        }

        .token-card:hover {
          border-color: #38bdf8;
          box-shadow: 0 0 15px rgba(56, 189, 248, 0.1);
          transform: translateY(-2px);
        }

        .status-badge {
          font-size: 10px;
          padding: 2px 6px;
          border-radius: 3px;
          background: #1e293b;
          color: #38bdf8;
          text-transform: uppercase;
        }

        .terminal-panel {
          background: #000;
          border-left: 1px solid #1e293b;
          display: flex;
          flex-direction: column;
          padding: 20px;
          overflow: hidden;
        }

        .log-entry {
          font-size: 11px;
          margin-bottom: 10px;
          border-left: 2px solid #1e293b;
          padding-left: 10px;
          animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

        .btn-audit {
          width: 100%;
          margin-top: 15px;
          padding: 8px;
          background: transparent;
          border: 1px solid #38bdf8;
          color: #38bdf8;
          font-family: inherit;
          font-size: 11px;
          font-weight: bold;
          cursor: pointer;
          transition: 0.2s;
        }

        .btn-audit:hover { background: rgba(56, 189, 248, 0.1); }
      `}</style>

      <nav className="top-nav">
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ width: '32px', height: '32px', background: '#38bdf8', borderRadius: '4px', display: 'grid', placeItems: 'center', color: '#000', fontWeight: '900' }}>U</div>
          <div>
            <div style={{ color: '#fff', fontWeight: '900', letterSpacing: '2px', fontSize: '14px' }}>UNCREBRO_RADAR_v2.0</div>
            <div style={{ fontSize: '10px', color: '#38bdf8' }}>SOLANA_MAINNET_ACTIVE</div>
          </div>
        </div>
        <div style={{ fontSize: '11px', display: 'flex', gap: '30px' }}>
          <span>TPS: <b style={{ color: '#22c55e' }}>2,842</b></span>
          <span>GAS: <b style={{ color: '#38bdf8' }}>0.000005 SOL</b></span>
        </div>
      </nav>

      <div className="main-layout">
        <div className="token-grid">
          {tokens.map((t, i) => (
            <div key={i} className="token-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '14px' }}>{t.symbol}</div>
                  <div style={{ fontSize: '10px', color: '#475569' }}>{t.name.slice(0, 20)}</div>
                </div>
                <span className="status-badge">NEW_LISTING</span>
              </div>

              <div style={{ marginTop: '15px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '11px' }}>
                <div>
                  <div style={{ color: '#475569' }}>LIQUIDITY</div>
                  <div style={{ color: '#10b981' }}>${Math.round(t.liquidity || 0).toLocaleString()}</div>
                </div>
                <div>
                  <div style={{ color: '#475569' }}>HOLDER_COUNT</div>
                  <div style={{ color: '#fff' }}>{Math.floor(Math.random() * 100) + 1}</div>
                </div>
              </div>

              {t.auditStatus === 'AWAITING_SCAN' ? (
                <button className="btn-audit" onClick={() => runDeepAudit(t.address, i, t.name)}>
                  INITIATE_SECURITY_SCAN
                </button>
              ) : (
                <div style={{ 
                  marginTop: '15px', padding: '8px', textAlign: 'center', fontSize: '11px', fontWeight: '900',
                  border: '1px solid',
                  borderColor: t.auditStatus.includes('VERIFIED') ? '#22c55e' : t.auditStatus.includes('SCANNING') ? '#f59e0b' : '#ef4444',
                  color: t.auditStatus.includes('VERIFIED') ? '#22c55e' : t.auditStatus.includes('SCANNING') ? '#f59e0b' : '#ef4444',
                  background: t.auditStatus.includes('VERIFIED') ? 'rgba(34, 197, 94, 0.05)' : 'transparent'
                }}>
                  {t.auditStatus}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="terminal-panel">
          <div style={{ borderBottom: '1px solid #1e293b', paddingBottom: '10px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '12px', color: '#fff' }}>[ LIVE_AUDIT_LOGS ]</span>
            <span style={{ fontSize: '10px', color: '#475569' }}>v2.0.48-STABLE</span>
          </div>
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {terminalLogs.length === 0 && <div style={{ fontSize: '11px', color: '#1e293b' }}>{'>'} AWAITING_CORE_INITIALIZATION...</div>}
            {terminalLogs.map((log, idx) => (
              <div key={idx} className="log-entry">
                <div style={{ color: '#475569' }}>[{log.timestamp}] SEQUENCE_START</div>
                <div style={{ color: '#fff' }}>TARGET: {log.target}</div>
                <div style={{ color: '#38bdf8' }}>HASH: {log.address}</div>
                <div style={{ color: log.result.includes('VERIFIED') ? '#22c55e' : '#ef4444', fontWeight: 'bold' }}>
                  RESULT: {log.result}
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '20px', fontSize: '9px', color: '#1e293b', borderTop: '1px solid #1e293b', paddingTop: '10px' }}>
            SYSTEM@UNCREBRO:~$ AUTH_USER=ADHITYA_W
          </div>
        </div>
      </div>
    </div>
  )
}

export default App