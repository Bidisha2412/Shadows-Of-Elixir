import React, { useMemo, useState } from 'react';
import { IMAGES, MA_ANTHOLOGY_ESSAYS } from '../data/initialData';
import { CuratedStory, VoiceAuthor } from '../types';

interface CuratedDiscoveryProps {
  stories: CuratedStory[];
  authors: VoiceAuthor[];
  onOpenStory: (story: CuratedStory) => void;
  onToggleBookmark: (storyId: string) => void;
  onToggleFollow: (authorId: string) => void;
  onShowToast: (msg: string) => void;
}

const CATEGORIES = [
  'All Curations',
  'Personal Essays',
  'Literary Fiction',
  'Poetry & Prose',
  'Cultural Critique',
  'The Craft of Writing',
];

export const CuratedDiscovery: React.FC<CuratedDiscoveryProps> = ({
  stories,
  authors,
  onOpenStory,
  onToggleBookmark,
  onToggleFollow,
  onShowToast,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Curations');
  const [anthologyOpen, setAnthologyOpen] = useState(false);
  const [recitingPoem, setRecitingPoem] = useState(false);
  const [sortShortFirst, setSortShortFirst] = useState(false);

  const filteredStories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = stories.filter((story) => {
      const catMatch =
        selectedCategory === 'All Curations' || story.category === selectedCategory;
      const textMatch =
        !q ||
        story.title.toLowerCase().includes(q) ||
        story.author.toLowerCase().includes(q) ||
        story.excerpt.toLowerCase().includes(q) ||
        story.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    if (sortShortFirst) {
      return [...list].sort((a, b) => parseInt(a.readTime) - parseInt(b.readTime));
    }
    return list;
  }, [stories, searchQuery, selectedCategory, sortShortFirst]);

  const handleRecitePoem = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      onShowToast('Reciting stanzas in quiet contemplation...');
      return;
    }
    if (recitingPoem) {
      window.speechSynthesis.cancel();
      setRecitingPoem(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      'Three Stanzas for an Autumn Afternoon, by Silvia Reyes. The afternoon light tilts across the floorboards, measuring what we kept and what we surrendered to the pale whisper of the turning sycamores.'
    );
    utterance.rate = 0.88;
    utterance.onend = () => setRecitingPoem(false);
    utterance.onerror = () => setRecitingPoem(false);
    setRecitingPoem(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-5 md:px-10 pt-5 pb-8">
      {/* Search & Editorial Orientation */}
      <section className="pb-4">
        <div className="flex items-baseline justify-between mb-4">
          <div>
            <span className="text-[11px] font-semibold text-primary tracking-widest uppercase block mb-1">
              Quarterly Edition · Autumn MMXXIV
            </span>
            <h1 className="font-display text-3xl sm:text-4xl text-on-surface tracking-tight">
              Curated Discovery
            </h1>
          </div>
          <button
            type="button"
            aria-label="Toggle reading length sort"
            onClick={() => {
              setSortShortFirst((prev) => !prev);
              onShowToast(
                !sortShortFirst
                  ? 'Sorted by briefest read time'
                  : 'Restored editorial curation order'
              );
            }}
            className={`w-11 h-11 flex items-center justify-center rounded-lg shadow-sm border border-outline-variant/30 transition-all cursor-pointer ${
              sortShortFirst
                ? 'bg-inverse-surface text-inverse-on-surface'
                : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">tune</span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="flex items-center w-full bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/30 px-4 py-3">
          <span className="material-symbols-outlined text-outline mr-3 text-[20px]">
            search
          </span>
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search essays, poetry, authors, or literary themes..."
            type="text"
            className="w-full bg-transparent font-reading text-sm text-on-surface placeholder:text-outline placeholder:italic focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setSearchQuery('')}
              className="text-outline hover:text-on-surface px-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          )}
        </div>
      </section>

      {/* Interactive Category Filter Buttons */}
      <section className="pt-1 pb-6">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 px-4 py-2 rounded-lg text-[11px] font-semibold tracking-wider uppercase transition-all whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-inverse-surface text-inverse-on-surface shadow-sm'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container border border-outline-variant/25'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Responsive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
        {/* Left: Anthology Showcase + Trending Contemplations */}
        <div className="lg:col-span-7 flex flex-col gap-7">
          {/* Featured Curated Anthology */}
          <section>
            <div className="relative w-full rounded-xl overflow-hidden bg-surface-container-lowest shadow-md border border-outline-variant/25 group">
              <div className="relative w-full h-56 sm:h-64 overflow-hidden">
                <img
                  src={IMAGES.japaneseMa}
                  alt="Tranquil Japanese tea room with morning light through shoji screens"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/55 to-transparent" />
                <div className="absolute top-3 left-3 bg-inverse-surface/90 backdrop-blur-md px-3 py-1 rounded-lg">
                  <span className="text-[10px] font-semibold text-inverse-on-surface uppercase tracking-widest">
                    Editor’s Folio · Issue 12
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6 -mt-10 relative z-10">
                <span className="text-[11px] font-semibold text-primary tracking-widest uppercase block mb-1.5">
                  Anthology Showcase
                </span>
                <h2 className="font-display text-2xl text-on-surface tracking-tight mb-2 text-balance">
                  Volume 12: The Japanese Art of Ma (Negative Space)
                </h2>
                <p className="font-reading text-base text-on-surface-variant mb-4 leading-relaxed">
                  Six essays exploring how intentional pause, silence, and typographic restraint elevate modern narrative power.
                </p>

                <div className="flex items-center justify-between bg-surface-container-low/70 rounded-lg p-3">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      <span className="w-6 h-6 rounded-full bg-secondary text-on-secondary flex items-center justify-center text-[10px] font-medium">
                        EN
                      </span>
                      <span className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center text-[10px] font-medium">
                        KM
                      </span>
                      <span className="w-6 h-6 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center text-[10px] font-medium">
                        +4
                      </span>
                    </div>
                    <span className="text-[11px] text-outline uppercase font-medium">
                      6 Contemplations
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAnthologyOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-inverse-surface text-inverse-on-surface rounded-lg text-[11px] font-semibold tracking-wider uppercase hover:bg-primary transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Open Folio</span>
                    <span className="material-symbols-outlined text-[16px]">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Trending Essays & Stories */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">
                  auto_stories
                </span>
                <h3 className="font-display text-xl font-semibold text-on-surface">
                  Trending Contemplations
                </h3>
              </div>
              <span className="text-[11px] text-outline uppercase tracking-wider tabular-nums">
                {filteredStories.length} works
              </span>
            </div>

            {filteredStories.length === 0 ? (
              <div className="p-8 rounded-xl bg-surface-container-low text-center border border-outline-variant/25">
                <p className="font-reading text-base text-on-surface-variant italic">
                  No essays match “{searchQuery}” in {selectedCategory}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All Curations');
                  }}
                  className="mt-3 px-4 py-2 rounded-lg bg-surface-container-lowest text-primary text-xs font-semibold hover:bg-surface-container transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {filteredStories.map((story) => (
                  <article
                    key={story.id}
                    onClick={() => onOpenStory(story)}
                    className="p-5 rounded-xl bg-surface-container-lowest shadow-sm border border-outline-variant/25 hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <div className="flex gap-4 items-start">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1.5 text-[11px] text-outline uppercase tracking-wider">
                          <span className="font-medium">{story.author}</span>
                          <span aria-hidden="true">·</span>
                          <span>{story.readTime}</span>
                          {story.badge && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-secondary font-semibold">
                                {story.badge}
                              </span>
                            </>
                          )}
                        </div>
                        <h4 className="font-display text-lg font-semibold leading-snug text-on-surface mb-2">
                          {story.title}
                        </h4>
                        <p className="font-reading text-sm text-on-surface-variant line-clamp-2 mb-3">
                          {story.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 text-xs text-primary font-medium">
                            <span className="material-symbols-outlined text-[15px]">
                              edit_note
                            </span>
                            <span className="tabular-nums">
                              {story.highlightsCount || 120} highlights
                            </span>
                          </span>
                          <button
                            type="button"
                            aria-label="Bookmark story"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleBookmark(story.id);
                            }}
                            className="w-10 h-10 flex items-center justify-center text-outline hover:text-primary transition-colors rounded-full cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-[20px] text-primary">
                              {story.bookmarked ? 'bookmark_added' : 'bookmark_add'}
                            </span>
                          </button>
                        </div>
                      </div>
                      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden shrink-0 bg-surface-container">
                        <img
                          src={story.image}
                          alt={story.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right: Poetic Spotlight & Voices to Follow */}
        <div className="lg:col-span-5 flex flex-col gap-7">
          {/* Curated Poetry Spotlight */}
          <section>
            <div className="rounded-xl bg-secondary-container text-on-secondary-container p-5 sm:p-6 shadow-sm border border-outline-variant/20">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-primary text-[18px]">
                    temp_preferences_custom
                  </span>
                  <span className="text-[11px] font-semibold text-on-secondary-fixed-variant tracking-widest uppercase">
                    Poetic Spotlight
                  </span>
                </div>
                <span className="text-[11px] text-on-secondary-fixed-variant opacity-80 tabular-nums">
                  No. 88
                </span>
              </div>

              <div className="relative py-2 px-1">
                <span className="font-display text-5xl text-primary-container/50 absolute -top-3 -left-1 select-none leading-none">
                  “
                </span>
                <blockquote className="font-reading text-base sm:text-lg leading-relaxed italic text-on-secondary-container pl-4 relative z-10">
                  The afternoon light tilts across the floorboards,
                  <br />
                  measuring what we kept and what we surrendered
                  <br />
                  to the pale whisper of the turning sycamores.
                </blockquote>
              </div>

              <div className="mt-4 pt-3 flex items-center justify-between bg-surface-bright/65 rounded-lg px-3.5 py-2.5">
                <div>
                  <h5 className="font-display text-base font-semibold text-on-surface leading-tight">
                    Three Stanzas for an Autumn Afternoon
                  </h5>
                  <p className="text-[11px] text-on-secondary-fixed-variant tracking-wider uppercase mt-0.5">
                    Silvia Reyes · Collected Verse
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Listen to recitation"
                  onClick={handleRecitePoem}
                  className="w-10 h-10 rounded-full bg-surface-container-lowest text-primary shadow-sm flex items-center justify-center hover:scale-105 active:scale-95 transition-transform shrink-0 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {recitingPoem ? 'stop' : 'volume_up'}
                  </span>
                </button>
              </div>
            </div>
          </section>

          {/* Voices to Follow */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">
                  person_celebrate
                </span>
                <h3 className="font-display text-xl font-semibold text-on-surface">
                  Voices to Follow
                </h3>
              </div>
              <span className="text-[11px] text-primary tracking-wider uppercase font-semibold">
                Fellows
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3.5">
              {authors.map((author) => (
                <div
                  key={author.id}
                  className="p-4 bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/25 flex lg:flex-row flex-col items-center lg:items-center text-center lg:text-left gap-3.5"
                >
                  <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 bg-surface-container ring-1 ring-primary/20">
                    <img
                      src={author.avatar}
                      alt={author.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-display text-base font-semibold text-on-surface leading-snug">
                      {author.name}
                    </h4>
                    <span className="text-[10px] text-outline tracking-wider uppercase block mt-0.5 mb-1">
                      {author.discipline}
                    </span>
                    <p className="font-reading text-xs leading-snug text-on-surface-variant line-clamp-2">
                      {author.bio}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleFollow(author.id)}
                    className={`px-3.5 py-2 rounded-lg text-[11px] font-semibold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      author.following
                        ? 'bg-inverse-surface text-inverse-on-surface'
                        : 'bg-surface-container-low hover:bg-inverse-surface hover:text-inverse-on-surface text-on-surface'
                    }`}
                  >
                    {author.following ? 'Following' : 'Follow Folio'}
                  </button>
                </div>
              ))}
            </div>
          </section>

          <footer className="pt-2 pb-4 text-center">
            <div className="inline-flex items-center gap-2 text-outline-variant mb-1.5">
              <span className="h-px w-8 bg-outline-variant/50" />
              <span className="material-symbols-outlined text-[16px] text-primary">
                edit
              </span>
              <span className="h-px w-8 bg-outline-variant/50" />
            </div>
            <p className="text-[10px] text-outline uppercase tracking-widest">
              EliXR Literary Review · Printed &amp; Dispatched Digitally
            </p>
          </footer>
        </div>
      </div>

      {/* Anthology Folio Index Modal */}
      {anthologyOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setAnthologyOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-surface p-6 shadow-2xl border border-outline-variant/40"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-primary">
                  Editor’s Folio · Issue 12
                </span>
                <h3 className="font-display text-2xl text-on-surface mt-1">
                  The Japanese Art of Ma
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setAnthologyOpen(false)}
                className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
            <p className="font-reading text-sm text-on-surface-variant mb-4 leading-relaxed">
              Six curated meditations on negative space, architectural pause, and unhurried syntax.
            </p>
            <ul className="divide-y divide-outline-variant/25 mb-5">
              {MA_ANTHOLOGY_ESSAYS.map((title, idx) => (
                <li key={idx} className="py-2.5 flex items-center justify-between gap-3">
                  <span className="font-reading text-sm text-on-surface">{title}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setAnthologyOpen(false);
                      onOpenStory({
                        id: `ma-${idx}`,
                        title,
                        author: title.split('—')[1]?.trim() || 'EliXR Fellow',
                        category: 'Personal Essays',
                        readTime: '6 min read',
                        excerpt:
                          'An inquiry into how silence holds shape between the lines of a handwritten page.',
                        fullText: [
                          'Ma is not the absence of ornament, nor merely empty margin. It is the poised interval that allows a single cedar beam, a tea bowl, or an unadorned sentence to breathe.',
                          'When we strip away hurried transitions in prose, the reader hears the resonance left behind in the quiet between clauses.',
                        ],
                        image: IMAGES.japaneseMa,
                        bookmarked: false,
                      });
                    }}
                    className="text-xs font-semibold text-primary hover:underline shrink-0 cursor-pointer"
                  >
                    Read
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
