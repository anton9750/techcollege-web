import { useEffect, useMemo, useState, type ReactNode } from 'react';
import styled from 'styled-components';
import { DATA } from '../data';
import { useTechCollege } from '../lib/store';
import { bumpToday, LAB_KEY, LEGACY_LAB_KEY, readLocal } from '../lib/gamification';
import { navigate } from '../lib/router';
import { courseById } from '../lib/utils';
import type { Note } from '../types';
import {
  Button,
  Card,
  CheckItem,
  Chip,
  CodeBlock,
  EmptyState,
  FieldLabel,
  Grid,
  Input,
  ModalBackdrop,
  ModalHead,
  ModalPanel,
  PageSub,
  PageTitle,
  Row,
  Select,
  Spread,
  Textarea,
} from '../components/ui';

const FilterRow = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin: 18px 0;

  input[type='search'] {
    flex: 1;
    min-width: 200px;
  }
`;

const NoteCard = styled(Card)`
  cursor: pointer;

  &:hover {
    border-color: ${({ theme }) => theme.purple};
  }
`;

const BASE_CATS = ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'API', 'Exam preparation', 'Important concepts'];

export function NotesPage({ editId }: { editId?: string }): ReactNode {
  const { state, update, toast, checkAchievementsNow } = useTechCollege();
  const [q, setQ] = useState('');
  const [catFilter, setCatFilter] = useState('All categories');
  const [pinnedOnly, setPinnedOnly] = useState(false);
  const [editing, setEditing] = useState<Note | null>(null);
  const [deleteArmed, setDeleteArmed] = useState(false);

  const cats = useMemo(() => {
    const arr = BASE_CATS.slice();
    for (const c of DATA.courses) if (!arr.includes(c.cat)) arr.push(c.cat);
    return arr;
  }, []);

  useEffect(() => {
    if (!editId) return;
    const found = state.notes.find((n) => n.id === editId);
    if (found) setEditing({ ...found, tags: [...found.tags] });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editId]);

  const notes = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return state.notes
      .filter(
        (n) =>
          (catFilter === 'All categories' || n.cat === catFilter) &&
          (!pinnedOnly || n.pinned) &&
          (!needle || `${n.title} ${n.body} ${(n.tags ?? []).join(' ')}`.toLowerCase().includes(needle)),
      )
      .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.updated - a.updated);
  }, [state.notes, q, catFilter, pinnedOnly]);

  const openNew = (): void => {
    const now = Date.now();
    setEditing({
      id: 'n' + now,
      title: '',
      body: '',
      cat: 'Important concepts',
      tags: [],
      pinned: false,
      lesson: null,
      courseId: null,
      created: now,
      updated: now,
    });
    setDeleteArmed(false);
  };

  const saveEditing = (): void => {
    if (!editing) return;
    const saved: Note = {
      ...editing,
      title: editing.title.trim() || 'Untitled note',
      updated: Date.now(),
    };
    update((s) => {
      const i = s.notes.findIndex((n) => n.id === saved.id);
      if (i >= 0) s.notes[i] = saved;
      else s.notes.unshift(saved);
      bumpToday(s, 'notes');
    });
    toast('Note saved ✓', 'green');
    checkAchievementsNow();
    setEditing(null);
  };

  const deleteEditing = (): void => {
    if (!editing) return;
    if (!deleteArmed) {
      setDeleteArmed(true);
      window.setTimeout(() => setDeleteArmed(false), 3000);
      return;
    }
    update((s) => {
      s.notes = s.notes.filter((n) => n.id !== editing.id);
    });
    setEditing(null);
    toast('Note deleted.');
  };

  const openSnippetInLab = (snippetId: string): void => {
    const sn = state.snippets.find((x) => x.id === snippetId);
    if (!sn) return;
    let drafts: Record<string, string> = {};
    try {
      drafts = JSON.parse(readLocal(LAB_KEY, LEGACY_LAB_KEY) ?? '{}') as Record<string, string>;
    } catch {
      drafts = {};
    }
    const lang = (sn.lang || '').toLowerCase();
    let tab = 'js';
    if (lang.includes('typescript') || lang === 'TS') {
      drafts.ts = sn.code;
      tab = 'ts';
    } else if (lang.includes('react') || lang.includes('jsx')) {
      drafts.react = sn.code;
      tab = 'react';
    } else if (lang.includes('scss')) {
      drafts.scss = sn.code;
      tab = 'scss';
    } else if (lang.includes('html')) {
      drafts.webHtml = sn.code;
      tab = 'web';
    } else {
      drafts.js = sn.code;
      tab = 'js';
    }
    try {
      localStorage.setItem(LAB_KEY, JSON.stringify(drafts));
    } catch {
      /* ignore */
    }
    navigate(`/codelab?tab=${tab}`);
  };

  const linkedFor = (n: Note): ReactNode => {
    if (n.lesson) {
      const [cid, idxStr] = n.lesson.split(':');
      const c = courseById(cid);
      if (c) {
        return (
          <a href={`#/lesson/${c.id}/${idxStr}`} onClick={(e) => e.stopPropagation()}>
            🔗 {c.topics[Number(idxStr)]}
          </a>
        );
      }
    }
    if (n.courseId) {
      const c = courseById(n.courseId);
      if (c) {
        return (
          <a href={`#/course/${c.id}`} onClick={(e) => e.stopPropagation()}>
            🔗 {c.title}
          </a>
        );
      }
    }
    return null;
  };

  return (
    <div>
      <Spread>
        <div>
          <PageTitle style={{ margin: 0 }}>✍️ My Notes</PageTitle>
          <PageSub style={{ marginBottom: 0 }}>
            Your personal notebook — create, search, pin and tag notes, linked to courses and lessons. Stored locally
            on this device.
          </PageSub>
        </div>
        <Button type="button" onClick={openNew}>
          ＋ New note
        </Button>
      </Spread>

      <FilterRow>
        <Input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search notes…"
          aria-label="Search notes"
        />
        <Select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} aria-label="Category">
          <option>All categories</option>
          {cats.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </Select>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5 }}>
          <input type="checkbox" checked={pinnedOnly} onChange={(e) => setPinnedOnly(e.target.checked)} /> 📌 Pinned
          only
        </label>
      </FilterRow>

      {notes.length ? (
        <Grid $min="290px" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))' }}>
          {notes.map((n) => (
            <NoteCard
              key={n.id}
              role="button"
              tabIndex={0}
              onClick={() => {
                setEditing({ ...n, tags: [...n.tags] });
                setDeleteArmed(false);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') setEditing({ ...n, tags: [...n.tags] });
              }}
            >
              <Spread>
                <Chip $tone="blue">{n.cat || 'Note'}</Chip>
                {n.pinned && <span style={{ color: '#F59E0B', fontSize: 12, fontWeight: 800 }}>📌 Pinned</span>}
              </Spread>
              <h3 style={{ margin: '10px 0 4px' }}>{n.title}</h3>
              <p style={{ fontSize: 13.5, opacity: 0.85, margin: 0, whiteSpace: 'pre-wrap' }}>
                {(n.body || '').slice(0, 220)}
                {(n.body || '').length > 220 ? '…' : ''}
              </p>
              <Row style={{ marginTop: 10, fontSize: 12 }}>
                {(n.tags ?? []).map((t) => (
                  <Chip key={t}>#{t}</Chip>
                ))}
                <span>{new Date(n.updated).toLocaleDateString()}</span>
              </Row>
              {linkedFor(n) && <div style={{ marginTop: 8, fontSize: 12.5 }}>{linkedFor(n)}</div>}
            </NoteCard>
          ))}
        </Grid>
      ) : (
        <EmptyState>
          <div className="big">📝</div>
          <h3>No notes here yet</h3>
          <p>Write your first note — future you says thanks.</p>
        </EmptyState>
      )}

      <h2 style={{ margin: '36px 0 10px', fontSize: 20 }}>💾 Saved code snippets ({state.snippets.length})</h2>
      {state.snippets.length ? (
        <Grid $min="340px" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))' }}>
          {state.snippets.map((s) => (
            <Card key={s.id}>
              <Spread>
                <b style={{ fontSize: 13.5 }}>{s.title}</b>
                <span style={{ fontSize: 11.5, opacity: 0.75 }}>{s.lang || 'Code'}</span>
              </Spread>
              <CodeBlock code={s.code} lang={s.lang || 'Code'} />
              <Row>
                <Button type="button" $variant="ghost" $small onClick={() => openSnippetInLab(s.id)}>
                  Open in Code Lab
                </Button>
                <Button
                  type="button"
                  $variant="ghost"
                  $small
                  style={{ color: '#F87171' }}
                  onClick={() =>
                    update((draft) => {
                      draft.snippets = draft.snippets.filter((x) => x.id !== s.id);
                    })
                  }
                >
                  Delete
                </Button>
              </Row>
            </Card>
          ))}
        </Grid>
      ) : (
        <p style={{ fontSize: 13.5, opacity: 0.85 }}>
          No snippets saved yet — use “Save snippet” on any lesson code block or in the Code Lab.
        </p>
      )}

      {editing && (
        <ModalBackdrop
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditing(null);
          }}
        >
          <ModalPanel style={{ maxWidth: 720 }} role="dialog" aria-label="Edit note">
            <ModalHead>
              <b>✏️ Edit note</b>
              <span style={{ flex: 1 }} />
              <Button type="button" $variant="ghost" $small onClick={() => setEditing(null)}>
                ✕
              </Button>
            </ModalHead>
            <div style={{ padding: 18 }}>
              <FieldLabel>Title</FieldLabel>
              <Input
                type="text"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                style={{ width: '100%' }}
                autoFocus
              />
              <Grid $min="200px" $cols="1fr 1fr" style={{ marginTop: 12 }}>
                <div>
                  <FieldLabel>Category</FieldLabel>
                  <Select
                    value={editing.cat}
                    onChange={(e) => setEditing({ ...editing, cat: e.target.value })}
                    style={{ width: '100%' }}
                  >
                    {cats.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </Select>
                </div>
                <div>
                  <FieldLabel>Tags (comma separated)</FieldLabel>
                  <Input
                    type="text"
                    value={(editing.tags ?? []).join(', ')}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        tags: e.target.value.split(',').map((t) => t.trim()).filter(Boolean),
                      })
                    }
                    style={{ width: '100%' }}
                  />
                </div>
              </Grid>
              <FieldLabel style={{ marginTop: 12 }}>Note</FieldLabel>
              <Textarea
                rows={9}
                value={editing.body}
                onChange={(e) => setEditing({ ...editing, body: e.target.value })}
                placeholder="Write in plain text. Code blocks work too — monospaced rendering when viewed."
              />
              <CheckItem $done={editing.pinned}>
                <input
                  type="checkbox"
                  checked={editing.pinned}
                  onChange={(e) => setEditing({ ...editing, pinned: e.target.checked })}
                />
                <span>📌 Pin this note</span>
              </CheckItem>
              <Row style={{ marginTop: 14 }}>
                <Button type="button" $variant="green" onClick={saveEditing}>
                  Save note
                </Button>
                <Button type="button" $variant="ghost" onClick={() => setEditing(null)}>
                  Cancel
                </Button>
                <span style={{ flex: 1 }} />
                <Button type="button" $variant="red" $small onClick={deleteEditing}>
                  {deleteArmed ? 'Click again to delete' : 'Delete'}
                </Button>
              </Row>
            </div>
          </ModalPanel>
        </ModalBackdrop>
      )}
    </div>
  );
}
