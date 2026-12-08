'use client';

import { useEffect, useMemo, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { CATEGORIES, OFFERS, slugify, formatDate } from '@/lib/site';
import HomeEditor from '@/components/HomeEditor';

const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const BGS = ['papaye', 'citron', 'vert', 'lavande', 'rose', 'noir'];
const SHAPES = ['star', 'circle', 'arch', 'squircle', 'tri', 'plus'];
const FIELDS =
  'id, created_by, slug, title, excerpt, content, category, author_name, author_role, cover_image, cover_bg, cover_shape, cta_variant, published, published_at, seo_title, seo_description';

const EMPTY = {
  id: null,
  slug: '',
  title: '',
  excerpt: '',
  content: '',
  category: 'guides',
  author_name: '',
  author_role: '',
  cover_image: '',
  cover_bg: 'papaye',
  cover_shape: 'star',
  cta_variant: 'quote',
  published: false,
  seo_title: '',
  seo_description: '',
};

// What the public blog does with a post: live, waiting for its date, or hidden.
function status(p) {
  if (!p.published) return { kind: 'draft', label: 'Draft (not on the blog)' };
  if (new Date(p.published_at) > new Date()) return { kind: 'sched', label: `Scheduled · ${formatDate(p.published_at)}` };
  return { kind: 'live', label: `Live · ${formatDate(p.published_at)}` };
}

export default function PostEditor() {
  // A logged-in browser client, separate from the read-only server client in lib/supabase.js.
  const db = useMemo(
    () => (URL_ && KEY ? createClient(URL_, KEY, { auth: { persistSession: true, storageKey: 'dotwrap-admin' } }) : null),
    []
  );
  const [session, setSession] = useState(undefined);

  useEffect(() => {
    if (!db) return;
    db.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = db.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, [db]);

  if (!db) {
    return (
      <Shell>
        <p className="adm__msg adm__msg--err">Supabase isn't configured. Add the keys from .env.example first.</p>
      </Shell>
    );
  }
  if (session === undefined) return <Shell />;
  if (!session) return <Login db={db} />;
  return <Dashboard db={db} session={session} />;
}

function Shell({ children, wide }) {
  return (
    <section className={`adm wrap ${wide ? 'adm--wide' : ''}`}>
      <h1 className="adm__h">dotwrap admin</h1>
      {children}
    </section>
  );
}

// Logged in: "Blog posts" for every editor, "Home page" for site admins (supabase/home.sql).
function Dashboard({ db, session }) {
  const [tab, setTab] = useState('posts');
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    db.rpc('is_site_admin').then(({ data }) => setIsAdmin(data === true));
  }, [db]);

  return (
    <Shell wide>
      <div className="adm__bar">
        <span>
          Logged in as <b>{session.user.email}</b>
          {isAdmin && ' · site admin'}
        </span>
        <button className="adm__link" onClick={() => db.auth.signOut()}>
          Log out
        </button>
      </div>
      <div className="adm__tabs" role="tablist">
        <button role="tab" aria-selected={tab === 'posts'} className={tab === 'posts' ? 'is-on' : ''} onClick={() => setTab('posts')}>
          Blog posts
        </button>
        <button role="tab" aria-selected={tab === 'home'} className={tab === 'home' ? 'is-on' : ''} onClick={() => setTab('home')}>
          Home page
        </button>
      </div>
      {tab === 'posts' ? <Editor db={db} session={session} isAdmin={isAdmin} /> : <HomeEditor db={db} session={session} isAdmin={isAdmin} />}
    </Shell>
  );
}

function Login({ db }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setError('');
    const { error } = await db.auth.signInWithPassword({ email: f.get('email'), password: f.get('password') });
    if (error) setError(error.message);
    setBusy(false);
  }

  return (
    <Shell>
      <form className="adm__card adm__login" onSubmit={submit}>
        <label className="adm__f">
          <span>Email</span>
          <input name="email" type="email" autoComplete="username" required />
        </label>
        <label className="adm__f">
          <span>Password</span>
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
        {error && <p className="adm__msg adm__msg--err">{error}</p>}
        <button className="adm__btn" disabled={busy}>
          {busy ? 'Logging in…' : 'Log in'}
        </button>
      </form>
    </Shell>
  );
}

