'use client';

import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export type Project = { title: string; family: string; group: string; photos: string[] };

export default function Gallery({ projects, en, filter = true }: { projects: Project[]; en: boolean; filter?: boolean }) {
  const [group, setGroup] = useState('');
  const [active, setActive] = useState<Project>();
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const groups = new Map(projects.map(({ group, family }) => [group, family]));
  const move = (direction: number) => {
    if (active) setIndex(current => (current + direction + active.photos.length) % active.photos.length);
  };

  return <>
    {filter && groups.size > 1 && <div className="filters">
      <button type="button" aria-pressed={!group} onClick={() => setGroup('')}>{en ? 'All projects' : 'Tüm projeler'}</button>
      {[...groups].map(([key, name]) => <button type="button" key={key} aria-pressed={group === key} onClick={() => setGroup(key)}>{name}</button>)}
    </div>}
    <div className="project-grid">
      {projects.filter(project => !group || project.group === group).map(project => <button type="button" className="project" key={project.title} onClick={() => { setActive(project); setIndex(0); dialog.current?.showModal(); }}>
        <img src={project.photos[0]} alt="" loading="lazy" width={600} height={450} />
        <span><small>{project.family}</small><strong>{project.title}</strong></span>
      </button>)}
    </div>
    <dialog ref={dialog} aria-label={active?.title ?? (en ? 'Project gallery' : 'Proje galerisi')} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }} onKeyDown={event => {
      if (event.key === 'ArrowLeft') move(-1);
      if (event.key === 'ArrowRight') move(1);
    }}>
      {active && <div className="viewer">
        <div className="viewer-bar"><strong>{active.title}</strong><button type="button" aria-label={en ? 'Close' : 'Kapat'} onClick={() => dialog.current?.close()}><X /></button></div>
        <img src={active.photos[index]} alt={active.title + ' · ' + (index + 1)} />
        <div className="viewer-bar">
          <button type="button" disabled={active.photos.length < 2} aria-label={en ? 'Previous photo' : 'Önceki fotoğraf'} onClick={() => move(-1)}><ChevronLeft /></button>
          <span aria-live="polite">{index + 1} / {active.photos.length}</span>
          <button type="button" disabled={active.photos.length < 2} aria-label={en ? 'Next photo' : 'Sonraki fotoğraf'} onClick={() => move(1)}><ChevronRight /></button>
        </div>
      </div>}
    </dialog>
  </>;
}
