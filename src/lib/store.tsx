import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { AppState } from '../types';
import {
  applyAddXP,
  bumpToday,
  cloneState,
  collectAchievements,
  defaultState,
  normalizeState,
  pushNotification,
  touchStreak,
  LS_KEY,
  LEGACY_LS_KEY,
  readLocal,
  removeLocal,
  type GameEvent,
  type TodayMetric,
} from './gamification';

export interface ToastMsg {
  id: number;
  kind: 'green' | 'amber' | '';
  text: string;
}

export interface TechCollegeContextValue {
  state: AppState;
  /** Mutate a draft clone of the state; the clone is committed + persisted. */
  update: (fn: (draft: AppState) => void) => void;
  /** Award XP (handles level-ups, daily missions and achievements). */
  addXP: (amount: number, label?: string) => void;
  bump: (metric: TodayMetric, by?: number) => void;
  toast: (text: string, kind?: 'green' | 'amber' | '') => void;
  pushNotif: (title: string, body: string) => void;
  markNotificationsRead: () => void;
  checkAchievementsNow: () => void;
  resetAll: () => void;
  toasts: ToastMsg[];
  dismissToast: (id: number) => void;
  xpFloat: { amount: number; id: number } | null;
}

const TechCollegeContext = createContext<TechCollegeContextValue | null>(null);

function loadInitialState(): AppState {
  try {
    const raw = readLocal(LS_KEY, LEGACY_LS_KEY);
    const s = raw ? normalizeState(JSON.parse(raw) as unknown) : defaultState();
    touchStreak(s);
    return s;
  } catch {
    return defaultState();
  }
}

let toastSeq = 0;

export function TechCollegeProvider({ children }: { children: ReactNode }): ReactNode {
  const [state, setState] = useState<AppState>(loadInitialState);
  const [toasts, setToasts] = useState<ToastMsg[]>([]);
  const [xpFloat, setXpFloat] = useState<{ amount: number; id: number } | null>(null);
  const stateRef = useRef(state);
  const floatTimer = useRef<number | null>(null);

  useEffect(() => {
    stateRef.current = state;
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(state));
    } catch {
      /* storage full/blocked — app still works in-memory */
    }
  }, [state]);

  const toast = useCallback((text: string, kind: 'green' | 'amber' | '' = '') => {
    const id = ++toastSeq;
    setToasts((prev) => [...prev.slice(-4), { id, kind, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const commit = useCallback((fn: (draft: AppState) => void): AppState => {
    const next = cloneState(stateRef.current);
    fn(next);
    stateRef.current = next;
    setState(next);
    return next;
  }, []);

  const emit = useCallback(
    (events: GameEvent[]) => {
      for (const ev of events) {
        if (ev.kind === 'toast') {
          toast(ev.text, ev.tone ?? '');
        } else if (ev.title && ev.body) {
          // Notifications ride along with their toast; persist via a commit.
          const title = ev.title;
          const body = ev.body;
          commit((draft) => pushNotification(draft, title, body));
        }
      }
    },
    [commit, toast],
  );

  const update = useCallback(
    (fn: (draft: AppState) => void) => {
      commit(fn);
    },
    [commit],
  );

  const addXP = useCallback(
    (amount: number, label?: string) => {
      let events: GameEvent[] = [];
      commit((draft) => {
        events = applyAddXP(draft, amount, label);
      });
      emit(events);
      setXpFloat({ amount, id: Date.now() });
      if (floatTimer.current) window.clearTimeout(floatTimer.current);
      floatTimer.current = window.setTimeout(() => setXpFloat(null), 1450);
    },
    [commit, emit],
  );

  const bump = useCallback(
    (metric: TodayMetric, by = 1) => {
      commit((draft) => bumpToday(draft, metric, by));
    },
    [commit],
  );

  const pushNotif = useCallback(
    (title: string, body: string) => {
      commit((draft) => pushNotification(draft, title, body));
    },
    [commit],
  );

  const markNotificationsRead = useCallback(() => {
    commit((draft) => {
      draft.notifications.forEach((n) => {
        n.read = true;
      });
    });
  }, [commit]);

  const checkAchievementsNow = useCallback(() => {
    let events: GameEvent[] = [];
    commit((draft) => {
      events = [];
      collectAchievements(draft, events);
    });
    emit(events);
  }, [commit, emit]);

  const resetAll = useCallback(() => {
    removeLocal(LS_KEY, LEGACY_LS_KEY);
    const fresh = defaultState();
    stateRef.current = fresh;
    setState(fresh);
  }, []);

  const value = useMemo<TechCollegeContextValue>(
    () => ({
      state,
      update,
      addXP,
      bump,
      toast,
      pushNotif,
      markNotificationsRead,
      checkAchievementsNow,
      resetAll,
      toasts,
      dismissToast,
      xpFloat,
    }),
    [state, update, addXP, bump, toast, pushNotif, markNotificationsRead, checkAchievementsNow, resetAll, toasts, dismissToast, xpFloat],
  );

  return <TechCollegeContext.Provider value={value}>{children}</TechCollegeContext.Provider>;
}

export function useTechCollege(): TechCollegeContextValue {
  const ctx = useContext(TechCollegeContext);
  if (!ctx) throw new Error('useTechCollege must be used within <TechCollegeProvider>');
  return ctx;
}
