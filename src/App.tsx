import { useEffect, useState } from 'react';
import { AIWritingMentor } from './components/AIWritingMentor';
import { AppShell } from './components/AppShell';
import { AuthorFolio } from './components/AuthorFolio';
import { CuratedDiscovery } from './components/CuratedDiscovery';
import { EditorialHome } from './components/EditorialHome';
import { LibraryArchive } from './components/LibraryArchive';
import { OnboardingScreen } from './components/OnboardingScreen';
import { SplashScreen } from './components/SplashScreen';
import { WritingStudio } from './components/WritingStudio';
import {
  INITIAL_AUTHORS,
  INITIAL_FOLIOS,
  INITIAL_MANUSCRIPTS,
  INITIAL_PROFILE,
  INITIAL_STORIES,
} from './data/initialData';
import {
  AuthorProfile,
  CuratedStory,
  FolioCollection,
  Manuscript,
  ScreenId,
  VoiceAuthor,
} from './types';

const STORAGE_KEY = 'elixr_sanctuary_state_v1';

interface SavedState {
  profile: AuthorProfile;
  manuscripts: Manuscript[];
  folios: FolioCollection[];
  stories: CuratedStory[];
  authors: VoiceAuthor[];
}

function loadSavedState(): SavedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SavedState>;
      return {
        profile: parsed.profile || INITIAL_PROFILE,
        manuscripts: parsed.manuscripts || INITIAL_MANUSCRIPTS,
        folios: parsed.folios || INITIAL_FOLIOS,
        stories: parsed.stories || INITIAL_STORIES,
        authors: parsed.authors || INITIAL_AUTHORS,
      };
    }
  } catch {
    // Fallback to initial data
  }
  return {
    profile: INITIAL_PROFILE,
    manuscripts: INITIAL_MANUSCRIPTS,
    folios: INITIAL_FOLIOS,
    stories: INITIAL_STORIES,
    authors: INITIAL_AUTHORS,
  };
}

