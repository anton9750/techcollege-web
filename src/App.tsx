import { Component, useEffect, type ReactNode } from 'react';
import styled, { ThemeProvider } from 'styled-components';
import { TechCollegeProvider, useTechCollege } from './lib/store';
import { useHashRoute } from './lib/router';
import { darkTheme, lightTheme } from './styles/theme';
import { GlobalStyle } from './styles/GlobalStyle';
import { Topbar } from './components/Topbar';
import { Button } from './components/ui';
import { DashboardPage } from './pages/Dashboard';
import { AcademyPage, CoursePage } from './pages/Academy';
import { CertificatePage, ExamPage, LessonPage } from './pages/Lesson';
import { ChallengePage, PracticePage } from './pages/Practice';
import { CodeLabPage } from './pages/CodeLab';
import { StudyPage } from './pages/Study';
import { NotesPage } from './pages/Notes';
import { KnowledgePage } from './pages/Knowledge';
import { AchievementsPage, ProjectPage, ProjectsPage } from './pages/Projects';
import { ExamPrepPage, ExamPrepRunPage } from './pages/ExamPrep';
import { ProfilePage } from './pages/Profile';
import { GithubStudioPage } from './pages/GithubStudio';

/* ------------------------------- styled ------------------------------- */

const Wrap = styled.main`
  max-width: 1440px;
  margin: 0 auto;
  padding: 24px 18px 90px;

  @media (max-width: 560px) {
    padding: 16px 12px 80px;
  }
`;

const FooterNote = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 18px 26px;
  color: ${({ theme }) => theme.muted2};
  font-size: 12.5px;
`;

const ToastsBox = styled.div`
  position: fixed;
  bottom: 18px;
  right: 18px;
  z-index: 900;
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: min(360px, 90vw);
`;

const ToastEl = styled.div<{ $kind?: string }>`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
  border-left: 4px solid
    ${({ theme, $kind }) => ($kind === 'green' ? theme.green : $kind === 'amber' ? theme.amber : theme.purple)};
  color: ${({ theme }) => theme.text};
  border-radius: 12px;
  padding: 13px 16px;
  box-shadow: ${({ theme }) => theme.shadow};
  animation: slidein 0.3s ease;
  display: flex;
  gap: 10px;
  align-items: flex-start;
  font-size: 14px;
`;

const XPFloatEl = styled.div`
  position: fixed;
  top: 72px;
  right: 120px;
  z-index: 950;
  background: linear-gradient(135deg, ${({ theme }) => theme.purple}, ${({ theme }) => theme.blue});
  color: #fff;
  font-weight: 800;
  border-radius: 99px;
  padding: 6px 14px;
  pointer-events: none;
  animation: floatup 1.4s ease forwards;
  box-shadow: ${({ theme }) => theme.shadow};
`;

/* ----------------------------- error boundary ----------------------------- */

interface BoundaryProps {
  children: ReactNode;
}
interface BoundaryState {
  error: Error | null;
}

class RouteErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): BoundaryState {
    return { error };
  }

  componentDidCatch(error: Error): void {
    console.error(error);
  }

  render(): ReactNode {
    if (this.state.error) {
      return (
        <div style={{ textAlign: 'center', padding: '44px 20px' }}>
          <div style={{ fontSize: 44 }}>😵</div>
          <h2>Something went wrong</h2>
          <p>{this.state.error.message}</p>
          <Button type="button" onClick={() => this.setState({ error: null })}>
            Try again
          </Button>{' '}
          <a href="#/dashboard">Back to dashboard</a>
        </div>
      );
    }
    return this.props.children;
  }
}

/* --------------------------------- shell --------------------------------- */

function Shell(): ReactNode {
  const { state, toasts, dismissToast, xpFloat } = useTechCollege();
  const route = useHashRoute();
  const theme = state.settings.theme === 'light' ? lightTheme : darkTheme;

  useEffect(() => {
    document.documentElement.dataset.theme = state.settings.theme;
  }, [state.settings.theme]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [route.hash]);

  let page: ReactNode;
  switch (route.name) {
    case 'academy':
      page = <AcademyPage />;
      break;
    case 'course':
      page = <CoursePage courseId={route.params[0] ?? ''} />;
      break;
    case 'lesson':
      page = <LessonPage key={route.hash} courseId={route.params[0] ?? ''} idxStr={route.params[1]} />;
      break;
    case 'exam':
      page = <ExamPage courseId={route.params[0] ?? ''} />;
      break;
    case 'certificate':
      page = <CertificatePage courseId={route.params[0] ?? ''} />;
      break;
    case 'practice':
      page = <PracticePage />;
      break;
    case 'challenge':
      page = <ChallengePage key={route.hash} challengeId={route.params[0] ?? ''} />;
      break;
    case 'codelab':
      page = <CodeLabPage key={route.hash} initialTab={route.query.get('tab') ?? undefined} />;
      break;
    case 'study':
      page = <StudyPage />;
      break;
    case 'notes':
      page = <NotesPage key={route.hash} editId={route.query.get('edit') ?? undefined} />;
      break;
    case 'kb':
      page = (
        <KnowledgePage
          key={route.hash}
          func={route.query.get('func') ?? undefined}
          topic={route.query.get('topic') ?? undefined}
        />
      );
      break;
    case 'projects':
      page = <ProjectsPage />;
      break;
    case 'project':
      page = <ProjectPage projectId={route.params[0] ?? ''} />;
      break;
    case 'achievements':
      page = <AchievementsPage />;
      break;
    case 'exam-prep':
      page =
        route.params[0] === 'run' ? (
          <ExamPrepRunPage key={route.hash} categoryId={route.params[1] ?? ''} />
        ) : (
          <ExamPrepPage />
        );
      break;
    case 'github':
      page = <GithubStudioPage />;
      break;
    case 'profile':
      page = <ProfilePage />;
      break;
    case 'dashboard':
    default:
      page = <DashboardPage />;
      break;
  }

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <Topbar hash={route.hash} />
      <Wrap>
        <RouteErrorBoundary key={route.hash}>{page}</RouteErrorBoundary>
      </Wrap>
      <FooterNote>TechCollege Web — your progress is saved on this device. Keep learning a little every day.</FooterNote>

      <ToastsBox aria-live="polite">
        {toasts.map((t) => (
          <ToastEl key={t.id} $kind={t.kind}>
            <span style={{ flex: 1 }}>{t.text}</span>
            <button
              type="button"
              aria-label="Dismiss"
              onClick={() => dismissToast(t.id)}
              style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', fontSize: 14 }}
            >
              ✕
            </button>
          </ToastEl>
        ))}
      </ToastsBox>

      {xpFloat && <XPFloatEl key={xpFloat.id}>+{xpFloat.amount} XP</XPFloatEl>}
    </ThemeProvider>
  );
}

export default function App(): ReactNode {
  return (
    <TechCollegeProvider>
      <Shell />
    </TechCollegeProvider>
  );
}
