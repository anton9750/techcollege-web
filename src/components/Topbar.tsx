import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import styled from 'styled-components';
import { DATA } from '../data';
import { useTechCollege } from '../lib/store';
import { levelInfo } from '../lib/utils';
import { navigate } from '../lib/router';

/* ------------------------------- styled ------------------------------- */

const TopbarEl = styled.header`
  position: sticky;
  top: 0;
  z-index: 200;
  background: color-mix(in srgb, ${({ theme }) => theme.bg2} 92%, transparent);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid ${({ theme }) => theme.border};
`;

const TopbarIn = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 10px 18px;

  @media (max-width: 560px) {
    padding: 9px 12px;
    gap: 8px;
  }
`;

const Logo = styled.a`
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: ${({ theme }) => theme.text};
  font-weight: 800;
  font-size: 18px;
  letter-spacing: -0.02em;
  white-space: nowrap;

  @media (max-width: 560px) {
    font-size: 16px;
  }
`;

const LogoMark = styled.span`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: linear-gradient(135deg, ${({ theme }) => theme.purple}, ${({ theme }) => theme.blue});
  display: grid;
  place-items: center;
  font-size: 19px;
  color: #fff;
  box-shadow: 0 6px 16px rgba(139, 92, 246, 0.45);
`;

const LogoName = styled.span`
  em {
    font-style: normal;
    background: linear-gradient(90deg, ${({ theme }) => theme.purple2}, ${({ theme }) => theme.blue});
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
`;

const MainNav = styled.nav`
  display: flex;
  gap: 2px;
  margin-left: 8px;
  overflow-x: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  a {
    color: ${({ theme }) => theme.muted};
    text-decoration: none;
    padding: 7px 11px;
    border-radius: 9px;
    font-size: 13.5px;
    font-weight: 600;
    white-space: nowrap;
    transition: all 0.15s ease;

    &:hover {
      color: ${({ theme }) => theme.text};
      background: ${({ theme }) => theme.card};
    }
    &.active {
      color: #fff;
      background: linear-gradient(135deg, ${({ theme }) => theme.purpleDark}, #7c3aed);
    }
  }

  @media (max-width: 900px) {
    display: none;
  }
`;

const MobileNav = styled.nav<{ $open: boolean }>`
  display: ${({ $open }) => ($open ? 'flex' : 'none')};
  border-top: 1px solid ${({ theme }) => theme.border};
  padding: 8px 12px;
  flex-wrap: wrap;
  gap: 6px;

  a {
    color: ${({ theme }) => theme.muted};
    text-decoration: none;
    padding: 7px 11px;
    border-radius: 9px;
    font-size: 13.5px;
    font-weight: 600;
    background: ${({ theme }) => theme.card};

    &.active {
      color: #fff;
      background: ${({ theme }) => theme.purple};
    }
  }

  @media (min-width: 901px) {
    display: none;
  }
`;

const TopTools = styled.div`
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const ToolBtn = styled.button`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
  color: ${({ theme }) => theme.text};
  border-radius: 10px;
  padding: 8px 11px;
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 7px;
  transition: all 0.15s ease;
  cursor: pointer;

  &:hover {
    color: ${({ theme }) => theme.purple2};
    border-color: ${({ theme }) => theme.purple};
  }
`;

const XPill = styled(ToolBtn)`
  background: linear-gradient(135deg, #3b2a63, #241a47);
  border-color: #4c3a8a;
  color: #ddd6fe;
  font-weight: 800;
`;

const LevelPill = styled(ToolBtn)`
  background: linear-gradient(135deg, #14532d, #052e16);
  border-color: #166534;
  color: #bbf7d0;
  font-weight: 800;

  @media (max-width: 560px) {
    display: none;
  }
`;

const StreakPill = styled(ToolBtn)`
  background: #2a1d05;
  border-color: #92400e;
  color: #fde68a;
  font-weight: 800;

  @media (max-width: 900px) {
    display: none;
  }
`;

const AvatarBtn = styled.button`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, ${({ theme }) => theme.blue}, ${({ theme }) => theme.purple});
  display: grid;
  place-items: center;
  font-size: 16px;
  border: 2px solid ${({ theme }) => theme.border};
  cursor: pointer;
`;

const MenuBtn = styled(ToolBtn)`
  display: none;

  @media (max-width: 900px) {
    display: flex;
  }
`;

const NotifWrap = styled.span`
  position: relative;
`;

const BadgeDot = styled.span`
  position: absolute;
  top: 4px;
  right: 4px;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: ${({ theme }) => theme.red};
`;

const NotifPanel = styled.div`
  position: absolute;
  top: 58px;
  right: 14px;
  width: min(360px, 92vw);
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 14px;
  box-shadow: ${({ theme }) => theme.shadow};
  z-index: 600;
  max-height: 70vh;
  overflow: auto;
`;

const NotifItem = styled.div`
  padding: 10px 14px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  font-size: 13.5px;
`;

const HideMobile = styled.span`
  @media (max-width: 900px) {
    display: none;
  }
`;

/* ------------------------------ search modal ------------------------------ */

const SearchBackdrop = styled.div`
  position: fixed;
  inset: 0;
  background: ${({ theme }) => theme.overlay};
  backdrop-filter: blur(4px);
  z-index: 500;
  display: grid;
  place-items: start center;
  padding: 12vh 16px 16px;
`;

const SearchPanel = styled.div`
  width: 100%;
  max-width: 640px;
  max-height: 76vh;
  overflow: auto;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  box-shadow: ${({ theme }) => theme.shadow};
`;

const SearchInput = styled.input`
  width: 100%;
  background: ${({ theme }) => theme.card2};
  border: none;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  color: ${({ theme }) => theme.text};
  padding: 16px 18px;
  font-size: 16px;
  border-radius: 16px 16px 0 0;

  &:focus {
    outline: none;
  }
`;

const SearchResult = styled.button<{ $active?: boolean }>`
  display: block;
  width: 100%;
  text-align: left;
  background: ${({ theme, $active }) => ($active ? theme.card2 : 'transparent')};
  border: none;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  color: ${({ theme }) => theme.text};
  padding: 12px 18px;
  cursor: pointer;
`;

interface SearchEntry {
  kind: string;
  title: string;
  sub: string;
  href: string;
}

function useSearchIndex(): SearchEntry[] {
  const { state } = useTechCollege();
  return useMemo(() => {
    const entries: SearchEntry[] = [];
    const PAGES: Array<[string, string]> = [
      ['Dashboard', '#/dashboard'],
      ['Academy', '#/academy'],
      ['Study Room', '#/study'],
      ['Practice Room', '#/practice'],
      ['Code Lab — Web (HTML+CSS+JS)', '#/codelab?tab=web'],
      ['Code Lab — JavaScript', '#/codelab?tab=js'],
      ['Code Lab — TypeScript', '#/codelab?tab=ts'],
      ['Code Lab — React (JSX)', '#/codelab?tab=react'],
      ['Code Lab — SCSS', '#/codelab?tab=scss'],
      ['Code Lab — Tailwind', '#/codelab?tab=tailwind'],
      ['Code Lab — JSON', '#/codelab?tab=json'],
      ['Code Lab — API Playground', '#/codelab?tab=api'],
      ['Knowledge Base', '#/kb'],
      ['My Notes', '#/notes'],
      ['Projects', '#/projects'],
      ['Achievements', '#/achievements'],
      ['Exam Prep', '#/exam-prep'],
      ['GitHub Studio', '#/github'],
      ['Profile', '#/profile'],
    ];
    for (const [title, href] of PAGES) entries.push({ kind: 'Page', title, sub: 'TechCollege Web page', href });
    for (const c of DATA.courses) {
      entries.push({ kind: 'Course', title: c.icon + ' ' + c.title, sub: c.cat, href: `#/course/${c.id}` });
      c.topics.forEach((t, i) => {
        entries.push({
          kind: 'Lesson',
          title: t,
          sub: `${c.title} · Lesson ${i + 1}`,
          href: `#/lesson/${c.id}/${i}`,
        });
      });
    }
    for (const ch of DATA.challenges) {
      entries.push({ kind: 'Challenge', title: '💪 ' + ch.title, sub: `${ch.cat} · +${ch.xp} XP`, href: `#/challenge/${ch.id}` });
    }
    for (const f of DATA.functions) {
      entries.push({ kind: 'Function', title: 'ƒ ' + f.name, sub: `${f.cat} · ${f.lang}`, href: `#/kb?func=${encodeURIComponent(f.name)}` });
    }
    for (const k of DATA.kb) {
      entries.push({ kind: 'Concept', title: '📖 ' + k.title, sub: k.cat, href: `#/kb?topic=${encodeURIComponent(k.title)}` });
    }
    for (const p of DATA.projects) {
      entries.push({ kind: 'Project', title: '🚀 ' + p.title, sub: p.lvl, href: `#/project/${p.id}` });
    }
    for (const n of state.notes) {
      entries.push({ kind: 'Note', title: '✍️ ' + n.title, sub: n.cat || 'Note', href: '#/notes' });
    }
    return entries;
  }, [state.notes]);
}

function SearchModal({ onClose }: { onClose: () => void }): ReactNode {
  const index = useSearchIndex();
  const [q, setQ] = useState('');
  const [selected, setSelected] = useState(0);

  const results = useMemo(() => {
    const tokens = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return index.slice(0, 12);
    return index
      .filter((e) => tokens.every((tok) => `${e.title} ${e.sub} ${e.kind}`.toLowerCase().includes(tok)))
      .slice(0, 30);
  }, [index, q]);

  useEffect(() => setSelected(0), [q]);

  const go = (entry: SearchEntry): void => {
    onClose();
    navigate(entry.href.replace(/^#/, ''));
  };

  const onInputKey = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelected((s) => Math.min(results.length - 1, s + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelected((s) => Math.max(0, s - 1));
    } else if (e.key === 'Enter') {
      const entry = results[selected];
      if (entry) go(entry);
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <SearchBackdrop onClick={onClose}>
      <SearchPanel onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Global search">
        <SearchInput
          autoFocus
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={onInputKey}
          placeholder="Search courses, lessons, challenges, functions, notes…"
          aria-label="Search everything"
        />
        {results.length ? (
          results.map((r, i) => (
            <SearchResult
              key={`${r.href}-${i}`}
              type="button"
              $active={i === selected}
              onMouseEnter={() => setSelected(i)}
              onClick={() => go(r)}
            >
              <div style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: '.06em', textTransform: 'uppercase', opacity: 0.65 }}>
                {r.kind}
              </div>
              <div style={{ fontWeight: 600 }}>{r.title}</div>
              <div style={{ fontSize: 12.5, opacity: 0.7 }}>{r.sub}</div>
            </SearchResult>
          ))
        ) : (
          <div style={{ padding: 22, textAlign: 'center' }}>No matches for “{q}”.</div>
        )}
      </SearchPanel>
    </SearchBackdrop>
  );
}

/* --------------------------------- topbar --------------------------------- */

const NAV: Array<[string, string]> = [
  ['#/dashboard', 'Dashboard'],
  ['#/academy', 'Academy'],
  ['#/study', 'Study Room'],
  ['#/practice', 'Practice'],
  ['#/codelab', 'Code Lab'],
  ['#/github', 'GitHub Studio'],
  ['#/kb', 'Knowledge Base'],
  ['#/notes', 'My Notes'],
  ['#/projects', 'Projects'],
  ['#/achievements', 'Achievements'],
];

export function Topbar({ hash }: { hash: string }): ReactNode {
  const { state, update, markNotificationsRead, toast } = useTechCollege();
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const notifRef = useRef<HTMLSpanElement>(null);

  const li = levelInfo(state.xp);
  const unread = state.notifications.some((n) => !n.read);

  useEffect(() => {
    setMenuOpen(false);
    setNotifOpen(false);
  }, [hash]);

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent): void => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      const target = e.target as HTMLElement | null;
      const typing = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable);
      if (e.key === '/' && !typing) {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === 'Escape') setSearchOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!notifOpen) return;
    const onClick = (e: MouseEvent): void => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [notifOpen]);

  const isActive = (href: string): boolean => {
    if (hash === href) return true;
    if (href === '#/academy' && (/^#\/(course|lesson|exam|certificate)\//.test(hash))) return true;
    if (href === '#/practice' && hash.startsWith('#/challenge/')) return true;
    if (href === '#/projects' && hash.startsWith('#/project/')) return true;
    if (href === '#/study' && hash.startsWith('#/exam-prep')) return false;
    return false;
  };

  const toggleTheme = (): void => {
    const next = state.settings.theme === 'dark' ? 'light' : 'dark';
    update((s) => {
      s.settings.theme = next;
    });
    toast(next === 'dark' ? '🌙 Dark theme' : '☀️ Light theme');
  };

  const openNotifs = (): void => {
    const opening = !notifOpen;
    setNotifOpen(opening);
    if (opening) markNotificationsRead();
  };

  return (
    <TopbarEl>
      <TopbarIn>
        <MenuBtn type="button" aria-label="Open navigation" onClick={() => setMenuOpen((v) => !v)}>
          ☰
        </MenuBtn>
        <Logo href="#/dashboard">
          <LogoMark>🎓</LogoMark>
          <LogoName>
            Tech<em>College</em> Web
          </LogoName>
        </Logo>
        <MainNav aria-label="Main navigation">
          {NAV.map(([href, label]) => (
            <a key={href} href={href} className={isActive(href) ? 'active' : undefined}>
              {label}
            </a>
          ))}
        </MainNav>
        <TopTools>
          <ToolBtn type="button" title="Search (Ctrl+K)" onClick={() => setSearchOpen(true)}>
            🔍 <HideMobile>Search</HideMobile>{' '}
            <HideMobile>
              <span style={{ fontSize: 11, border: '1px solid', borderRadius: 5, padding: '0 5px' }}>Ctrl+K</span>
            </HideMobile>
          </ToolBtn>
          <StreakPill type="button" title="Learning streak" onClick={() => navigate('/dashboard')}>
            🔥 {state.streak.count}
          </StreakPill>
          <LevelPill type="button" title="Your level" onClick={() => navigate('/profile')}>
            Lv {li.level}
          </LevelPill>
          <XPill type="button" title="Total XP" onClick={() => navigate('/profile')}>
            ⭐ {state.xp.toLocaleString()}
          </XPill>
          <ToolBtn type="button" title="Toggle theme" aria-label="Toggle theme" onClick={toggleTheme}>
            {state.settings.theme === 'dark' ? '☀️' : '🌙'}
          </ToolBtn>
          <NotifWrap ref={notifRef}>
            <ToolBtn type="button" title="Notifications" aria-label="Notifications" onClick={openNotifs}>
              🔔{unread && <BadgeDot />}
            </ToolBtn>
            {notifOpen && (
              <NotifPanel>
                <NotifItem style={{ fontWeight: 800 }}>Notifications</NotifItem>
                {state.notifications.length ? (
                  state.notifications.map((n, i) => (
                    <NotifItem key={i}>
                      <div>{n.title}</div>
                      <div style={{ opacity: 0.75, fontSize: 13 }}>{n.body}</div>
                      <div style={{ fontSize: 11.5, opacity: 0.55 }}>{new Date(n.at).toLocaleString()}</div>
                    </NotifItem>
                  ))
                ) : (
                  <NotifItem>No notifications yet. Complete lessons, quizzes and challenges to earn them.</NotifItem>
                )}
              </NotifPanel>
            )}
          </NotifWrap>
          <AvatarBtn type="button" title="Your profile" aria-label="Your profile" onClick={() => navigate('/profile')}>
            {state.avatar || '🧑‍💻'}
          </AvatarBtn>
        </TopTools>
      </TopbarIn>
      <MobileNav $open={menuOpen} aria-label="Mobile navigation">
        {NAV.map(([href, label]) => (
          <a key={href} href={href} className={isActive(href) ? 'active' : undefined}>
            {label}
          </a>
        ))}
      </MobileNav>
      {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} />}
    </TopbarEl>
  );
}
