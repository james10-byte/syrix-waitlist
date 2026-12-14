import React, { useEffect, useRef, useState } from 'react';
import {
  Bot, BrainCircuit, Camera, ChevronDown, Coins, History, Key as KeyIcon, Lock, Megaphone, MessageCircle, Phone, Radio, Volume2, VolumeX, Wallet, Zap,
} from 'lucide-react';
import { t, type Key } from '../i18n';
import { CHANNEL_URL, SyrixLogo, WhaRiseLogo } from './brand';
import WaitlistForm from './WaitlistForm';

function Heading({ tag, title, sub, logo }: { tag: string; title: string; sub: string; logo: React.ReactNode }) {
  return (
    <div className="sec-head">
      <span className="tag">{logo}{tag}</span>
      <h2 className="h2">{title}</h2>
      <p className="sub">{sub}</p>
    </div>
  );
}

function Items({ list, four = false }: { list: [React.ElementType, Key, Key][]; four?: boolean }) {
  return (
    <div className={`grid ${four ? 'four' : ''}`}>
      {list.map(([Icon, title, sub]) => (
        <div key={title} className="item">
          <span className="ic"><Icon size={18} strokeWidth={1.75} /></span>
          <h3>{t(title)}</h3>
          <p>{t(sub)}</p>
        </div>
      ))}
    </div>
  );
}

/** The real SYRIX CHAT promo video in a plain device frame; plays only while on screen. */
export function Preview() {
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  useEffect(() => {
    const v = video.current;
    if (!v || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) void v.play().catch(() => undefined); else v.pause(); }, { threshold: 0.4 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  const toggle = () => {
    const v = video.current;
    if (!v) return;
    v.muted = !muted;
    setMuted(!muted);
    void v.play().catch(() => undefined);
  };
  return (
    <div className="preview">
      <div className="device">
        <video ref={video} src="/media/syrix-promo.mp4" poster="/media/syrix-promo-poster.jpg" muted loop playsInline preload="metadata" />
        <button className="sound" onClick={toggle}>
          {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          {muted ? t('syrix.unmute') : t('syrix.mute')}
        </button>
      </div>
      <p className="caption">{t('syrix.soon')}</p>
    </div>
  );
}

const SYRIX_FEATURES: [React.ElementType, Key, Key][] = [
  [MessageCircle, 'f.chat', 'f.chatSub'],
  [Megaphone, 'f.channels', 'f.channelsSub'],
  [Phone, 'f.calls', 'f.callsSub'],
  [Camera, 'f.stories', 'f.storiesSub'],
  [Radio, 'f.live', 'f.liveSub'],
  [Wallet, 'f.money', 'f.moneySub'],
  [BrainCircuit, 'f.ai', 'f.aiSub'],
  [Bot, 'f.bots', 'f.botsSub'],
  [Lock, 'f.control', 'f.controlSub'],
];

export function SyrixSection() {
  return (
    <section id="syrix" className="sec">
      <div className="wrap">
        <Heading tag={t('syrix.kicker')} title={t('syrix.title')} sub={t('syrix.sub')} logo={<SyrixLogo size={24} />} />
        <Items list={SYRIX_FEATURES} />
      </div>
    </section>
  );
}

const WR_STEPS: [Key, Key][] = [['wr.s1', 'wr.s1Sub'], ['wr.s2', 'wr.s2Sub'], ['wr.s3', 'wr.s3Sub']];
const WR_FEATURES: [React.ElementType, Key, Key][] = [
  [Zap, 'wr.auto', 'wr.autoSub'],
  [Coins, 'wr.coins', 'wr.coinsSub'],
  [KeyIcon, 'wr.api', 'wr.apiSub'],
  [History, 'wr.history', 'wr.historySub'],
];

export function WhaRiseSection() {
  return (
    <section id="wharise" className="sec">
      <div className="wrap">
        <Heading tag={t('wr.kicker')} title={t('wr.title')} sub={t('wr.sub')} logo={<WhaRiseLogo size={24} />} />
        <p className="sub-h">{t('wr.how')}</p>
        <div className="grid">
          {WR_STEPS.map(([title, sub], i) => (
            <div key={title} className="item">
              <span className="n">0{i + 1}</span>
              <h3>{t(title)}</h3>
              <p>{t(sub)}</p>
            </div>
          ))}
        </div>
        <p className="sub-h">{t('wr.included')}</p>
        <Items list={WR_FEATURES} four />
      </div>
    </section>
  );
}

export function Faq() {
  const qs: [Key, Key][] = [['faq.q1', 'faq.a1'], ['faq.q2', 'faq.a2'], ['faq.q3', 'faq.a3'], ['faq.q4', 'faq.a4'], ['faq.q5', 'faq.a5']];
  return (
    <section id="faq" className="sec">
      <div className="wrap">
        <h2 className="h2" style={{ marginTop: 0 }}>{t('faq.title')}</h2>
        <div className="faq">
          {qs.map(([q, a], i) => (
            <details key={q} open={i === 0}>
              <summary>{t(q)}<ChevronDown size={18} /></summary>
              <p className="a">{t(a)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Closing() {
  return (
    <section className="cta">
      <div className="wrap cta-in">
        <div>
          <h2 className="h2" style={{ marginTop: 0 }}>{t('band.title')}</h2>
          <p className="sub">{t('band.sub')}</p>
        </div>
        <WaitlistForm />
      </div>
    </section>
  );
}

export const Footer = () => (
  <footer>
    <div className="wrap">
      <div className="foot-top">
        <div className="foot-brand">
          <span className="brand"><SyrixLogo size={24} />SYRIX</span>
          <p>{t('footer.by')}</p>
        </div>
        <nav className="foot-col" aria-label={t('footer.products')}>
          <h4>{t('footer.products')}</h4>
          <a href="#syrix">SYRIX CHAT</a>
          <a href="#wharise">WhaRise</a>
        </nav>
        <nav className="foot-col" aria-label={t('footer.resources')}>
          <h4>{t('footer.resources')}</h4>
          <a href="#faq">{t('nav.faq')}</a>
          <a href={CHANNEL_URL} target="_blank" rel="noopener noreferrer">{t('footer.channel')}</a>
        </nav>
      </div>
      <div className="foot-bottom">© 2026 Syrix Vision Company. {t('footer.rights')}</div>
    </div>
  </footer>
);