function Editor({ db, session, isAdmin }) {
  const [posts, setPosts] = useState([]);
  const [post, setPost] = useState(EMPTY);
  const [slugTouched, setSlugTouched] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const [allowed, setAllowed] = useState(true);
  const [loadError, setLoadError] = useState('');
  const mine = (p) => p.created_by === session.user.id;
  const canEdit = (p) => isAdmin || mine(p);

  async function load() {
    const [{ data: ok, error: e1 }, { data, error }] = await Promise.all([
      db.rpc('is_editor'),
      db.from('posts').select(FIELDS).order('created_at', { ascending: false }),
    ]);
    setAllowed(ok === true);
    const err = e1 || error;
    setLoadError(err ? `Couldn't load posts: ${err.message}` : '');
    if (!error) setPosts(data);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const set = (k) => (e) => {
    const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setPost((p) => {
      const next = { ...p, [k]: v };
      if (k === 'title' && !slugTouched && !p.id) next.slug = slugify(v);
      return next;
    });
  };

  function edit(p) {
    setPost(Object.fromEntries(Object.entries({ ...EMPTY, ...p }).map(([k, v]) => [k, v ?? EMPTY[k]])));
    setSlugTouched(true);
    setMsg(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function fresh() {
    setPost(EMPTY);
    setSlugTouched(false);
    setMsg(null);
  }

  async function save(e) {
    e.preventDefault();
    if (!post.title.trim() || !post.slug.trim()) {
      setMsg({ err: true, text: 'Title and URL are required.' });
      return;
    }
    setBusy(true);
    setMsg(null);
    const { id, ...fields } = post;
    const row = {
      ...fields,
      slug: slugify(fields.slug),
      author_name: fields.author_name.trim() || 'dotwrap team',
      cover_image: fields.cover_image.trim() || null,
      seo_title: fields.seo_title.trim() || null,
      seo_description: fields.seo_description.trim() || null,
    };
    // published_at is stamped by the database when a post is first published (supabase/editors.sql).
    delete row.published_at;

    const q = id
      ? db.from('posts').update(row).eq('id', id).select(FIELDS).single()
      : db.from('posts').insert({ ...row, created_by: session.user.id }).select(FIELDS).single();
    const { data, error } = await q;
    setBusy(false);

    if (error) {
      const text =
        error.code === '23505'
          ? 'That URL is already used by another post. Change the URL field.'
          : error.code === '42501'
            ? `Database refused the save (${error.message}). Check that supabase/editors.sql was run and this account is in the editors table.`
            : error.message;
      setMsg({ err: true, text });
      return;
    }
    setPost({ ...post, ...data });
    setSlugTouched(true);
    // Refresh the cached blog pages now instead of waiting up to a minute.
    await fetch('/api/revalidate', {
      method: 'POST',
      headers: { Authorization: `Bearer ${session.access_token}` },
    }).catch(() => {});
    setMsg({
      text: data.published
        ? 'Saved and published. It is live on the blog now.'
        : 'Saved as a draft. Tick "Published" when it is ready.',
      slug: data.published ? data.slug : null,
    });
    load();
  }

  return (
    <>
      {loadError && <p className="adm__msg adm__msg--err">{loadError}</p>}

      {!allowed && !loadError && (
        <p className="adm__msg adm__msg--err">
          This account isn't an editor yet, so it can't save posts. Ask the site owner to run{' '}
          <code>npm run create-editor</code> for it.
        </p>
      )}

      <div className="adm__cols">
        <form className="adm__card" onSubmit={save}>
          <h2 className="adm__h2">{post.id ? 'Edit post' : 'New post'}</h2>

          <label className="adm__f">
            <span>Title *</span>
            <input value={post.title} onChange={set('title')} required maxLength={200} />
          </label>
          <label className="adm__f">
            <span>URL *</span>
            <div className="adm__slug">
              <em>/blog/</em>
              <input
                value={post.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  set('slug')(e);
                }}
                required
              />
            </div>
          </label>
          <label className="adm__f">
            <span>Short summary (shown on cards)</span>
            <textarea rows={2} value={post.excerpt} onChange={set('excerpt')} maxLength={300} />
          </label>
          <label className="adm__f">
            <span>Article (Markdown, use "## Heading" for sections)</span>
            <textarea rows={18} className="adm__md" value={post.content} onChange={set('content')} />
          </label>

          <div className="adm__row">
            <label className="adm__f">
              <span>Category</span>
              <select value={post.category} onChange={set('category')}>
                {Object.entries(CATEGORIES).map(([k, c]) => (
                  <option key={k} value={k}>
                    {c.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="adm__f">
              <span>Offer this post pushes</span>
              <select value={post.cta_variant} onChange={set('cta_variant')}>
                {Object.entries(OFFERS).map(([k, o]) => (
                  <option key={k} value={k}>
                    {o.kicker}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="adm__row">
            <label className="adm__f">
              <span>Author name</span>
              <input value={post.author_name} onChange={set('author_name')} placeholder="dotwrap team" />
            </label>
            <label className="adm__f">
              <span>Author role</span>
              <input value={post.author_role} onChange={set('author_role')} placeholder="Print studio" />
            </label>
          </div>

          <label className="adm__f">
            <span>Cover image URL (optional, leave empty for a colour tile)</span>
            <input type="url" value={post.cover_image} onChange={set('cover_image')} placeholder="https://…" />
          </label>
          <div className="adm__row">
            <label className="adm__f">
              <span>Tile colour</span>
              <select value={post.cover_bg} onChange={set('cover_bg')}>
                {BGS.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </label>
            <label className="adm__f">
              <span>Tile shape</span>
              <select value={post.cover_shape} onChange={set('cover_shape')}>
                {SHAPES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
          </div>

          <details className="adm__more">
            <summary>SEO (optional)</summary>
            <label className="adm__f">
              <span>SEO title</span>
              <input value={post.seo_title} onChange={set('seo_title')} maxLength={70} />
            </label>
            <label className="adm__f">
              <span>SEO description</span>
              <textarea rows={2} value={post.seo_description} onChange={set('seo_description')} maxLength={160} />
            </label>
          </details>

          <label className="adm__check">
            <input type="checkbox" checked={post.published} onChange={set('published')} />
            <span>Published (visible on the blog)</span>
          </label>

          {msg && (
            <p className={`adm__msg ${msg.err ? 'adm__msg--err' : ''}`} role="status">
              {msg.text}{' '}
              {msg.slug && (
                <a href={`/blog/${msg.slug}`} target="_blank" rel="noreferrer">
                  View post ↗
                </a>
              )}
            </p>
          )}

          <div className="adm__actions">
            <button className="adm__btn" disabled={busy || !allowed}>
              {busy ? 'Saving…' : post.id ? 'Save changes' : 'Save post'}
            </button>
            {post.id && (
              <button type="button" className="adm__link" onClick={fresh}>
                + Start a new post
              </button>
            )}
          </div>
        </form>

        <aside className="adm__card adm__list">
          <h2 className="adm__h2">All posts</h2>
          {posts.length === 0 ? (
            <p className="adm__muted">Nothing yet.</p>
          ) : (
            <ul>
              {posts.map((p) => {
                const s = status(p);
                return (
                  <li key={p.id}>
                    <button
                      className={post.id === p.id ? 'is-on' : ''}
                      onClick={() => canEdit(p) && edit(p)}
                      disabled={!canEdit(p)}
                      title={canEdit(p) ? 'Edit' : 'Written by someone else: view only'}
                    >
                      <b>{p.title}</b>
                      <small>
                        <span className={`adm__st adm__st--${s.kind}`}>{s.label}</span>
                        {!mine(p) && (isAdmin ? ' · by another editor' : ' · not yours')}
                      </small>
                    </button>
                    {s.kind === 'live' && (
                      <a className="adm__view" href={`/blog/${p.slug}`} target="_blank" rel="noreferrer">
                        View ↗
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </aside>
      </div>
    </>
  );
}
