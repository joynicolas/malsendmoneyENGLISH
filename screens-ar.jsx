/* global React, Avatar, Button, AppBar, Toast, Keypad, Card, ContactRow, Chip */
// Arabic (RTL) screens for Mal send-money — adapted from screens.jsx

const { useState, useEffect, useRef, useMemo } = React;

// Arabic digit helpers
const AR_DIGITS = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
function toArDigits(s) {
  return String(s).replace(/[0-9]/g, (d) => AR_DIGITS[+d]);
}
function formatAmtAr(n) {
  if (!isFinite(n)) return toArDigits('0.00');
  const s = n.toLocaleString('en-AE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return toArDigits(s);
}

const RECENTS_AR = [
  { id: 'ak', initials: 'ع.خ', name: 'عائشة خان',  phone: '+٩٧١ ٥٠ ١٢٣ ٤٥٦٧', sub: 'شريكة دراسة · رياضيات ٢٠١', color: 'var(--teal)', lastAmt: 120, tag: 'مدرّسة' },
  { id: 'om', initials: 'ع.م', name: 'عمر موسى',  phone: '+٩٧١ ٥٥ ٨٨٤ ٠٠٢٢', sub: 'شريك مختبر · كيمياء ١١٠',   color: '#B5710A',     lastAmt: 35,  tag: 'زميل' },
  { id: 'lz', initials: 'ل.ز', name: 'لينا زايد',  phone: '+٩٧١ ٥٢ ٤٤٧ ١١٩٠', sub: 'مشروع جماعي · حاسوب ٢٢٠',  color: '#083E3E',     lastAmt: 60,  tag: 'مجموعة' },
  { id: 'rn', initials: 'ر.ن', name: 'راشد نور',  phone: '+٩٧١ ٥٠ ٧٧٨ ٠٤٥٦', sub: 'مرشد أقران · فيزياء ١٠١', color: '#B42318',     lastAmt: 80,  tag: 'مرشد' },
];

const QUICK_AMOUNTS_AR = [25, 50, 100, 200];
const QUICK_NOTES_AR = ['دروس خصوصية', 'كتب', 'رسوم مختبر', 'مشروع', 'هدية عيد'];

// ────── Home ──────
function HomeScreenAr({ onOpenSend, balance }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '8px 16px 20px',
      animation: 'slideUp .35s var(--ease-out) both' }}>
      <div style={{ padding: '8px 0 4px' }}>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>الخميس · الأسبوع ٧</div>
        <div style={{ fontSize: 22, fontWeight: 700, marginTop: 6 }}>مرحبًا، جوي.</div>
      </div>
      <div style={{ marginTop: 14, borderRadius: 20, padding: 20,
        background: 'linear-gradient(220deg, #0E5E5E 0%, #083E3E 100%)',
        color: '#fff', position: 'relative', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
        <svg width="160" height="160" viewBox="0 0 160 160" style={{ position: 'absolute', left: -36, top: -36, opacity: 0.18 }}>
          <circle cx="80" cy="80" r="78" stroke="#fff" strokeOpacity=".35" fill="none"/>
          <circle cx="80" cy="80" r="58" stroke="#fff" strokeOpacity=".25" fill="none"/>
          <circle cx="80" cy="80" r="38" stroke="#fff" strokeOpacity=".18" fill="none"/>
        </svg>
        <div style={{ fontSize: 11, opacity: .75, letterSpacing: 1 }}>محفظة مال · د.إ</div>
        <div style={{ fontSize: 40, fontWeight: 700, marginTop: 6, lineHeight: 1.05, direction: 'ltr', textAlign: 'right' }}>
          {formatAmtAr(balance)}
        </div>
        <div style={{ marginTop: 14, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <div style={{ fontSize: 11, padding: '4px 9px', borderRadius: 999, background: 'rgba(255,255,255,.15)', border: '1px solid rgba(255,255,255,.2)' }}>
            + {toArDigits('250')} د.إ منحة دراسية
          </div>
          <div style={{ fontSize: 11, padding: '4px 9px', borderRadius: 999, background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.15)' }}>
            {toArDigits('3')} زملاء في Campus Pay
          </div>
        </div>
      </div>

      <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8 }}>
        {[
          { label: 'إرسال', icon: '↗', onClick: onOpenSend, primary: true },
          { label: 'طلب',   icon: '↙' },
          { label: 'شحن',   icon: '+' },
          { label: 'تقسيم', icon: '⇅' },
        ].map((a) => (
          <button key={a.label} onClick={a.onClick} style={{
            background: a.primary ? 'var(--bg-black)' : 'var(--bg-card)',
            color: a.primary ? '#fff' : 'var(--text)',
            border: a.primary ? '1px solid var(--bg-black)' : '1px solid var(--border)',
            borderRadius: 14, padding: '14px 6px 12px',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
            fontFamily: 'inherit',
          }}>
            <div style={{ width: 32, height: 32, borderRadius: 999,
              background: a.primary ? 'rgba(255,255,255,.14)' : 'var(--teal-tint)',
              color: a.primary ? '#fff' : 'var(--teal)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>{a.icon}</div>
            <div style={{ fontSize: 12, fontWeight: 500 }}>{a.label}</div>
          </button>
        ))}
      </div>

      <div style={{ marginTop: 22, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div style={{ fontSize: 14, fontWeight: 700 }}>النشاط الأخير</div>
        <button style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'inherit' }}>عرض الكل</button>
      </div>
      <div style={{ marginTop: 8, borderRadius: 16, background: 'var(--bg-card)', border: '1px solid var(--border)', overflow: 'hidden' }}>
        <ActivityRowAr dir="out" initials="ع.خ" name="عائشة خان"  sub={`دروس · ${toArDigits('21')} أبريل`} amt={`-${toArDigits('120.00')}`} color="var(--teal)" />
        <ActivityRowAr dir="in"  initials="ع.م" name="عمر موسى"    sub={`تقسيم · ${toArDigits('19')} أبريل`} amt={`+${toArDigits('35.00')}`} color="#B5710A" />
        <ActivityRowAr dir="in"  initials="م.د" name="منحة دراسية" sub={`رصيد جامعي · ${toArDigits('15')} أبريل`} amt={`+${toArDigits('250.00')}`} color="#083E3E" />
      </div>

      <div style={{ flex: 1 }} />

      <div style={{ marginTop: 18, padding: 14, borderRadius: 14,
        border: '1px dashed rgba(14,94,94,.4)', background: 'var(--teal-wash)',
        display: 'flex', gap: 12, alignItems: 'center' }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--teal)',
          color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>✦</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 600 }}>حلقة Campus Pay نشطة</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>اضغط إرسال لدفع الأموال للزملاء بنقرتين.</div>
        </div>
      </div>
    </div>
  );
}

function ActivityRowAr({ dir, initials, name, sub, amt, color }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', padding: '12px 14px', gap: 12, borderBottom: '1px solid var(--border-hair)' }}>
      <Avatar initials={initials} size={36} color={color} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 500 }}>{name}</div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{sub}</div>
      </div>
      <div style={{ fontVariantNumeric: 'tabular-nums', fontSize: 13, fontWeight: 600,
        color: dir === 'in' ? 'var(--success)' : 'var(--text)', direction: 'ltr' }}>
        {amt} د.إ
      </div>
    </div>
  );
}

