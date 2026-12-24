import { matchProjectSlug, useRouter } from './hooks/useRouter';
import { Home } from './pages/Home';
import { ProjectDetailPage } from './pages/ProjectDetailPage';

function App() {
  const { pathname, navigate } = useRouter();
  const projectSlug = matchProjectSlug(pathname);

  if (projectSlug) {
    return <ProjectDetailPage slug={projectSlug} onNavigate={navigate} />;
  }

  return <Home onNavigate={navigate} />;
}

export default App;
