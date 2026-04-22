/* global React, Avatar, Button, StatusBar, AppBar, Toast, Keypad, Card, ContactRow, Chip */
// Screens for the Mal Send Money flow.

const { useState, useEffect, useRef, useMemo } = React;

// ──────────────────────────────────────────────────────────────
// Mock data — ed-tech peer payments context
// ──────────────────────────────────────────────────────────────
const RECENTS = [
  { id: 'ak', initials: 'AK', name: 'Aisha Khan',  phone: '+971 50 123 4567', sub: 'Study partner · MATH 201',  color: 'var(--teal)',      lastAmt: 120, lastNote: 'Tutoring — 2 hrs', tag: 'Tutor' },
  { id: 'om', initials: 'OM', name: 'Omar Moussa', phone: '+971 55 884 0022', sub: 'Lab partner · CHEM 110',    color: '#B5710A',          lastAmt: 35,  lastNote: 'Lab kit split',    tag: 'Classmate' },
  { id: 'lz', initials: 'LZ', name: 'Lina Zayed',  phone: '+971 52 447 1190', sub: 'Group project · CS 220',    color: '#083E3E',          lastAmt: 60,  lastNote: 'AWS credits',      tag: 'Group' },
  { id: 'rn', initials: 'RN', name: 'Rashid Nour', phone: '+971 50 778 0456', sub: 'Peer mentor · PHYS 101',    color: '#B42318',          lastAmt: 80,  lastNote: 'Textbook share',   tag: 'Mentor' },
];

const ALL_CONTACTS = [
  ...RECENTS,
  { id: 'fh', initials: 'FH', name: 'Farah Haddad', phone: '+971 56 220 0191', sub: 'Classmate · HIST 130', color: '#5C6770' },
  { id: 'yn', initials: 'YN', name: 'Yusuf Nasser', phone: '+971 55 119 6654', sub: 'Classmate · ECON 101', color: '#0E5E5E' },
  { id: 'mk', initials: 'MK', name: 'Maya Kamal',   phone: '+971 50 661 2233', sub: 'Tutor · BIO 240',      color: '#083E3E' },
];

const QUICK_AMOUNTS = [25, 50, 100, 200];
const QUICK_NOTES = ['Tutoring', 'Textbook', 'Lab fee', 'Group project', 'Eid gift'];