// ────── Recipient picker ──────
function RecipientScreenAr({ onBack, onPick }) {
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('الأخيرة');
  const filters = ['الأخيرة', 'مدرّسون', 'زملاء', 'مجموعة'];
  const list = useMemo(() => {
    let src = RECENTS_AR.slice();
    if (filter === 'مدرّسون') src = src.filter((c) => /مدرّس|مرشد/.test(c.sub + ' ' + (c.tag||'')));
    if (filter === 'زملاء')   src = src.filter((c) => /شريك|زميل/.test(c.sub + ' ' + (c.tag||'')));
    if (filter === 'مجموعة')  src = src.filter((c) => /مشروع|مجموعة/.test(c.sub + ' ' + (c.tag||'')));
    const ql = q.trim();
    if (!ql) return src;
    return src.filter((c) => c.name.includes(ql) || (c.phone||'').includes(ql));
  }, [q, filter]);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column',
      animation: 'slideUp .35s var(--ease-out) both', minHeight: 0 }}>
      <div style={{ padding: '8px 16px 12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10,
          background: 'var(--bg-card)', border: '1px solid var(--border)',
          borderRadius: 12, padding: '10px 14px' }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="7" cy="7" r="5" stroke="var(--text-muted)" strokeWidth="1.6"/>
            <path d="M11 11L14 14" stroke="var(--text-muted)" strokeWidth="1.6" strokeLinecap="round"/>
          </svg>
          <input value={q} onChange={(e) => setQ(e.target.value)}
            placeholder="الاسم، الهاتف، أو وسم مال"
            style={{ flex: 1, fontSize: 14, color: 'var(--text)', fontFamily: 'inherit' }} />
          {q && <button onClick={() => setQ('')} style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'inherit' }}>مسح</button>}
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 12, overflowX: 'auto' }} className="no-scroll">
          {filters.map((f) => (<Chip key={f} active={filter === f} onClick={() => setFilter(f)}>{f}</Chip>))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 24 }} className="no-scroll">
        <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: 0.6, color: 'var(--text-muted)', padding: '4px 16px 6px' }}>
          {filter === 'الأخيرة' ? 'الأخيرة' : 'جهات الاتصال'}
        </div>
        {list.map((c) => (
          <ContactRow key={c.id} initials={c.initials} name={c.name} sub={c.sub} color={c.color}
            meta={c.lastAmt ? `آخر ${toArDigits(c.lastAmt)} د.إ` : ''}
            onClick={() => onPick(c)} />
        ))}
        {list.length === 0 && (
          <div style={{ padding: '32px 16px', textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
            لا توجد نتائج لـ «{q}».
          </div>
        )}
      </div>
    </div>
  );
}

