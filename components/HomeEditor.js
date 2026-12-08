'use client';

// /admin → "Home page": edit every text, list and image on the homepage.
// The form is built from HOME_SECTIONS (lib/home-content.js); the result is saved as one JSON row
// in Supabase (site_content, key 'home') and the homepage is refreshed right after.
import { useEffect, useState } from 'react';
import { HOME_DEFAULTS, HOME_SECTIONS, PALETTE, SHAPES, mergeHome } from '@/lib/home-content';

const clone = (v) => JSON.parse(JSON.stringify(v));
const BLANK_TYPES = ['text', 'textarea', 'image', 'video', 'number'];

export default function HomeEditor({ db, session, isAdmin }) {
  const [content, setContent] = useState(null);
  const [saved, setSaved] = useState(null);
  const [section, setSection] = useState(HOME_SECTIONS[0].key);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [updatedAt, setUpdatedAt] = useState(null);
  const dirty = content && saved && JSON.stringify(content) !== saved;

  async function load() {
    const { data, error } = await db.from('site_content').select('data, updated_at').eq('key', 'home').maybeSingle();
    if (error) {
      setLoadError(
        error.code === '42P01' || /site_content/.test(error.message)
          ? 'The homepage table is missing. Run supabase/home.sql in Supabase → SQL Editor first.'
          : `Couldn't load the homepage content: ${error.message}`
      );
    } else setLoadError('');
    const merged = mergeHome(data?.data);
    setContent(merged);
    setSaved(JSON.stringify(merged));
    setUpdatedAt(data?.updated_at || null);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Warn before leaving with unsaved changes.
  useEffect(() => {
    if (!dirty) return;
    const warn = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    addEventListener('beforeunload', warn);
    return () => removeEventListener('beforeunload', warn);
  }, [dirty]);

  async function save() {
    setBusy(true);
    setMsg(null);
    const { data, error } = await db
      .from('site_content')
      .upsert({ key: 'home', data: content, updated_by: session.user.id })
      .select('updated_at')
      .single();
    setBusy(false);
    if (error) {
      setMsg({
        err: true,
        text:
          error.code === '42501'
            ? `Database refused the save (${error.message}). This account needs site-admin rights: run supabase/home.sql, then npm run create-editor -- ${session.user.email} --admin`
            : error.message,
      });
      return;
    }
    setSaved(JSON.stringify(content));
    setUpdatedAt(data.updated_at);
    await fetch('/api/revalidate', { method: 'POST', headers: { Authorization: `Bearer ${session.access_token}` } }).catch(() => {});
    setMsg({ text: 'Saved. The homepage is updated.' });
  }

  if (!isAdmin) {
    return (
      <p className="adm__msg adm__msg--err">
        Only site admins can edit the homepage. Run <code>supabase/home.sql</code> in Supabase, then{' '}
        <code>npm run create-editor -- {session.user.email} --admin</code>, and reload this page.
      </p>
    );
  }
  if (!content) return <p className="adm__muted">Loading…</p>;

  const def = HOME_SECTIONS.find((s) => s.key === section);
  const setSectionValue = (v) => setContent((c) => ({ ...c, [section]: v }));
  const ctx = { db, services: (content.services.items || []).map((s) => s.title).filter(Boolean) };

  return (
    <div className="adm__home">
      <nav className="adm__card adm__secnav" aria-label="Homepage sections">
        {HOME_SECTIONS.map((s) => (
          <button key={s.key} className={s.key === section ? 'is-on' : ''} onClick={() => setSection(s.key)}>
            {s.label}
            {content[s.key]?.hidden && <small> · hidden</small>}
          </button>
        ))}
        <a className="adm__link" href="/" target="_blank" rel="noreferrer">
          View homepage ↗
        </a>
      </nav>

      <div className="adm__card adm__panel">
        <div className="adm__panelhead">
          <h2 className="adm__h2">{def.label}</h2>
          <button
            type="button"
            className="adm__link"
            onClick={() => {
              if (confirm(`Put "${def.label}" back to the original content? (Nothing is saved until you click Save.)`))
                setSectionValue(clone(HOME_DEFAULTS[section]));
            }}
          >
            Reset to original
          </button>
        </div>
        {def.note && <p className="adm__note">{def.note}</p>}
        {loadError && <p className="adm__msg adm__msg--err">{loadError}</p>}

        <Fields fields={def.fields} value={content[section]} onChange={setSectionValue} ctx={ctx} />

        <div className="adm__savebar">
          {msg && (
            <p className={`adm__msg ${msg.err ? 'adm__msg--err' : ''}`} role="status">
              {msg.text}{' '}
              {!msg.err && (
                <a href="/" target="_blank" rel="noreferrer">
                  View ↗
                </a>
              )}
            </p>
          )}
          <div className="adm__actions">
            <button className="adm__btn" onClick={save} disabled={busy || !dirty}>
              {busy ? 'Saving…' : dirty ? 'Save homepage' : 'All changes saved'}
            </button>
            {dirty && (
              <button type="button" className="adm__link" onClick={() => setContent(JSON.parse(saved))}>
                Discard changes
              </button>
            )}
            {updatedAt && <span className="adm__muted">Last saved {new Date(updatedAt).toLocaleString()}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}

function visible(f, value) {
  return !f.when || Object.entries(f.when).every(([k, v]) => (value?.[k] ?? '') === v);
}

function Fields({ fields, value = {}, onChange, ctx }) {
  return (
    <div className="adm__grid">
      {fields
        .filter((f) => visible(f, value))
        .map((f) => (
          <Field key={f.k} f={f} v={value[f.k]} set={(nv) => onChange({ ...value, [f.k]: nv })} ctx={ctx} />
        ))}
    </div>
  );
}

function Field({ f, v, set, ctx }) {
  const cls = `adm__f ${f.half ? 'adm__f--half' : ''}`;
  const val = v ?? '';

  if (f.type === 'list') return <ListField f={f} items={Array.isArray(v) ? v : []} set={set} ctx={ctx} />;
  if (f.type === 'group')
    return (
      <fieldset className="adm__group">
        <legend>{f.label}</legend>
        <Fields fields={f.fields} value={v || {}} onChange={set} ctx={ctx} />
      </fieldset>
    );
  if (f.type === 'checkbox')
    return (
      <label className="adm__check adm__f--full">
        <input type="checkbox" checked={!!v} onChange={(e) => set(e.target.checked)} />
        <span>{f.label}</span>
      </label>
    );

  let input;
  switch (f.type) {
    case 'textarea':
      input = <textarea rows={f.k === 'title' ? 2 : 3} value={val} onChange={(e) => set(e.target.value)} />;
      break;
    case 'lines':
      input = (
        <textarea
          rows={Math.max(3, (Array.isArray(v) ? v.length : 0) + 1)}
          value={Array.isArray(v) ? v.join('\n') : val}
          onChange={(e) => set(e.target.value.split('\n'))}
        />
      );
      break;
    case 'number':
      input = <input type="number" step="any" value={val} onChange={(e) => set(e.target.value)} />;
      break;
    case 'color':
      input = <ColorInput value={val} set={set} />;
      break;
    case 'palette':
      input = (
        <div className="adm__swatchsel">
          <i style={{ background: `var(--${PALETTE.includes(val) ? val : 'papaye'})` }} />
          <select value={val} onChange={(e) => set(e.target.value)}>
            {PALETTE.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </div>
      );
      break;
    case 'shape':
      input = (
        <select value={val} onChange={(e) => set(e.target.value)}>
          {SHAPES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      );
      break;
    case 'select':
      input = (
        <select value={val} onChange={(e) => set(e.target.value)}>
          {f.options.map((o) => (
            <option key={o} value={o}>
              {f.labels?.[o] || o || '(none)'}
            </option>
          ))}
        </select>
      );
      break;
    case 'service':
      input = (
        <select value={val} onChange={(e) => set(e.target.value)}>
          {!ctx.services.includes(val) && <option value={val}>{val || '(choose)'}</option>}
          {ctx.services.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      );
      break;
    case 'image':
    case 'video':
      input = <MediaInput kind={f.type} value={val} set={set} db={ctx.db} />;
      break;
    default:
      input = <input value={val} onChange={(e) => set(e.target.value)} />;
  }
  // Inputs with their own buttons sit in a <div> so clicks on those buttons don't bounce to the first input.
  const Tag = ['image', 'video', 'color', 'palette'].includes(f.type) ? 'div' : 'label';
  return (
    <Tag className={cls}>
      <span>{f.label}</span>
      {input}
    </Tag>
  );
}

function ColorInput({ value, set }) {
  const full = /^#[0-9a-f]{6}$/i.test(value)
    ? value
    : /^#[0-9a-f]{3}$/i.test(value)
      ? '#' + [...value.slice(1)].map((c) => c + c).join('')
      : '#000000';
  return (
    <div className="adm__color">
      <input type="color" value={full} onChange={(e) => set(e.target.value.toUpperCase())} aria-label="Pick a colour" />
      <input value={value} onChange={(e) => set(e.target.value)} placeholder="#BCA8D1" />
    </div>
  );
}

function MediaInput({ kind, value, set, db }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  async function upload(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const max = kind === 'video' ? 50 : 8;
    if (file.size > max * 1024 * 1024) {
      setErr(`That file is over ${max} MB. Use a smaller one.`);
      return;
    }
    setBusy(true);
    setErr('');
    const ext = (file.name.split('.').pop() || 'bin').toLowerCase().replace(/[^a-z0-9]/g, '');
    const path = `home/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await db.storage.from('site').upload(path, file, { contentType: file.type, upsert: false });
    setBusy(false);
    if (error) {
      setErr(`Upload failed: ${error.message}. Did you run supabase/home.sql?`);
      return;
    }
    set(db.storage.from('site').getPublicUrl(path).data.publicUrl);
  }

  return (
    <div className="adm__media">
      {value && kind === 'image' && <img src={value} alt="" />}
      <div className="adm__mediarow">
        <input value={value} onChange={(e) => set(e.target.value)} placeholder="https://… or /home/photo.jpg" />
        <label className={`adm__upload ${busy ? 'is-busy' : ''}`}>
          {busy ? 'Uploading…' : 'Upload'}
          <input type="file" accept={kind === 'video' ? 'video/mp4,video/webm' : 'image/*'} onChange={upload} disabled={busy} hidden />
        </label>
        {value && (
          <button type="button" className="adm__icon" onClick={() => set('')} title="Remove">
            ✕
          </button>
        )}
      </div>
      {err && <small className="adm__err">{err}</small>}
    </div>
  );
}

function itemTitle(f, it) {
  for (const x of f.fields) {
    const v = it?.[x.k];
    if (typeof v === 'string' && v.trim() && !['color', 'palette', 'shape', 'select', 'image', 'video'].includes(x.type)) return v;
  }
  return `${f.item || 'Item'} (empty)`;
}

function ListField({ f, items, set, ctx }) {
  const [open, setOpen] = useState(null);

  function add() {
    // Start from the last item so colours and shapes look right, with its texts and pictures cleared.
    const base = items.length ? clone(items[items.length - 1]) : {};
    const next = {};
    for (const x of f.fields) {
      if (BLANK_TYPES.includes(x.type || 'text')) next[x.k] = '';
      else if (x.type === 'lines' || x.type === 'list') next[x.k] = [];
      else if (x.type === 'checkbox') next[x.k] = false;
      else next[x.k] = base[x.k] ?? (x.type === 'select' ? x.options[0] : x.type === 'shape' ? SHAPES[0] : x.type === 'palette' ? PALETTE[0] : '');
    }
    set([...items, next]);
    setOpen(items.length);
  }
  const move = (i, d) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const n = [...items];
    [n[i], n[j]] = [n[j], n[i]];
    set(n);
    setOpen(open === i ? j : open === j ? i : open);
  };
  const remove = (i) => {
    if (!confirm(`Delete "${itemTitle(f, items[i])}"?`)) return;
    set(items.filter((_, k) => k !== i));
    setOpen(null);
  };

  return (
    <div className="adm__list2 adm__f--full">
      <p className="adm__listlabel">
        {f.label} <small>({items.length})</small>
      </p>
      {items.map((it, i) => (
        <div key={i} className={`adm__item ${open === i ? 'is-open' : ''}`}>
          <div className="adm__itemhead">
            <button type="button" className="adm__itemtitle" onClick={() => setOpen(open === i ? null : i)}>
              <span className="adm__chev">{open === i ? '▾' : '▸'}</span>
              {i + 1}. {itemTitle(f, it)}
            </button>
            <button type="button" className="adm__icon" onClick={() => move(i, -1)} disabled={i === 0} title="Move up">
              ↑
            </button>
            <button type="button" className="adm__icon" onClick={() => move(i, 1)} disabled={i === items.length - 1} title="Move down">
              ↓
            </button>
            <button type="button" className="adm__icon adm__icon--del" onClick={() => remove(i)} title="Delete">
              ✕
            </button>
          </div>
          {open === i && (
            <div className="adm__itembody">
              <Fields fields={f.fields} value={it} onChange={(nv) => set(items.map((x, k) => (k === i ? nv : x)))} ctx={ctx} />
            </div>
          )}
        </div>
      ))}
      <button type="button" className="adm__add" onClick={add}>
        + Add {(f.item || 'item').toLowerCase()}
      </button>
    </div>
  );
}