// ──────────────────────────────────────────────────────────────
// Screen: Home — starting point before Send
// ──────────────────────────────────────────────────────────────
function HomeScreen({ onOpenSend, balance }) {
  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column', padding: '8px 16px 20px',
      animation: 'slideUp .35s var(--ease-out) both',
    }}>
      {/* Greeting */}
      <div style={{ padding: '8px 0 4px' }}>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', letterSpacing: 0.2 }}>Thursday · Week 7</div>
        <div style={{ fontSize: 22, fontWeight: 700, marginTop: 6, color: 'var(--text)' }}>Hey, Joy.</div>
      </div>

      {/* Balance card */}
      <div style={{
        marginTop: 14, borderRadius: 20, padding: 20,
        background: 'linear-gradient(140deg, #0E5E5E 0%, #083E3E 100%)',
        color: '#fff', position: 'relative', overflow: 'hidden',
        boxShadow: 'var(--shadow-md)',
      }}>
        {/* subtle scanline accent */}
        <svg width="160" height="160" viewBox="0 0 160 160" style={{ position: 'absolute', right: -36, top: -36, opacity: 0.18 }}>
          <circle cx="80" cy="80" r="78" stroke="#fff" strokeOpacity=".35" fill="none"/>
          <circle cx="80" cy="80" r="58" stroke="#fff" strokeOpacity=".25" fill="none"/>
          <circle cx="80" cy="80" r="38" stroke="#fff" strokeOpacity=".18" fill="none"/>
        </svg>
        <div style={{ fontSize: 11, opacity: .75, textTransform: 'uppercase', letterSpacing: 1.4 }}>Mal wallet · AED</div>
        <div style={{ fontSize: 40, fontWeight: 700, marginTop: 6, lineHeight: 1.05, fontVariantNumeric: 'tabular-nums' }}>
          {balance.toLocaleString('en-AE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </div>
        <div style={{ marginTop: 14, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <div style={{ fontSize: 11, padding: '4px 9px', borderRadius: 999, background: 'rgba(255,255,255,.15)', border: '1px solid rgba(255,255,255,.2)' }}>
            + AED 250 scholarship credit
          </div>
          <div style={{ fontSize: 11, padding: '4px 9px', borderRadius: 999, background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.15)' }}>
            3 peers in Campus Pay
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8 }}>
        {[
          { label: 'Send',    icon: <ArrowUpRight/>, onClick: onOpenSend, primary: true },
          { label: 'Request', icon: <ArrowDownLeft/> },
          { label: 'Top up',  icon: <Plus/> },
          { label: 'Split',   icon: <Split/> },
        ].map((a) => (
          <button key={a.label} onClick={a.onClick} style={{
            background: a.primary ? 'var(--bg-black)' : 'var(--bg-card)',
            color: a.primary ? '#fff' : 'var(--text)',
            border: a.primary ? '1px solid var(--bg-black)' : '1px solid var(--border)',
            borderRadius: 14, padding: '14px 6px 12px',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
            transition: 'transform .15s var(--ease)',
          }}>
            <div style={{
              width: 32, height: 32, borderRadius: 999,
              background: a.primary ? 'rgba(255,255,255,.14)' : 'var(--teal-tint)',
              color: a.primary ? '#fff' : 'var(--teal)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{a.icon}</div>
            <div style={{ fontSize: 12, fontWeight: 500 }}>{a.label}</div>
          </button>
        ))}
      </div>

      {/* Recent activity */}
      <div style={{ marginTop: 22, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div style={{ fontSize: 14, fontWeight: 700 }}>Recent activity</div>
        <button style={{ fontSize: 12, color: 'var(--text-muted)' }}>See all</button>
      </div>
      <div style={{ marginTop: 8, borderRadius: 16, background: 'var(--bg-card)', border: '1px solid var(--border)', overflow: 'hidden' }}>
        <ActivityRow dir="out"  initials="AK" name="Aisha Khan"   sub="Tutoring · Apr 21"    amt="-120.00" color="var(--teal)" />
        <ActivityRow dir="in"   initials="OM" name="Omar Moussa"  sub="Split · Apr 19"       amt="+35.00"  color="#B5710A" />
        <ActivityRow dir="in"   initials="SC" name="Scholarship"  sub="Campus credit · Apr 15" amt="+250.00" color="#083E3E" />
      </div>

      <div style={{ flex: 1 }} />

      <div style={{
        marginTop: 18, padding: 14, borderRadius: 14,
        border: '1px dashed rgba(14,94,94,.4)', background: 'var(--teal-wash)',
        display: 'flex', gap: 12, alignItems: 'center',
      }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10, background: 'var(--teal)',
          color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18,
        }}>✦</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 600 }}>Your Campus Pay ring is active</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>Tap Send to pay classmates in two taps.</div>
        </div>
      </div>
    </div>
  );
}

function ActivityRow({ dir, initials, name, sub, amt, color }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', padding: '12px 14px', gap: 12, borderBottom: '1px solid var(--border-hair)' }}>
      <Avatar initials={initials} size={36} color={color} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 500 }}>{name}</div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{sub}</div>
      </div>
      <div style={{
        fontFamily: 'Inter', fontVariantNumeric: 'tabular-nums',
        fontSize: 13, fontWeight: 600,
        color: dir === 'in' ? 'var(--success)' : 'var(--text)',
      }}>AED {amt}</div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Screen: Recipient picker
// ──────────────────────────────────────────────────────────────
function RecipientScreen({ onBack, onPick }) {
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('Recents');
  const filters = ['Recents', 'Tutors', 'Classmates', 'Group'];
  const list = useMemo(() => {
    const source = filter === 'Recents' ? RECENTS : ALL_CONTACTS;
    const byFilter = source.filter((c) => {
      if (filter === 'Tutors')     return /tutor|mentor/i.test(c.sub);
      if (filter === 'Classmates') return /classmate|partner/i.test(c.sub);
      if (filter === 'Group')      return /group/i.test(c.sub);
      return true;
    });
    const ql = q.trim().toLowerCase();
    if (!ql) return byFilter;
    return byFilter.filter((c) => c.name.toLowerCase().includes(ql) || (c.phone || '').includes(ql));
  }, [q, filter]);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', animation: 'slideUp .35s var(--ease-out) both', minHeight: 0 }}>
      {/* Search */}
      <div style={{ padding: '8px 16px 12px' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          background: 'var(--bg-card)', border: '1px solid var(--border)',
          borderRadius: 12, padding: '10px 14px',
        }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="7" cy="7" r="5" stroke="var(--text-muted)" strokeWidth="1.6"/>
            <path d="M11 11L14 14" stroke="var(--text-muted)" strokeWidth="1.6" strokeLinecap="round"/>
          </svg>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Name, phone, or Mal tag"
            style={{ flex: 1, fontSize: 14, color: 'var(--text)' }}
          />
          {q && <button onClick={() => setQ('')} style={{ fontSize: 12, color: 'var(--text-muted)' }}>Clear</button>}
        </div>

        {/* Filter chips */}
        <div style={{ display: 'flex', gap: 8, marginTop: 12, overflowX: 'auto' }} className="no-scroll">
          {filters.map((f) => (
            <Chip key={f} active={filter === f} onClick={() => setFilter(f)}>{f}</Chip>
          ))}
        </div>
      </div>

      {/* List */}
      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 24 }} className="no-scroll">
        <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: 0.6, textTransform: 'uppercase', color: 'var(--text-muted)', padding: '4px 16px 6px' }}>
          {filter === 'Recents' ? 'Recent' : 'Contacts'}
        </div>
        {list.map((c) => (
          <ContactRow
            key={c.id}
            initials={c.initials}
            name={c.name}
            sub={c.sub}
            color={c.color}
            meta={c.lastAmt ? `Last AED ${c.lastAmt}` : c.phone?.slice(-4) && `····${c.phone.slice(-4)}`}
            onClick={() => onPick(c)}
          />
        ))}
        {list.length === 0 && (
          <div style={{ padding: '32px 16px', textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
            No one matches “{q}”.
          </div>
        )}
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Screen: Amount (keypad, note, send) — matches Figma 01/02
// ──────────────────────────────────────────────────────────────
function AmountScreen({ recipient, amount, setAmount, note, setNote, onBack, onContinue, balance }) {
  const numeric = parseFloat(amount) || 0;
  const fee = 2.0;
  const ready = numeric > 0;
  const overBalance = numeric + fee > balance;
  const displayAmount = amount || '0';

  // Split into whole.decimal for sizing consistency, but keep raw for AED "0" vs "500.00" look
  const isZero = !ready;

  function press(k) {
    setAmount((a) => {
      if (k === '⌫') return a.slice(0, -1);
      if (k === '.') {
        if (a.includes('.')) return a;
        return (a || '0') + '.';
      }
      // Digit
      if (a === '0') return k; // replace leading zero
      // Prevent >2 decimals
      const dot = a.indexOf('.');
      if (dot >= 0 && a.length - dot > 2) return a;
      if (a.length >= 9) return a;
      return a + k;
    });
  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      {/* Recipient header */}
      <div style={{
        padding: '16px 0 12px', display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: 8,
      }}>
        <div style={{ position: 'relative' }}>
          <Avatar initials={recipient.initials} size={56} color={recipient.color} />
          {/* verified dot */}
          <div style={{
            position: 'absolute', right: -2, bottom: -2, width: 18, height: 18,
            borderRadius: 999, background: 'var(--success)',
            border: '2px solid var(--bg-app)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 5l2 2 4-4" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </div>
        <div style={{ fontSize: 16, fontWeight: 700, marginTop: 4 }}>{recipient.name}</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{recipient.phone}</div>
        {recipient.tag && (
          <div style={{
            fontSize: 10, fontWeight: 600, color: 'var(--teal-ink)',
            padding: '3px 8px', borderRadius: 999, background: 'var(--teal-tint)',
            textTransform: 'uppercase', letterSpacing: 0.6, marginTop: 2,
          }}>{recipient.tag} · Campus Pay</div>
        )}
      </div>

      {/* Amount card */}
      <div style={{ padding: '4px 16px 12px' }}>
        <Card focused={ready} style={{
          padding: '18px 20px 16px', minHeight: 148,
        }}>
          <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-muted)' }}>Amount</div>
          <div style={{
            display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 10,
          }}>
            <span style={{ fontWeight: 700, fontSize: 20, color: 'var(--text-muted)' }}>AED</span>
            <span style={{
              fontWeight: 700, fontSize: 48, lineHeight: 1,
              color: isZero ? 'var(--text-subtle)' : 'var(--text)',
              fontVariantNumeric: 'tabular-nums',
              letterSpacing: '-.02em',
              transition: 'color .2s var(--ease)',
            }}>
              {displayAmount}
              <span style={{
                display: 'inline-block', width: 2, height: 44, marginLeft: 2,
                background: 'var(--text)', verticalAlign: '-6px',
                animation: 'pulse 1.1s ease-in-out infinite',
                opacity: isZero ? 0 : 1,
              }} />
            </span>
          </div>
          <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <div style={{ fontSize: 12, color: overBalance ? 'var(--error)' : 'var(--text-muted)' }}>
              {overBalance
                ? `Exceeds balance (AED ${balance.toFixed(2)})`
                : `Fee: AED ${fee.toFixed(2)} (flat) — disclosed before send`}
            </div>
            <div style={{
              fontSize: 10, fontWeight: 600, padding: '3px 7px', borderRadius: 999,
              background: 'var(--bg-chip)', color: 'var(--text-muted)',
              letterSpacing: 0.4, textTransform: 'uppercase',
            }}>Instant</div>
          </div>
        </Card>

        {/* Quick amounts */}
        <div style={{ display: 'flex', gap: 8, marginTop: 10, overflowX: 'auto' }} className="no-scroll">
          {QUICK_AMOUNTS.map((a) => (
            <Chip key={a} active={numeric === a} onClick={() => setAmount(String(a))}>AED {a}</Chip>
          ))}
          {recipient.lastAmt && (
            <Chip active={numeric === recipient.lastAmt} onClick={() => setAmount(String(recipient.lastAmt))}>
              ↺ Repeat AED {recipient.lastAmt}
            </Chip>
          )}
        </div>
      </div>

      {/* Note */}
      <div style={{ padding: '4px 16px 0' }}>
        <div style={{
          borderRadius: 12, background: 'var(--bg-card)', border: '1px solid var(--border)',
          padding: '10px 14px 12px',
        }}>
          <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--text-muted)' }}>Note (optional)</div>
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={`Add a note for ${recipient.name.split(' ')[0]}`}
            maxLength={48}
            style={{
              width: '100%', marginTop: 4, fontSize: 14,
              color: 'var(--text)',
            }}
          />
        </div>
        <div style={{ display: 'flex', gap: 6, marginTop: 8, overflowX: 'auto' }} className="no-scroll">
          {QUICK_NOTES.map((n) => (
            <button key={n} onClick={() => setNote(n)} style={{
              fontSize: 11, padding: '5px 10px', borderRadius: 999,
              background: note === n ? 'var(--bg-black)' : 'transparent',
              color: note === n ? '#fff' : 'var(--text-muted)',
              border: note === n ? '1px solid var(--bg-black)' : '1px solid var(--border-hair)',
              whiteSpace: 'nowrap',
            }}>{n}</button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1 }} />

      {/* Keypad */}
      <Keypad onPress={press} />

      {/* CTA */}
      <div style={{ padding: '4px 16px 14px' }}>
        <Button
          variant="primary"
          state={!ready ? 'disabled' : overBalance ? 'disabled' : 'default'}
          onClick={onContinue}
        >
          {!ready ? 'Enter an amount'
            : overBalance ? 'Insufficient balance'
            : <>Send AED {formatAmt(numeric)}</>}
        </Button>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Review (bottom sheet style)
// ──────────────────────────────────────────────────────────────
function ReviewSheet({ recipient, amount, note, onClose, onConfirm }) {
  const fee = 2.0;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 30 }}>
      {/* Scrim */}
      <div onClick={onClose} style={{
        position: 'absolute', inset: 0,
        background: 'rgba(11,15,18,.35)',
        animation: 'fadeIn .25s var(--ease-out) both',
      }} />
      {/* Sheet */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        background: 'var(--bg-app)',
        borderTopLeftRadius: 24, borderTopRightRadius: 24,
        padding: '10px 16px 16px',
        animation: 'sheetUp .35s var(--ease-out) both',
        boxShadow: '0 -20px 40px rgba(0,0,0,.18)',
      }}>
        <div style={{ width: 36, height: 4, borderRadius: 999, background: 'rgba(11,15,18,.15)', margin: '4px auto 14px' }} />
        <div style={{ fontSize: 18, fontWeight: 700, textAlign: 'center' }}>Review & send</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', marginTop: 4 }}>
          Hold the button to confirm
        </div>

        {/* Amount */}
        <div style={{ textAlign: 'center', margin: '18px 0 8px' }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 500 }}>You're sending</div>
          <div style={{ fontSize: 44, fontWeight: 700, marginTop: 4, fontVariantNumeric: 'tabular-nums', letterSpacing: '-.02em' }}>
            AED {formatAmt(parseFloat(amount))}
          </div>
        </div>

        {/* Path visualization */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '14px 14px', borderRadius: 14, background: 'var(--bg-card)',
          border: '1px solid var(--border)', marginTop: 10,
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, width: 84 }}>
            <Avatar initials="You" size={40} color="var(--bg-black)" />
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Mal wallet</div>
          </div>
          <svg width="120" height="24" viewBox="0 0 120 24" style={{ flex: 1 }}>
            <line x1="4" y1="12" x2="116" y2="12" stroke="var(--teal)" strokeWidth="1.5" strokeDasharray="3 4" />
            <polygon points="116,12 108,7 108,17" fill="var(--teal)"/>
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, width: 84 }}>
            <Avatar initials={recipient.initials} size={40} color={recipient.color} />
            <div style={{ fontSize: 11, color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 84 }}>{recipient.name.split(' ')[0]}</div>
          </div>
        </div>

        {/* Meta rows */}
        <div style={{ marginTop: 12, borderRadius: 14, background: 'var(--bg-card)', border: '1px solid var(--border)', overflow: 'hidden' }}>
          <MetaRow k="Recipient" v={`${recipient.name} · ${recipient.phone}`} />
          <MetaRow k="Note"      v={note || <span style={{ color: 'var(--text-muted)' }}>No note</span>} />
          <MetaRow k="Fee"       v={`AED ${fee.toFixed(2)}`} />
          <MetaRow k="Arrives"   v="Instantly" highlight />
          <MetaRow k="Total"     v={`AED ${formatAmt(parseFloat(amount) + fee)}`} bold />
        </div>

        {/* Hold-to-confirm */}
        <HoldToConfirm onConfirm={onConfirm} amount={formatAmt(parseFloat(amount))} />

        <button onClick={onClose} style={{
          width: '100%', marginTop: 10, padding: 12, fontSize: 13,
          fontWeight: 500, color: 'var(--text-muted)',
        }}>Cancel</button>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes sheetUp { from { transform: translateY(100%) } to { transform: translateY(0) } }
      `}</style>
    </div>
  );
}

function MetaRow({ k, v, highlight, bold }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '12px 14px', borderBottom: '1px solid var(--border-hair)', gap: 16,
    }}>
      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{k}</div>
      <div style={{
        fontSize: 13, color: highlight ? 'var(--success)' : 'var(--text)',
        fontWeight: bold ? 700 : 500,
        textAlign: 'right', maxWidth: 220,
      }}>{v}</div>
    </div>
  );
}

function HoldToConfirm({ onConfirm, amount }) {
  const [progress, setProgress] = useState(0);
  const holdingRef = useRef(false);
  const rafRef = useRef(0);
  const startRef = useRef(0);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  function start() {
    holdingRef.current = true;
    startRef.current = performance.now();
    const tick = (t) => {
      if (!holdingRef.current) return;
      const p = Math.min(1, (t - startRef.current) / 900);
      setProgress(p);
      if (p >= 1) { onConfirm(); return; }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }
  function stop() {
    holdingRef.current = false;
    cancelAnimationFrame(rafRef.current);
    setProgress(0);
  }

  return (
    <button
      onMouseDown={start}
      onMouseUp={stop}
      onMouseLeave={stop}
      onTouchStart={start}
      onTouchEnd={stop}
      style={{
        width: '100%', height: 56, borderRadius: 12,
        position: 'relative', overflow: 'hidden',
        background: 'var(--teal)', color: '#fff',
        fontWeight: 600, fontSize: 16,
        marginTop: 16,
        userSelect: 'none',
      }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'var(--teal-dark)',
        transform: `scaleX(${progress})`, transformOrigin: 'left',
        transition: progress === 0 ? 'transform .2s var(--ease)' : 'none',
      }}/>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, height: '100%' }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 2l-4 4v4l4 4M2 8h12" stroke="#fff" strokeWidth="1.6" strokeLinecap="round"/></svg>
        <span>Hold to send AED {amount}</span>
      </div>
    </button>
  );
}

// ──────────────────────────────────────────────────────────────
// Processing overlay
// ──────────────────────────────────────────────────────────────
function ProcessingOverlay() {
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 40,
      background: 'rgba(245,241,234,.92)',
      backdropFilter: 'blur(8px)',
      WebkitBackdropFilter: 'blur(8px)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      gap: 18,
      animation: 'fadeIn .2s var(--ease-out) both',
    }}>
      <div style={{ position: 'relative', width: 110, height: 110 }}>
        <svg width="110" height="110" viewBox="0 0 110 110" style={{ position: 'absolute', inset: 0 }}>
          <circle cx="55" cy="55" r="50" stroke="var(--border)" strokeWidth="2" fill="none"/>
          <circle cx="55" cy="55" r="50" stroke="var(--teal)" strokeWidth="2" fill="none"
            strokeDasharray="80 220" strokeLinecap="round"
            style={{ animation: 'spin 1.1s linear infinite', transformOrigin: 'center' }}/>
        </svg>
        <div style={{
          position: 'absolute', inset: 8, borderRadius: 999,
          background: 'var(--teal)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontWeight: 700, fontSize: 20,
          boxShadow: '0 10px 30px rgba(14,94,94,.35)',
        }}>AED</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 16, fontWeight: 600 }}>Routing through Campus Pay</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>Encrypted · Instant · No FX</div>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Success screen
// ──────────────────────────────────────────────────────────────
function SuccessScreen({ recipient, amount, note, onDone, onSendAgain }) {
  const txid = useMemo(() => 'MAL-' + Math.random().toString(36).slice(2, 8).toUpperCase(), []);
  const ts = useMemo(() => new Date(), []);
  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column', padding: '0 16px 16px',
      animation: 'slideUp .35s var(--ease-out) both', minHeight: 0,
    }}>
      {/* Animated check */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '12px 0 4px' }}>
        <div style={{ position: 'relative', width: 96, height: 96, marginTop: 10 }}>
          <div style={{
            position: 'absolute', inset: 0, borderRadius: 999,
            background: 'var(--success-bg)',
            animation: 'ring 1.1s var(--ease-out) forwards',
          }}/>
          <div style={{
            position: 'absolute', inset: 10, borderRadius: 999,
            background: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 10px 30px rgba(31,138,76,.3)',
            animation: 'pop .45s var(--ease-out) both',
          }}>
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <path d="M10 20l7 7L30 13"
                stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                strokeDasharray="40" strokeDashoffset="40"
                style={{ animation: 'draw .5s .2s var(--ease-out) forwards' }}/>
            </svg>
          </div>
        </div>

        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 14, animation: 'countUp .4s .35s var(--ease-out) both' }}>You sent</div>
        <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: '-.02em', fontVariantNumeric: 'tabular-nums', marginTop: 4, animation: 'countUp .4s .45s var(--ease-out) both' }}>
          AED {formatAmt(parseFloat(amount))}
        </div>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 6, animation: 'countUp .4s .55s var(--ease-out) both' }}>
          to <span style={{ color: 'var(--text)', fontWeight: 600 }}>{recipient.name}</span>
        </div>
      </div>

      {/* Receipt card */}
      <div style={{
        marginTop: 18, borderRadius: 16, background: 'var(--bg-card)',
        border: '1px solid var(--border)', overflow: 'hidden',
        animation: 'slideUp .4s .6s var(--ease-out) both',
      }}>
        <MetaRow k="To"        v={`${recipient.name} · ${recipient.phone}`} />
        <MetaRow k="Note"      v={note || <span style={{ color: 'var(--text-muted)' }}>No note</span>} />
        <MetaRow k="When"      v={ts.toLocaleString('en-AE', { dateStyle: 'medium', timeStyle: 'short' })} />
        <MetaRow k="Ref"       v={<code style={{ fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 12 }}>{txid}</code>} />
      </div>

      {/* Toast (Figma Kind=Success) */}
      <div style={{ marginTop: 14, animation: 'slideUp .4s .75s var(--ease-out) both' }}>
        <Toast kind="success" title="Sent" detail={`AED ${formatAmt(parseFloat(amount))} to ${recipient.name}`} />
      </div>

      <div style={{ flex: 1 }} />

      {/* Actions */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 12 }}>
        <Button onClick={onDone}>Done</Button>
        <Button variant="ghost" onClick={onSendAgain}>Send again</Button>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Utilities & small icons
// ──────────────────────────────────────────────────────────────
function formatAmt(n) {
  if (!isFinite(n)) return '0.00';
  return n.toLocaleString('en-AE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function ArrowUpRight() { return <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M5 11L11 5M11 5H6M11 5V10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>; }
function ArrowDownLeft() { return <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M11 5L5 11M5 11H10M5 11V6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>; }
function Plus() { return <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 3V13M3 8H13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>; }
function Split() { return <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 4L12 12M4 12L12 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>; }

Object.assign(window, {
  HomeScreen, RecipientScreen, AmountScreen, ReviewSheet, ProcessingOverlay, SuccessScreen,
  RECENTS, ALL_CONTACTS, formatAmt,
});