// ────── Amount (Arabic keypad) ──────
function KeypadAr({ onPress }) {
  const keys = ['١','٢','٣','٤','٥','٦','٧','٨','٩','.','٠','⌫'];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 6, padding: '8px 8px 10px', width: '100%',
      background: 'linear-gradient(to bottom, transparent, rgba(11,15,18,0.02))', direction: 'ltr' }}>
      {keys.map((k) => <KeypadKeyAr key={k} label={k} onPress={onPress} />)}
    </div>
  );
}
function KeypadKeyAr({ label, onPress }) {
  const [pressed, setPressed] = useState(false);
  const AR_TO_INT = { '٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9' };
  return (
    <button
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      onClick={() => onPress(label === '⌫' ? '⌫' : label === '.' ? '.' : AR_TO_INT[label])}
      style={{ height: 52, borderRadius: 12,
        background: pressed ? 'rgba(11,15,18,0.06)' : 'transparent',
        fontFamily: "'IBM Plex Sans Arabic', Inter, sans-serif", fontWeight: 500, fontSize: 24, color: 'var(--text)',
        transition: 'background .12s var(--ease), transform .12s var(--ease)',
        transform: pressed ? 'scale(.97)' : 'scale(1)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', userSelect: 'none' }}>
      {label === '⌫' ? (
        <svg width="24" height="20" viewBox="0 0 24 20" fill="none" style={{ transform: 'scaleX(-1)' }}>
          <path d="M8 3L1 10L8 17H21C22.1 17 23 16.1 23 15V5C23 3.9 22.1 3 21 3H8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
          <path d="M12 7L18 13M18 7L12 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        </svg>
      ) : label}
    </button>
  );
}

