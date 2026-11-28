import React, { useMemo, useState } from 'react';
import { CuratedStory, FolioCollection, Manuscript } from '../types';

interface LibraryArchiveProps {
  manuscripts: Manuscript[];
  folios: FolioCollection[];
  savedStories: CuratedStory[];
  onOpenManuscript: (id: string) => void;
  onNewManuscript: () => void;
  onDeleteManuscript: (id: string) => void;
  onCreateFolio: (name: string, description: string) => void;
  onOpenStory: (story: CuratedStory) => void;
  onShowToast: (msg: string) => void;
}

type ArchiveTab = 'drafts' | 'published' | 'saved' | 'folios';

export const LibraryArchive: React.FC<LibraryArchiveProps> = ({
  manuscripts,
  folios,
  savedStories,
  onOpenManuscript,
  onNewManuscript,
  onDeleteManuscript,
  onCreateFolio,
  onOpenStory,
  onShowToast,
}) => {
  const [activeTab, setActiveTab] = useState<ArchiveTab>('drafts');
  const [filterQuery, setFilterQuery] = useState('');
  const [sortBy, setSortBy] = useState<'recent' | 'words'>('recent');
  const [selectedFolioId, setSelectedFolioId] = useState<string | null>(null);
  const [newFolioModalOpen, setNewFolioModalOpen] = useState(false);
  const [newFolioName, setNewFolioName] = useState('');
  const [newFolioDesc, setNewFolioDesc] = useState('');

  const drafts = useMemo(
    () => manuscripts.filter((m) => m.status === 'draft'),
    [manuscripts]
  );
  const published = useMemo(
    () => manuscripts.filter((m) => m.status === 'published'),
    [manuscripts]
  );

  const filteredDrafts = useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    const list = drafts.filter((m) => {
      const folioOk = !selectedFolioId || m.folioId === selectedFolioId;
      const queryOk =
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.genre.toLowerCase().includes(q) ||
        m.folioName.toLowerCase().includes(q) ||
        m.paragraphs.join(' ').toLowerCase().includes(q);
      return folioOk && queryOk;
    });
    if (sortBy === 'words') {
      return [...list].sort(
        (a, b) =>
          b.paragraphs.join(' ').split(/\s+/).length -
          a.paragraphs.join(' ').split(/\s+/).length
      );
    }
    return list;
  }, [drafts, filterQuery, selectedFolioId, sortBy]);

  const handleCreateFolioSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolioName.trim()) return;
    onCreateFolio(
      newFolioName.trim(),
      newFolioDesc.trim() || 'Collected personal fragments and notebooks.'
    );
    setNewFolioName('');
    setNewFolioDesc('');
    setNewFolioModalOpen(false);
  };

  const handleSharePublished = (ms: Manuscript) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(
        `${ms.title} — ${ms.issueLabel || 'EliXR Review'}\n\n${ms.paragraphs[0] || ''}`
      );
    }
    onShowToast(`Copied citation for “${ms.title}”`);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-5 md:px-10 pt-5 pb-10">
      {/* Archive Intro Header */}
      <section className="pb-4">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-0.5">
            <span className="text-[11px] font-semibold text-primary tracking-widest uppercase block">
              Personal Sanctuary
            </span>
            <h1 className="font-display text-3xl sm:text-4xl text-on-surface tracking-tight">
              Personal Archive
            </h1>
          </div>
          <button
            type="button"
            onClick={onNewManuscript}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-inverse-surface text-inverse-on-surface text-xs font-semibold shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            <span>New Manuscript</span>
          </button>
        </div>

        <div className="flex items-center gap-2 mt-2 text-xs text-on-surface-variant tabular-nums">
          <span>{manuscripts.length} Manuscripts</span>
          <span aria-hidden="true">·</span>
          <span>{published.length} Published</span>
          <span aria-hidden="true">·</span>
          <span>{savedStories.length} Saved</span>
        </div>

        {/* Editorial Quote Banner */}
        <div className="mt-5 bg-surface-container-low p-4 sm:p-5 rounded-xl shadow-sm border border-outline-variant/25 relative overflow-hidden">
          <div className="flex items-start gap-3.5 relative z-10">
            <span className="font-display text-2xl text-primary leading-none italic select-none">
              “
            </span>
            <div>
              <p className="font-reading text-sm sm:text-base text-on-surface italic">
                One writes to taste life twice, in the moment and in retrospection.
              </p>
              <span className="text-[11px] text-outline tracking-wider block mt-1 uppercase">
                Anaïs Nin — Kyoto Journal Entry
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Segmented Tab Navigation */}
      <div className="sticky top-16 z-20 bg-surface/95 backdrop-blur-md py-2 border-b border-outline-variant/25 mb-5">
        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'drafts', label: 'My Drafts', count: drafts.length },
              { id: 'published', label: 'Published', count: published.length },
              { id: 'saved', label: 'Saved Reading', count: savedStories.length },
              { id: 'folios', label: 'Collections', count: folios.length },
            ] as { id: ArchiveTab; label: string; count: number }[]
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`pb-2.5 pt-1 relative whitespace-nowrap text-xs flex items-center gap-2 border-b-2 transition-colors cursor-pointer ${
                  active
                    ? 'text-on-surface font-semibold border-primary'
                    : 'text-on-surface-variant border-transparent hover:text-on-surface'
                }`}
              >
                <span>{tab.label}</span>
                <span className="text-[11px] text-primary tabular-nums">
                  ({tab.count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search & Tactile Filter Bar */}
      <div className="mb-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="flex-1 flex items-center bg-surface-container-lowest rounded-xl px-3.5 py-2.5 shadow-sm border border-outline-variant/25">
          <span className="material-symbols-outlined text-outline mr-2 text-[20px]">
            search
          </span>
          <input
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="Filter drafts by title, theme, or folio..."
            type="text"
            className="w-full bg-transparent font-reading text-sm text-on-surface placeholder:text-outline/70 focus:outline-none placeholder:italic"
          />
        </div>
        <button
          type="button"
          onClick={() => setSortBy((s) => (s === 'recent' ? 'words' : 'recent'))}
          className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-surface-container-low text-primary text-xs font-semibold uppercase tracking-wider hover:bg-surface-container transition-colors whitespace-nowrap cursor-pointer"
        >
          <span className="material-symbols-outlined text-[16px]">swap_vert</span>
          <span>{sortBy === 'recent' ? 'Recents' : 'Word Count'}</span>
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'drafts' && (
        <div className="space-y-8">
          {selectedFolioId && (
            <div className="flex items-center justify-between bg-surface-container-low px-4 py-2.5 rounded-lg">
              <span className="text-xs text-on-surface-variant">
                Filtering by folio:{' '}
                <strong className="text-on-surface">
                  {folios.find((f) => f.id === selectedFolioId)?.name}
                </strong>
              </span>
              <button
                type="button"
                onClick={() => setSelectedFolioId(null)}
                className="text-xs font-semibold text-primary hover:underline cursor-pointer"
              >
                Show All
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {filteredDrafts.map((ms) => {
              const wc = ms.paragraphs
                .join(' ')
                .trim()
                .split(/\s+/)
                .filter(Boolean).length;
              return (
                <article
                  key={ms.id}
                  onClick={() => onOpenManuscript(ms.id)}
                  className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant/25 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2 text-xs text-on-surface-variant">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <span className="material-symbols-outlined text-[14px] text-primary">
                          lock
                        </span>
                        {ms.privacy}
                        {ms.reflectionCount > 0 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-secondary">
                              {ms.reflectionCount} reflections
                            </span>
                          </>
                        )}
                      </span>
                      <button
                        type="button"
                        aria-label="Delete draft"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteManuscript(ms.id);
                        }}
                        className="w-8 h-8 rounded-full text-outline hover:text-error hover:bg-error-container/30 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[17px]">
                          delete_outline
                        </span>
                      </button>
                    </div>

                    <h2 className="font-display text-xl font-semibold text-on-surface tracking-tight mb-1.5">
                      {ms.title}
                    </h2>
                    <p className="font-reading text-sm text-on-surface-variant line-clamp-2 italic mb-3">
                      “{ms.paragraphs[0] || 'Empty folio page...'}”
                    </p>

                    {ms.image && (
                      <div className="h-32 w-full rounded-lg overflow-hidden my-3 relative shadow-xs">
                        <img
                          src={ms.image}
                          alt={ms.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                        <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-white text-[10px] uppercase tracking-widest">
                          <span>Folio: {ms.folioName}</span>
                          <span>{ms.draftVersion}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-outline-variant/20 mt-2">
                    <div className="space-y-0.5 text-xs text-on-surface-variant">
                      <p className="tabular-nums">
                        {ms.genre} · {wc.toLocaleString()} words
                      </p>
                      <p className="text-[11px] text-outline uppercase tracking-wider">
                        {ms.updatedLabel}
                      </p>
                    </div>
                    <span className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-sm">
                      <span className="material-symbols-outlined text-[18px]">edit</span>
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Curated Folios Strip */}
          <section className="pt-2">
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-[11px] text-primary uppercase tracking-widest font-semibold">
                  Bindings
                </span>
                <h2 className="font-display text-2xl text-on-surface tracking-tight">
                  Curated Folios
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('folios')}
                className="text-xs text-primary uppercase tracking-wider font-semibold flex items-center gap-1 hover:underline cursor-pointer"
              >
                <span>All Folios</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>

            <div className="flex items-stretch gap-4 overflow-x-auto no-scrollbar pb-2">
              {folios.map((folio) => (
                <button
                  key={folio.id}
                  type="button"
                  onClick={() =>
                    setSelectedFolioId((prev) => (prev === folio.id ? null : folio.id))
                  }
                  className={`shrink-0 w-64 text-left bg-surface-container-low rounded-xl p-5 shadow-sm border transition-all flex flex-col justify-between cursor-pointer ${
                    selectedFolioId === folio.id
                      ? 'border-primary ring-1 ring-primary/40'
                      : 'border-outline-variant/25 hover:border-primary/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-lowest text-primary flex items-center justify-center shadow-xs">
                      <span className="material-symbols-outlined text-[20px]">
                        {folio.icon}
                      </span>
                    </div>
                    <span className="text-[11px] text-on-surface-variant font-medium tabular-nums">
                      {folio.essayCount} Essays
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-on-surface">
                      {folio.name}
                    </h3>
                    <p className="font-reading text-xs text-on-surface-variant mt-1 line-clamp-2">
                      {folio.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-2 flex items-center justify-between text-outline text-[11px] uppercase tracking-wider">
                    <span>{folio.updatedLabel}</span>
                    <span className="material-symbols-outlined text-[16px] text-primary">
                      bookmark
                    </span>
                  </div>
                </button>
              ))}

              <button
                type="button"
                onClick={() => setNewFolioModalOpen(true)}
                className="shrink-0 w-48 bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-dashed border-outline-variant flex flex-col items-center justify-center text-center hover:bg-surface-container-low transition-colors cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-surface-container-high text-primary flex items-center justify-center mb-2">
                  <span className="material-symbols-outlined text-[20px]">
                    create_new_folder
                  </span>
                </div>
                <span className="font-display text-base font-semibold text-on-surface">
                  New Folio
                </span>
                <span className="text-[10px] text-outline uppercase mt-1 tracking-wider">
                  Organize archive
                </span>
              </button>
            </div>
          </section>
        </div>
      )}

      {activeTab === 'published' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {published.map((ms) => (
            <div
              key={ms.id}
              onClick={() => onOpenManuscript(ms.id)}
              className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant/25 flex flex-col gap-2.5 cursor-pointer hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-1.5 text-primary text-xs uppercase tracking-wider font-semibold">
                  <span className="material-symbols-outlined text-[16px]">verified</span>
                  <span>{ms.issueLabel || 'EliXR Review'}</span>
                </div>
                <span className="text-[11px] text-outline uppercase">
                  {ms.seasonLabel || ms.dateLabel}
                </span>
              </div>
              <h3 className="font-display text-xl font-semibold text-on-surface">
                {ms.title}
              </h3>
              <p className="font-reading text-sm text-on-surface-variant line-clamp-2 italic">
                “{ms.paragraphs[0]}”
              </p>
              <div className="flex items-center gap-4 pt-2 text-xs text-on-surface tabular-nums">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[15px] text-primary">
                    visibility
                  </span>
                  {(ms.reads || 0).toLocaleString()} reads
                </span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[15px] text-secondary">
                    stylus_note
                  </span>
                  {(ms.highlights || 0).toLocaleString()} highlights
                </span>
                <button
                  type="button"
                  aria-label="Share published essay"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSharePublished(ms);
                  }}
                  className="ml-auto p-1.5 text-on-surface-variant hover:text-primary cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">share</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'saved' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {savedStories.length === 0 ? (
            <div className="col-span-full p-8 rounded-xl bg-surface-container-low text-center">
              <p className="font-reading text-base text-on-surface-variant italic">
                Bookmark essays from Curated Discovery to keep them in your reading sanctuary.
              </p>
            </div>
          ) : (
            savedStories.map((story) => (
              <div
                key={story.id}
                onClick={() => onOpenStory(story)}
                className="bg-surface-container-lowest rounded-xl p-4 flex items-center gap-4 shadow-sm border border-outline-variant/25 cursor-pointer hover:shadow-md transition-shadow"
              >
                <img
                  src={story.image}
                  alt={story.title}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-lg object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] text-secondary uppercase font-medium">
                    {story.category} · {story.readTime}
                  </p>
                  <h4 className="font-display text-base font-semibold text-on-surface truncate">
                    {story.title}
                  </h4>
                  <p className="font-reading text-xs text-on-surface-variant truncate">
                    {story.author}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'folios' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {folios.map((folio) => (
            <button
              key={folio.id}
              type="button"
              onClick={() => {
                setSelectedFolioId(folio.id);
                setActiveTab('drafts');
              }}
              className="text-left bg-surface-container-low rounded-xl p-5 shadow-sm border border-outline-variant/25 hover:border-primary/40 transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-surface-container-lowest text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined">{folio.icon}</span>
                </div>
                <span className="text-xs text-on-surface-variant tabular-nums">
                  {folio.essayCount} Essays
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-on-surface">
                {folio.name}
              </h3>
              <p className="font-reading text-sm text-on-surface-variant mt-1">
                {folio.description}
              </p>
              <p className="text-[11px] text-outline uppercase tracking-wider mt-4">
                {folio.updatedLabel}
              </p>
            </button>
          ))}
          <button
            type="button"
            onClick={() => setNewFolioModalOpen(true)}
            className="bg-surface-container-lowest rounded-xl p-5 border border-dashed border-outline-variant flex flex-col items-center justify-center text-center min-h-[160px] hover:bg-surface-container-low transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-primary text-2xl mb-1.5">
              create_new_folder
            </span>
            <span className="font-display text-base font-semibold text-on-surface">
              Create New Folio
            </span>
          </button>
        </div>
      )}

      {/* Archive Encrypted & Synced Footer */}
      <section className="pt-8">
        <div className="bg-surface-container-low rounded-xl p-4 flex items-center justify-between shadow-xs border border-outline-variant/25">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-surface-container-lowest text-primary flex items-center justify-center shadow-xs">
              <span className="material-symbols-outlined text-[20px]">cloud_done</span>
            </div>
            <div>
              <span className="font-display text-base font-semibold text-on-surface block leading-tight">
                Archive Encrypted &amp; Synced
              </span>
              <span className="font-reading text-xs text-on-surface-variant">
                Private local parchment vault
              </span>
            </div>
          </div>
          <span className="text-[11px] text-primary uppercase font-semibold tracking-wider">
            Active
          </span>
        </div>
      </section>

      {/* New Folio Modal */}
      {newFolioModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setNewFolioModalOpen(false)}
        >
          <form
            onSubmit={handleCreateFolioSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-surface p-6 shadow-2xl border border-outline-variant/40 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-semibold text-on-surface">
                Bind a New Folio
              </h3>
              <button
                type="button"
                onClick={() => setNewFolioModalOpen(false)}
                className="text-outline hover:text-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
                Folio Title
              </label>
              <input
                type="text"
                required
                value={newFolioName}
                onChange={(e) => setNewFolioName(e.target.value)}
                placeholder="e.g., Lisbon Winter Letters"
                className="w-full rounded-lg bg-surface-container-lowest border border-outline-variant/40 px-3.5 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
                Thematic Description
              </label>
              <textarea
                rows={2}
                value={newFolioDesc}
                onChange={(e) => setNewFolioDesc(e.target.value)}
                placeholder="Atlantic mist, tiled stairways, quiet mornings..."
                className="w-full rounded-lg bg-surface-container-lowest border border-outline-variant/40 px-3.5 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setNewFolioModalOpen(false)}
                className="px-4 py-2 rounded-lg text-xs font-medium text-on-surface-variant hover:bg-surface-container cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-inverse-surface text-inverse-on-surface text-xs font-semibold cursor-pointer"
              >
                Create Folio
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