export default function App() {
  const initial = loadSavedState();
  const [screen, setScreen] = useState<ScreenId>('splash');
  const [profile, setProfile] = useState<AuthorProfile>(initial.profile);
  const [manuscripts, setManuscripts] = useState<Manuscript[]>(initial.manuscripts);
  const [folios, setFolios] = useState<FolioCollection[]>(initial.folios);
  const [stories, setStories] = useState<CuratedStory[]>(initial.stories);
  const [authors, setAuthors] = useState<VoiceAuthor[]>(initial.authors);
  const [activeManuscriptId, setActiveManuscriptId] = useState<string>(
    initial.manuscripts[0]?.id || 'ms-copenhagen'
  );
  const [readingStory, setReadingStory] = useState<CuratedStory | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ profile, manuscripts, folios, stories, authors })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [profile, manuscripts, folios, stories, authors]);

  useEffect(() => {
    const root = document.documentElement;
    if (profile.atmosphere === 'warm') {
      root.removeAttribute('data-atmosphere');
      root.classList.remove('dark');
    } else if (profile.atmosphere === 'candlelit') {
      root.setAttribute('data-atmosphere', 'candlelit');
      root.classList.remove('dark');
    } else if (profile.atmosphere === 'nocturne') {
      root.setAttribute('data-atmosphere', 'nocturne');
      root.classList.add('dark');
    }
  }, [profile.atmosphere]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const activeManuscript =
    manuscripts.find((m) => m.id === activeManuscriptId) || manuscripts[0];

  const handleOpenManuscript = (id: string) => {
    setActiveManuscriptId(id);
    setScreen('studio');
  };

  const handleNewManuscript = () => {
    const newId = `ms-${Date.now()}`;
    const newMs: Manuscript = {
      id: newId,
      title: 'Untitled Reflection',
      genre: 'Personal Essay',
      folioId: folios[0]?.id || 'folio-copenhagen',
      folioName: folios[0]?.name || 'Copenhagen Notebooks',
      dateLabel: 'Today',
      updatedLabel: 'Just created',
      status: 'draft',
      privacy: 'Private Draft',
      progressPercent: 10,
      draftVersion: 'Draft v1.0',
      reflectionCount: 0,
      paragraphs: [''],
    };
    setManuscripts((prev) => [newMs, ...prev]);
    setActiveManuscriptId(newId);
    setScreen('studio');
    showToast('Opened a fresh linen page in your Studio.');
  };

  const handleStartPromptInStudio = (promptText: string) => {
    const newId = `ms-${Date.now()}`;
    const newMs: Manuscript = {
      id: newId,
      title: 'Morning Inscription',
      genre: 'Personal Essay',
      folioId: folios[0]?.id || 'folio-copenhagen',
      folioName: folios[0]?.name || 'Copenhagen Notebooks',
      dateLabel: 'Today',
      updatedLabel: 'Just started',
      status: 'draft',
      privacy: 'Private Draft',
      progressPercent: 15,
      draftVersion: 'Draft v1.0',
      reflectionCount: 1,
      pullQuote: `“${promptText}”`,
      pullQuoteSource: 'Today’s Inscription',
      paragraphs: [''],
    };
    setManuscripts((prev) => [newMs, ...prev]);
    setActiveManuscriptId(newId);
    setScreen('studio');
  };

  const handleUpdateManuscript = (updated: Manuscript) => {
    setManuscripts((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));
  };

  const handleDeleteManuscript = (id: string) => {
    setManuscripts((prev) => {
      const remaining = prev.filter((m) => m.id !== id);
      if (remaining.length === 0) return INITIAL_MANUSCRIPTS;
      if (activeManuscriptId === id) {
        setActiveManuscriptId(remaining[0].id);
      }
      return remaining;
    });
    showToast('Manuscript moved from active drafts.');
  };

  const handlePublishManuscript = (id: string) => {
    setManuscripts((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              status: 'published',
              privacy: 'Ready for Review',
              draftVersion: 'Published',
              issueLabel: 'EliXR Review · Issue 42',
              seasonLabel: 'Spring 2025',
              reads: m.reads || 1,
              highlights: m.highlights || 0,
            }
          : m
      )
    );
    showToast('Manuscript bound into Published Works.');
    setScreen('archive');
  };

  const handleToggleBookmark = (storyId: string) => {
    setStories((prev) =>
      prev.map((s) => (s.id === storyId ? { ...s, bookmarked: !s.bookmarked } : s))
    );
    if (readingStory?.id === storyId) {
      setReadingStory((prev) =>
        prev ? { ...prev, bookmarked: !prev.bookmarked } : null
      );
    }
  };

  const handleToggleFollow = (authorId: string) => {
    setAuthors((prev) =>
      prev.map((a) => (a.id === authorId ? { ...a, following: !a.following } : a))
    );
  };

  const handleCreateFolio = (name: string, description: string) => {
    const newFolio: FolioCollection = {
      id: `folio-${Date.now()}`,
      name,
      description,
      essayCount: 0,
      updatedLabel: 'Created today',
      icon: 'folder_special',
      accent: 'primary',
    };
    setFolios((prev) => [...prev, newFolio]);
    showToast(`Bound new folio: ${name}`);
  };

  if (screen === 'splash') {
    return (
      <SplashScreen
        onEnter={() => setScreen('onboarding')}
        onSkipToSanctuary={() => setScreen('home')}
      />
    );
  }

  if (screen === 'onboarding') {
    return (
      <OnboardingScreen
        onBeginJournal={() => setScreen('home')}
        onSignInArchive={() => setScreen('archive')}
        onExploreAnonymously={() => setScreen('discover')}
      />
    );
  }

  return (
    <AppShell
      activeScreen={screen}
      onNavigate={setScreen}
      onNewManuscript={handleNewManuscript}
      profile={profile}
      readingStory={readingStory}
      onCloseStory={() => setReadingStory(null)}
      onToggleBookmark={handleToggleBookmark}
      toastMessage={toastMessage}
    >
      {screen === 'home' && (
        <EditorialHome
          profile={profile}
          manuscripts={manuscripts}
          stories={stories}
          onNavigate={setScreen}
          onOpenManuscript={handleOpenManuscript}
          onStartPromptInStudio={handleStartPromptInStudio}
          onOpenStory={(s) => setReadingStory(s)}
          onToggleBookmark={handleToggleBookmark}
          onShowToast={showToast}
        />
      )}

      {screen === 'discover' && (
        <CuratedDiscovery
          stories={stories}
          authors={authors}
          onOpenStory={(s) => setReadingStory(s)}
          onToggleBookmark={handleToggleBookmark}
          onToggleFollow={handleToggleFollow}
          onShowToast={showToast}
        />
      )}

      {screen === 'studio' && activeManuscript && (
        <WritingStudio
          manuscript={activeManuscript}
          profile={profile}
          onUpdateManuscript={handleUpdateManuscript}
          onPublishManuscript={handlePublishManuscript}
          onOpenMentor={() => setScreen('mentor')}
          onShowToast={showToast}
          onNavigate={setScreen}
        />
      )}

      {screen === 'mentor' && activeManuscript && (
        <AIWritingMentor
          manuscript={activeManuscript}
          profile={profile}
          onUpdateManuscript={handleUpdateManuscript}
          onBackToStudio={() => setScreen('studio')}
          onShowToast={showToast}
        />
      )}

      {screen === 'archive' && (
        <LibraryArchive
          manuscripts={manuscripts}
          folios={folios}
          savedStories={stories.filter((s) => s.bookmarked)}
          onOpenManuscript={handleOpenManuscript}
          onNewManuscript={handleNewManuscript}
          onDeleteManuscript={handleDeleteManuscript}
          onCreateFolio={handleCreateFolio}
          onOpenStory={(s) => setReadingStory(s)}
          onShowToast={showToast}
        />
      )}

      {screen === 'folio' && (
        <AuthorFolio
          profile={profile}
          manuscripts={manuscripts}
          onUpdateProfile={setProfile}
          onOpenManuscript={handleOpenManuscript}
          onShowToast={showToast}
        />
      )}
    </AppShell>
  );
}