function AmountScreenAr({ recipient, amount, setAmount, note, setNote, onContinue, balance }) {
  const numeric = parseFloat(amount) || 0;
  const fee = 2.0;
  const ready = numeric > 0;
  const overBalance = numeric + fee > balance;
  const displayAmount = amount ? toArDigits(amount) : toArDigits('0');

  function press(k) {
    setAmount((a) => {
      if (k === '⌫') return a.slice(0, -1);
      if (k === '.') { if (a.includes('.')) return a; return (a || '0') + '.'; }
      if (a === '0') return k;
      const dot = a.indexOf('.');
      if (dot >= 0 && a.length - dot > 2) return a;
      if (a.length >= 9) return a;
      return a + k;
    });
  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <div style={{ padding: '16px 0 12px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
        <div style={{ position: 'relative' }}>
          <Avatar initials={recipient.initials} size={56} color={recipient.color} />
          <div style={{ position: 'absolute', left: -2, bottom: -2, width: 18, height: 18,
            borderRadius: 999, background: 'var(--success)', border: '2px solid var(--bg-app)',
            display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 5l2 2 4-4" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </div>
        <div style={{ fontSize: 16, fontWeight: 700, marginTop: 4 }}>{recipient.name}</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', direction: 'ltr' }}>{recipient.phone}</div>
        {recipient.tag && (
          <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--teal-ink)',
            padding: '3px 8px', borderRadius: 999, background: 'var(--teal-tint)',
            letterSpacing: 0.6, marginTop: 2 }}>{recipient.tag} · Campus Pay</div>
        )}
      </div>

      <div style={{ padding: '4px 16px 12px' }}>
        <Card focused={ready} style={{ padding: '18px 20px 16px', minHeight: 148 }}>
          <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-muted)' }}>المبلغ</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 10, direction: 'ltr', justifyContent: 'flex-end' }}>
            <span style={{ fontWeight: 700, fontSize: 20, color: 'var(--text-muted)' }}>د.إ</span>
            <span style={{ fontWeight: 700, fontSize: 48, lineHeight: 1,
              color: !ready ? 'var(--text-subtle)' : 'var(--text)',
              fontVariantNumeric: 'tabular-nums', letterSpacing: '-.02em',
              fontFamily: "'IBM Plex Sans Arabic', sans-serif" }}>
              {displayAmount}
              <span style={{ display: 'inline-block', width: 2, height: 44, marginLeft: 2,
                background: 'var(--text)', verticalAlign: '-6px',
                animation: 'pulse 1.1s ease-in-out infinite', opacity: !ready ? 0 : 1 }} />
            </span>
          </div>
          <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <div style={{ fontSize: 12, color: overBalance ? 'var(--error)' : 'var(--text-muted)' }}>
              {overBalance ? `يتجاوز الرصيد (${toArDigits(balance.toFixed(2))} د.إ)`
                : `الرسوم: ${toArDigits('2.00')} د.إ (ثابتة) — تظهر قبل الإرسال`}
            </div>
            <div style={{ fontSize: 10, fontWeight: 600, padding: '3px 7px', borderRadius: 999,
              background: 'var(--bg-chip)', color: 'var(--text-muted)', letterSpacing: 0.4 }}>فوري</div>
          </div>
        </Card>

        <div style={{ display: 'flex', gap: 8, marginTop: 10, overflowX: 'auto' }} className="no-scroll">
          {QUICK_AMOUNTS_AR.map((a) => (
            <Chip key={a} active={numeric === a} onClick={() => setAmount(String(a))}>{toArDigits(a)} د.إ</Chip>
          ))}
          {recipient.lastAmt && (
            <Chip active={numeric === recipient.lastAmt} onClick={() => setAmount(String(recipient.lastAmt))}>
              ↺ تكرار {toArDigits(recipient.lastAmt)} د.إ
            </Chip>
          )}
        </div>
      </div>

      <div style={{ padding: '4px 16px 0' }}>
        <div style={{ borderRadius: 12, background: 'var(--bg-card)', border: '1px solid var(--border)',
          padding: '10px 14px 12px' }}>
          <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--text-muted)' }}>ملاحظة (اختياري)</div>
          <input value={note} onChange={(e) => setNote(e.target.value)}
            placeholder={`أضف ملاحظة لـ ${recipient.name.split(' ')[0]}`}
            maxLength={48}
            style={{ width: '100%', marginTop: 4, fontSize: 14, color: 'var(--text)',
              fontFamily: 'inherit', direction: 'rtl', textAlign: 'right' }} />
        </div>
        <div style={{ display: 'flex', gap: 6, marginTop: 8, overflowX: 'auto' }} className="no-scroll">
          {QUICK_NOTES_AR.map((n) => (
            <button key={n} onClick={() => setNote(n)} style={{
              fontSize: 11, padding: '5px 10px', borderRadius: 999,
              background: note === n ? 'var(--bg-black)' : 'transparent',
              color: note === n ? '#fff' : 'var(--text-muted)',
              border: note === n ? '1px solid var(--bg-black)' : '1px solid var(--border-hair)',
              whiteSpace: 'nowrap', fontFamily: 'inherit' }}>{n}</button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1 }} />

      <KeypadAr onPress={press} />

      <div style={{ padding: '4px 16px 14px' }}>
        <Button variant="primary"
          state={!ready ? 'disabled' : overBalance ? 'disabled' : 'default'}
          onClick={onContinue}>
          {!ready ? 'أدخل المبلغ'
            : overBalance ? 'رصيد غير كافٍ'
            : <>إرسال {formatAmtAr(numeric)} د.إ</>}
        </Button>
      </div>
    </div>
  );
}

