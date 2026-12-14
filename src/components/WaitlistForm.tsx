import React, { useState } from 'react';
import { Check, CircleCheck, Loader2, Share2 } from 'lucide-react';
import { getLang, t, type Key } from '../i18n';
import { CHANNEL_URL, SyrixLogo, WhaRiseLogo } from './brand';

type Product = 'syrix-chat' | 'wharise';
type Result = { product: Product; position: number; existing: boolean };
const NAMES: Record<Product, string> = { 'syrix-chat': 'SYRIX CHAT', wharise: 'WhaRise' };
const KNOWN_ERRORS = new Set(['err.invalid_email', 'err.no_product', 'err.invalid_channel', 'err.already_registered', 'err.rate_limited']);

/** The real waitlist form: posts to /api/waitlist and shows the position returned by the server. */
export default function WaitlistForm({ id }: { id?: string }) {
  const [email, setEmail] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [channel, setChannel] = useState('');
  const [website, setWebsite] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<Result[] | null>(null);
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = location.origin;
    try {
      if (navigator.share) { await navigator.share({ title: document.title, url }); return; }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* closed by the user */ }
  };

  const toggle = (p: Product) => setProducts((cur) => (cur.includes(p) ? cur.filter((x) => x !== p) : [...cur, p]));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (products.length === 0) return setError(t('err.no_product'));
    setBusy(true);
    try {
      const source = new URLSearchParams(location.search).get('utm_source') || undefined;
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, products, lang: getLang(), channel: products.includes('wharise') ? channel : '', website, source }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'generic');
      setResults(data.results);
    } catch (err) {
      const key = `err.${(err as Error).message}`;
      setError(t(KNOWN_ERRORS.has(key) ? (key as Key) : 'err.generic'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="form" id={id}>
      {results ? (
        <div className="done" role="status">
          <h3><CircleCheck size={22} />{t('form.done')}</h3>
          {results.map((r) => (
            <p key={r.product}>{t(r.existing ? 'form.already' : 'form.position', { n: r.position, p: NAMES[r.product] })}</p>
          ))}
          <div className="next">
            <div>
              <h4>{t('form.followTitle')}</h4>
              <p>{t('form.followText')}</p>
            </div>
            <a className="btn btn-primary" href={CHANNEL_URL} target="_blank" rel="noopener noreferrer">{t('form.follow')}</a>
          </div>
          <div className="next">
            <div>
              <h4>{t('form.shareTitle')}</h4>
              <p>{t('form.shareText')}</p>
            </div>
            <button type="button" className="btn btn-ghost" onClick={share}><Share2 size={16} />{copied ? t('form.copied') : t('form.share')}</button>
          </div>
          <button className="again" onClick={() => { setResults(null); setEmail(''); setChannel(''); setProducts([]); }}>{t('form.again')}</button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate>
          <label className="hp" aria-hidden="true">
            Website <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
          </label>
          <label className="label" htmlFor={`${id ?? 'f'}-email`} style={{ marginTop: 0 }}>{t('form.emailLabel')}</label>
          <input id={`${id ?? 'f'}-email`} className="field" type="email" required autoComplete="email" inputMode="email" placeholder={t('form.email')} value={email} onChange={(e) => setEmail(e.target.value)} />
          <p className="label">{t('form.pick')}</p>
          <div className="picks">
            {(['syrix-chat', 'wharise'] as Product[]).map((p) => (
              <button key={p} type="button" className="pick" aria-pressed={products.includes(p)} onClick={() => toggle(p)}>
                {p === 'wharise' ? <WhaRiseLogo size={22} /> : <SyrixLogo size={22} />}
                {NAMES[p]}
                <span className="box">{products.includes(p) && <Check size={12} strokeWidth={3.5} />}</span>
              </button>
            ))}
          </div>
          {products.includes('wharise') && (
            <>
              <label className="label" htmlFor={`${id ?? 'f'}-channel`}>{t('form.channel')}</label>
              <input id={`${id ?? 'f'}-channel`} className="field" type="url" inputMode="url" placeholder={t('form.channelPh')} value={channel} onChange={(e) => setChannel(e.target.value)} />
            </>
          )}
          <button className="btn btn-primary" disabled={busy}>
            {busy ? <><Loader2 size={18} className="spin" />{t('form.sending')}</> : t('form.submit')}
          </button>
          {error && <p className="err" role="alert">{error}</p>}
          <p className="hint">{t('form.privacy')}</p>
        </form>
      )}
    </div>
  );
}
