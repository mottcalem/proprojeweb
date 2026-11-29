'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Handshake, MessageCircle, X, ChevronUp, ChevronDown, Phone } from 'lucide-react';
import { siteAnswer } from './site-answers';

export function ServicesMenu({ label, links }: { label: string; links: { label: string; href: string }[] }) {
  const summary = useRef<HTMLElement>(null);
  const hovering = useRef(false);
  return <details className="services-menu" onPointerEnter={event => {
    if (event.pointerType !== 'mouse' || !window.matchMedia('(width > 950px) and (any-hover: hover)').matches) return;
    hovering.current = true;
    event.currentTarget.open = true;
  }} onPointerLeave={event => {
    if (!hovering.current) return;
    hovering.current = false;
    if (!event.currentTarget.querySelector('a:focus')) event.currentTarget.open = false;
  }} onBlur={event => {
    if (!hovering.current && !event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
  }} onKeyDown={event => {
    if (event.key === 'Escape' && event.currentTarget.open) {
      event.preventDefault();
      event.currentTarget.open = false;
      summary.current?.focus();
    }
  }}>
    <summary ref={summary} onClick={event => {
      if (hovering.current && event.detail > 0 && event.currentTarget.parentElement?.hasAttribute('open')) event.preventDefault();
    }}>{label}<ChevronDown size={16} aria-hidden="true"/></summary>
    <ul>{links.map(link => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul>
  </details>;
}

export function DealerButton({ en, compact = false }: { en: boolean; compact?: boolean }) {
  const modal = useRef<HTMLDialogElement>(null);
  const [prepared, setPrepared] = useState(false);
  const title = en ? 'Dealer Application' : 'Bayi Başvurusu';
  const fields = [
    { key: 'name', label: en ? 'Full name' : 'Ad soyad', autoComplete: 'name' },
    { key: 'company', label: en ? 'Company' : 'Firma', autoComplete: 'organization' },
    { key: 'city', label: en ? 'City' : 'Şehir', autoComplete: 'address-level2' },
    { key: 'phone', label: en ? 'Phone' : 'Telefon', autoComplete: 'tel', type: 'tel' },
    { key: 'email', label: en ? 'Email' : 'E-posta', autoComplete: 'email', type: 'email' },
  ];
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = fields.map(({ key, label }) => label + ': ' + String(data.get(key)).trim()).join('\r\n');
    setPrepared(true);
    window.location.href = 'mailto:info@proprojeyapi.com.tr?subject=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(body);
  }
  return <>
    <button type="button" className={'button dealer-trigger' + (compact ? ' compact' : '')} aria-label={title} onClick={() => { setPrepared(false); modal.current?.showModal(); }}><Handshake size={18}/><span>{title}</span></button>
    <dialog className="dealer-modal" aria-label={title} ref={modal} onClick={event => { if (event.target === event.currentTarget) modal.current?.close(); }}>
      <div className="tool-panel">
        <div className="tool-heading"><h2>{title}</h2><button type="button" aria-label={en ? 'Close' : 'Kapat'} onClick={() => modal.current?.close()}><X size={22}/></button></div>
        <p>{en ? 'Fill in your details to prepare an email to our dealership team.' : 'Bayilik ekibimize ileteceğiniz başvuru e-postası için bilgilerinizi girin.'}</p>
        <form className="tool-form" onSubmit={submit}>
          {fields.map(field => <label key={field.key}>{field.label}<input required name={field.key} type={field.type ?? 'text'} maxLength={120} pattern={field.type === 'tel' ? '[+0-9 \\u0028\\u0029.\\-]{7,}' : undefined} autoComplete={field.autoComplete}/></label>)}
          <button className="button">{en ? 'Apply' : 'Başvuru Yap'}</button>
          {prepared && <p role="status">{en ? 'Review and send the draft in your email app.' : 'E-posta uygulamanızda taslağı kontrol edip gönderin.'}</p>}
        </form>
      </div>
    </dialog>
  </>;
}

type Message = { question: string } & ReturnType<typeof siteAnswer>;

export function SiteTools({ en, home, phoneNumber }: { en: boolean; home: string; phoneNumber: string }) {
  const [up, setUp] = useState(false);
  const [open, setOpen] = useState(false);
  const [history, setHistory] = useState<Message[]>([]);
  const [pending, setPending] = useState('');
  const field = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const update = () => setUp(window.scrollY > 360);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  useEffect(() => { if (open) field.current?.focus(); }, [open]);
  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [history, pending, open]);
  const suggestions = en ? ['What is lightweight precast?', 'How do I become a dealer?', 'Where are the catalogues?'] : ['Hafif prekast nedir?', 'Nasıl bayi olurum?', 'Kataloglar nerede?'];
  useEffect(() => {
    if (!pending) return;
    const timer = window.setTimeout(() => {
      setHistory(items => {
        const topic = items.slice().reverse().find(item => item.topic)?.topic;
        return [...items, { question: pending, ...siteAnswer(pending, en, topic) }];
      });
      setPending('');
    }, 1050);
    return () => window.clearTimeout(timer);
  }, [pending, en]);

  function ask(question: string) {
    const text = question.trim();
    if (!text || pending) return;
    if (field.current) field.current.value = '';
    setPending(text);
  }
  function close() { setOpen(false); trigger.current?.focus(); }
  return <div className="floating-tools">
    {open && <section id="site-assistant" className="assistant tool-panel" aria-label={en ? 'Site assistant' : 'Site asistanı'} onKeyDown={event => { if (event.key === 'Escape') close(); }}>
      <div className="tool-heading"><h2>{en ? 'Proproje Assistant' : 'Proproje Asistanı'}</h2><button type="button" aria-label={en ? 'Close assistant' : 'Asistanı kapat'} onClick={close}><X size={22}/></button></div>
      <div className="assistant-log" ref={log} role="log" aria-live="polite">
        <p>{en ? 'Ask about our products, projects, catalogues or dealerships.' : 'Ürünlerimiz, projelerimiz, kataloglarımız ve bayilik hakkında soru sorabilirsiniz.'}</p>
        {history.map(({ question, answer, href }, index) => <div key={index}><p className="chat-question">{question}</p><p className="chat-answer">{answer}{href && <><br/><a href={home + href}>{en ? 'View on site' : 'Sitede incele'}</a></>}</p></div>)}
        {pending && <>
          <p className="chat-question">{pending}</p>
          <p className="chat-answer chat-typing">
            <span>{en ? 'Typing' : 'Yazıyor'}</span>
            <span className="typing-dots" aria-hidden="true"><i/><i/><i/></span>
          </p>
        </>}
      </div>
      {!pending && history.length === 0 && <div className="suggestions">{suggestions.map(question => <button type="button" key={question} onClick={() => ask(question)}>{question}</button>)}</div>}
      <form className="assistant-form" onSubmit={event => { event.preventDefault(); ask(field.current?.value ?? ''); }}>
        <input ref={field} maxLength={400} required aria-label={en ? 'Your question' : 'Sorunuz'} placeholder={en ? 'Type a question' : 'Bir soru yazın'}/>
        <button className="button" disabled={Boolean(pending)}>{en ? 'Ask' : 'Sor'}</button>
      </form>
    </section>}
    {up && <button type="button" className="floating-icon scroll-top" aria-label={en ? 'Back to top' : 'Yukarı çık'} onClick={() => window.scrollTo({ top: 0 })}><ChevronUp size={24}/></button>}
    <div className="floating-actions">
    <a className="floating-icon whatsapp" href={'https://wa.me/' + phoneNumber} target="_blank" rel="noopener noreferrer" aria-label={en ? 'Chat with Proproje on WhatsApp' : 'Proproje ile WhatsApp üzerinden iletişime geçin'}><Phone size={19}/><span>WhatsApp</span></a>
    <button type="button" ref={trigger} className="floating-icon" aria-expanded={open} aria-controls={open ? 'site-assistant' : undefined} aria-label={en ? 'Site assistant' : 'Site asistanı'} onClick={() => open ? close() : setOpen(true)}><MessageCircle size={23}/></button>
    </div>
  </div>;
}