// ────── Review sheet ──────
function ReviewSheetAr({ recipient, amount, note, onClose, onConfirm }) {
  const fee = 2.0;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 30 }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0,
        background: 'rgba(11,15,18,.35)', animation: 'fadeIn .25s var(--ease-out) both' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0,
        background: 'var(--bg-app)', borderTopLeftRadius: 24, borderTopRightRadius: 24,
        padding: '10px 16px 16px', animation: 'sheetUp .35s var(--ease-out) both',
        boxShadow: '0 -20px 40px rgba(0,0,0,.18)' }}>
        <div style={{ width: 36, height: 4, borderRadius: 999, background: 'rgba(11,15,18,.15)', margin: '4px auto 14px' }} />
        <div style={{ fontSize: 18, fontWeight: 700, textAlign: 'center' }}>مراجعة وإرسال</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', marginTop: 4 }}>
          اضغط مطوّلًا للتأكيد
        </div>

        <div style={{ textAlign: 'center', margin: '18px 0 8px' }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 500 }}>أنت ترسل</div>
          <div style={{ fontSize: 44, fontWeight: 700, marginTop: 4, letterSpacing: '-.02em', direction: 'ltr' }}>
            {formatAmtAr(parseFloat(amount))} د.إ
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: 14, borderRadius: 14, background: 'var(--bg-card)',
          border: '1px solid var(--border)', marginTop: 10 }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, width: 84 }}>
            <Avatar initials="أنت" size={40} color="var(--bg-black)" />
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>محفظة مال</div>
          </div>
          <svg width="120" height="24" viewBox="0 0 120 24" style={{ flex: 1, transform: 'scaleX(-1)' }}>
            <line x1="4" y1="12" x2="116" y2="12" stroke="var(--teal)" strokeWidth="1.5" strokeDasharray="3 4" />
            <polygon points="116,12 108,7 108,17" fill="var(--teal)"/>
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, width: 84 }}>
            <Avatar initials={recipient.initials} size={40} color={recipient.color} />
            <div style={{ fontSize: 11, color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 84 }}>
              {recipient.name.split(' ')[0]}
            </div>
          </div>
        </div>

        <div style={{ marginTop: 12, borderRadius: 14, background: 'var(--bg-card)', border: '1px solid var(--border)', overflow: 'hidden' }}>
          <MetaRowAr k="المستلم" v={`${recipient.name} · ${recipient.phone}`} />
          <MetaRowAr k="ملاحظة" v={note || <span style={{ color: 'var(--text-muted)' }}>بدون ملاحظة</span>} />
          <MetaRowAr k="الرسوم" v={`${toArDigits(fee.toFixed(2))} د.إ`} />
          <MetaRowAr k="الوصول" v="فوري" highlight />
          <MetaRowAr k="الإجمالي" v={`${formatAmtAr(parseFloat(amount) + fee)} د.إ`} bold />
        </div>

        <HoldToConfirmAr onConfirm={onConfirm} amount={formatAmtAr(parseFloat(amount))} />

        <button onClick={onClose} style={{ width: '100%', marginTop: 10, padding: 12,
          fontSize: 13, fontWeight: 500, color: 'var(--text-muted)', fontFamily: 'inherit' }}>إلغاء</button>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes sheetUp { from { transform: translateY(100%) } to { transform: translateY(0) } }
      `}</style>
    </div>
  );
}

function MetaRowAr({ k, v, highlight, bold }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '12px 14px', borderBottom: '1px solid var(--border-hair)', gap: 16 }}>
      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{k}</div>
      <div style={{ fontSize: 13, color: highlight ? 'var(--success)' : 'var(--text)',
        fontWeight: bold ? 700 : 500, textAlign: 'left', maxWidth: 220, direction: 'ltr' }}>{v}</div>
    </div>
  );
}

function HoldToConfirmAr({ onConfirm, amount }) {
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
  function stop() { holdingRef.current = false; cancelAnimationFrame(rafRef.current); setProgress(0); }

  return (
    <button onMouseDown={start} onMouseUp={stop} onMouseLeave={stop}
      onTouchStart={start} onTouchEnd={stop}
      style={{ width: '100%', height: 56, borderRadius: 12,
        position: 'relative', overflow: 'hidden',
        background: 'var(--teal)', color: '#fff',
        fontWeight: 600, fontSize: 16, marginTop: 16,
        userSelect: 'none', fontFamily: 'inherit' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'var(--teal-dark)',
        transform: `scaleX(${progress})`, transformOrigin: 'right',
        transition: progress === 0 ? 'transform .2s var(--ease)' : 'none' }}/>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, height: '100%' }}>
        <span>اضغط مطوّلًا لإرسال {amount} د.إ</span>
      </div>
    </button>
  );
}

// ────── Processing ──────
function ProcessingOverlayAr() {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 40,
      background: 'rgba(245,241,234,.92)', backdropFilter: 'blur(8px)',
      WebkitBackdropFilter: 'blur(8px)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      gap: 18, animation: 'fadeIn .2s var(--ease-out) both' }}>
      <div style={{ position: 'relative', width: 110, height: 110 }}>
        <svg width="110" height="110" viewBox="0 0 110 110" style={{ position: 'absolute', inset: 0 }}>
          <circle cx="55" cy="55" r="50" stroke="var(--border)" strokeWidth="2" fill="none"/>
          <circle cx="55" cy="55" r="50" stroke="var(--teal)" strokeWidth="2" fill="none"
            strokeDasharray="80 220" strokeLinecap="round"
            style={{ animation: 'spin 1.1s linear infinite', transformOrigin: 'center' }}/>
        </svg>
        <div style={{ position: 'absolute', inset: 8, borderRadius: 999,
          background: 'var(--teal)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontWeight: 700, fontSize: 18, boxShadow: '0 10px 30px rgba(14,94,94,.35)' }}>د.إ</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 16, fontWeight: 600 }}>التوجيه عبر Campus Pay</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>مشفّر · فوري · بدون عملات</div>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  );
}

// ────── Success ──────
function SuccessScreenAr({ recipient, amount, note, onDone, onSendAgain }) {
  const txid = useMemo(() => 'MAL-' + Math.random().toString(36).slice(2, 8).toUpperCase(), []);
  const ts = useMemo(() => new Date(), []);
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '0 16px 16px',
      animation: 'slideUp .35s var(--ease-out) both', minHeight: 0 }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '12px 0 4px' }}>
        <div style={{ position: 'relative', width: 96, height: 96, marginTop: 10 }}>
          <div style={{ position: 'absolute', inset: 0, borderRadius: 999,
            background: 'var(--success-bg)', animation: 'ring 1.1s var(--ease-out) forwards' }}/>
          <div style={{ position: 'absolute', inset: 10, borderRadius: 999,
            background: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 10px 30px rgba(31,138,76,.3)', animation: 'pop .45s var(--ease-out) both' }}>
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <path d="M10 20l7 7L30 13" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                strokeDasharray="40" strokeDashoffset="40"
                style={{ animation: 'draw .5s .2s var(--ease-out) forwards' }}/>
            </svg>
          </div>
        </div>

        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 14, animation: 'countUp .4s .35s var(--ease-out) both' }}>لقد أرسلت</div>
        <div style={{ marginTop: 6, display: 'flex', alignItems: 'baseline', gap: 8,
          justifyContent: 'center', direction: 'ltr',
          animation: 'countUp .4s .45s var(--ease-out) both', lineHeight: 1 }}>
          <span style={{ fontSize: 40, fontWeight: 700, letterSpacing: '-.02em', fontVariantNumeric: 'tabular-nums' }}>
            {formatAmtAr(parseFloat(amount))}
          </span>
          <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-muted)' }}>د.إ</span>
        </div>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 6, animation: 'countUp .4s .55s var(--ease-out) both' }}>
          إلى <span style={{ color: 'var(--text)', fontWeight: 600 }}>{recipient.name}</span>
        </div>
      </div>

      <div style={{ marginTop: 18, borderRadius: 16, background: 'var(--bg-card)',
        border: '1px solid var(--border)', overflow: 'hidden',
        animation: 'slideUp .4s .6s var(--ease-out) both' }}>
        <MetaRowAr k="إلى" v={`${recipient.name} · ${recipient.phone}`} />
        <MetaRowAr k="ملاحظة" v={note || <span style={{ color: 'var(--text-muted)' }}>بدون ملاحظة</span>} />
        <MetaRowAr k="الوقت" v={toArDigits(ts.toLocaleString('en-AE', { dateStyle: 'medium', timeStyle: 'short' }))} />
        <MetaRowAr k="المرجع" v={<code style={{ fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 12 }}>{txid}</code>} />
      </div>

      <div style={{ marginTop: 14, animation: 'slideUp .4s .75s var(--ease-out) both' }}>
        <Toast kind="success" title="تم الإرسال" detail={`${formatAmtAr(parseFloat(amount))} د.إ إلى ${recipient.name}`} />
      </div>

      <div style={{ flex: 1 }} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 12 }}>
        <Button onClick={onDone}>تم</Button>
        <Button variant="ghost" onClick={onSendAgain}>إرسال مرة أخرى</Button>
      </div>
    </div>
  );
}

Object.assign(window, {
  HomeScreenAr, RecipientScreenAr, AmountScreenAr, ReviewSheetAr, ProcessingOverlayAr, SuccessScreenAr,
  RECENTS_AR, toArDigits, formatAmtAr,
});
