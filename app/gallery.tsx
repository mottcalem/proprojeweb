'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react';
import type { Reference } from './references';

type Project = { title: string; family: string; group: string; photos: string[] };
type GalleryItem = Project | Reference;

export default function Gallery({ projects, en, filter = true }: { projects: GalleryItem[]; en: boolean; filter?: boolean }) {
  const [group, setGroup] = useState('');
  const [active, setActive] = useState<GalleryItem>();
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const groups = new Map<string, string>();
  for (const project of projects) {
    if ('group' in project) groups.set(project.group, project.family);
  }
  const photoCount = active ? ('photos' in active ? active.photos.length : active.photoCount) : 0;

  useEffect(() => {
    if (active && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [active]);

  const move = (direction: number) => {
    if (photoCount > 1) setIndex(current => (current + direction + photoCount) % photoCount);
  };

  return <>
    {filter && groups.size > 1 && <div className="filters">
      <button type="button" aria-pressed={!group} onClick={() => setGroup('')}>{en ? 'All projects' : 'Tüm projeler'}</button>
      {[...groups].map(([key, name]) => <button type="button" key={key} aria-pressed={group === key} onClick={() => setGroup(key)}>{name}</button>)}
    </div>}
    <div className="project-grid">
      {projects.filter(project => !group || ('group' in project && project.group === group)).map(project => {
        const reference = 'directory' in project;
        return <button type="button" className={reference ? 'project reference-card' : 'project'}
          key={reference ? project.directory : project.group + '/' + project.title} aria-haspopup="dialog"
          onClick={event => { trigger.current = event.currentTarget; setActive(project); setIndex(0); }}>
          <img src={reference ? project.directory + '/cover.webp' : project.photos[0]} alt="" loading="lazy" decoding="async" width={600} height={450} />
          <span>
            {reference ? <><strong>{project.title}</strong><Images size={19} aria-hidden="true"/></> :
              <><small>{project.family}</small><strong>{project.title}</strong></>}
          </span>
        </button>;
      })}
    </div>
    <dialog className="project-dialog" ref={dialog} aria-label={active?.title ?? (en ? 'Project gallery' : 'Proje galerisi')}
      onClose={() => {
        setActive(undefined);
        touchStart.current = null;
        trigger.current?.focus({ preventScroll: true });
      }}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      onKeyDown={event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        move(event.key === 'ArrowLeft' ? -1 : 1);
      }}>
      {active && <div className="viewer">
        <div className="viewer-bar"><strong>{active.title}</strong><button type="button" aria-label={en ? 'Close' : 'Kapat'} onClick={() => dialog.current?.close()}><X /></button></div>
        <img src={'photos' in active ? active.photos[index] : active.directory + '/' + (index + 1) + '.webp'}
          alt={active.title + ' · ' + (index + 1)} draggable={false}
          onTouchStart={event => {
            const touch = event.touches[0];
            touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
          }}
          onTouchCancel={() => { touchStart.current = null; }}
          onTouchEnd={event => {
            const start = touchStart.current;
            touchStart.current = null;
            if (!start) return;
            const touch = event.changedTouches[0];
            const x = touch.clientX - start.x;
            const y = touch.clientY - start.y;
            if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y)) move(x < 0 ? 1 : -1);
          }}
        />
        <div className="viewer-bar">
          <button type="button" disabled={photoCount < 2} aria-label={en ? 'Previous photo' : 'Önceki fotoğraf'} onClick={() => move(-1)}><ChevronLeft /></button>
          <span aria-live="polite">{index + 1} / {photoCount}</span>
          <button type="button" disabled={photoCount < 2} aria-label={en ? 'Next photo' : 'Sonraki fotoğraf'} onClick={() => move(1)}><ChevronRight /></button>
        </div>
      </div>}
    </dialog>
  </>;
}
