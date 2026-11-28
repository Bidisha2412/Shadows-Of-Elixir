import React, { useMemo, useState } from 'react';
import { AuthorProfile, Manuscript, PrivacyState, ScreenId } from '../types';

interface WritingStudioProps {
  manuscript: Manuscript;
  profile: AuthorProfile;
  onUpdateManuscript: (updated: Manuscript) => void;
  onPublishManuscript: (id: string) => void;
  onOpenMentor: () => void;
  onShowToast: (msg: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

const PRIVACY_STATES: { text: PrivacyState; icon: string }[] = [
  { text: 'Private Draft', icon: 'lock' },
  { text: 'Shared with Mentor', icon: 'auto_awesome' },
  { text: 'Ready for Review', icon: 'done_all' },
];

export const WritingStudio: React.FC<WritingStudioProps> = ({
  manuscript,
  profile,
  onUpdateManuscript,
  onPublishManuscript,
  onOpenMentor,
  onShowToast,
}) => {
  const [showCraftNote, setShowCraftNote] = useState(true);
  const [quickSheetOpen, setQuickSheetOpen] = useState(false);
  const [publishModalOpen, setPublishModalOpen] = useState(false);
  const [epigraphLoading, setEpigraphLoading] = useState(false);
  const [generatedEpigraph, setGeneratedEpigraph] = useState<{
    epigraph: string;
    note?: string;
  } | null>(null);
  const [epigraphError, setEpigraphError] = useState<string | null>(null);

  const bodyText = manuscript.paragraphs.join('\n\n');

  const wordCount = useMemo(() => {
    const combined = `${manuscript.title} ${bodyText}`;
    return combined.trim().split(/\s+/).filter(Boolean).length;
  }, [manuscript.title, bodyText]);

  const estimatedReadMins = Math.max(1, Math.round(wordCount / 220));
  const dailyGoalProgress = Math.min(100, Math.max(12, Math.round((wordCount / 1500) * 100)));

  const handleTitleChange = (title: string) => {
    onUpdateManuscript({
      ...manuscript,
      title,
      updatedLabel: 'Edited just now',
    });
  };

  const handleBodyChange = (value: string) => {
    const paragraphs = value.split(/\n{2,}/);
    onUpdateManuscript({
      ...manuscript,
      paragraphs: paragraphs.length > 0 ? paragraphs : [''],
      updatedLabel: 'Edited just now',
    });
  };

  const handleCyclePrivacy = () => {
    const idx = PRIVACY_STATES.findIndex((s) => s.text === manuscript.privacy);
    const next = PRIVACY_STATES[(idx + 1) % PRIVACY_STATES.length];
    onUpdateManuscript({
      ...manuscript,
      privacy: next.text,
    });
    onShowToast(`Manuscript status: ${next.text}`);
  };

  const handleInsertFormat = (snippet: string, label: string) => {
    const nextParagraphs = [...manuscript.paragraphs];
    if (nextParagraphs.length === 0) {
      nextParagraphs.push(snippet);
    } else {
      const last = nextParagraphs[nextParagraphs.length - 1];
      nextParagraphs[nextParagraphs.length - 1] = last
        ? `${last}\n\n${snippet}`
        : snippet;
    }
    onUpdateManuscript({
      ...manuscript,
      paragraphs: nextParagraphs,
      updatedLabel: 'Edited just now',
    });
    onShowToast(`Added ${label} to canvas`);
  };

  const handleGenerateEpigraph = async () => {
    setEpigraphLoading(true);
    setEpigraphError(null);
    try {
      const res = await fetch('/api/mentor/epigraph', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: manuscript.title,
          genre: manuscript.genre,
          excerpt: bodyText.slice(0, 800),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Unable to generate epigraph');
      }
      setGeneratedEpigraph(data);
    } catch (err: unknown) {
      setEpigraphError(
        err instanceof Error ? err.message : 'Could not reach the Literary Mentor.'
      );
    } finally {
      setEpigraphLoading(false);
    }
  };

  const currentPrivacyMeta =
    PRIVACY_STATES.find((s) => s.text === manuscript.privacy) || PRIVACY_STATES[0];

  return (
    <div className="flex flex-col w-full relative min-w-0 pb-28">
      {/* Subtle Status & Editorial Action Sub-bar */}
      <section className="w-full px-5 md:px-10 py-3 bg-surface-container-lowest/80 backdrop-blur-md border-b border-outline-variant/25 sticky top-16 z-30">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <span className="material-symbols-outlined text-primary text-[16px]">
              check_circle
            </span>
            <p className="text-[11px] text-on-surface-variant truncate uppercase tracking-widest tabular-nums">
              Autosaved ·{' '}
              <span className="font-semibold text-primary">
                {wordCount.toLocaleString()}
              </span>{' '}
              words
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setQuickSheetOpen(true)}
              className="h-9 px-3.5 rounded-lg bg-surface-container-high text-on-surface flex items-center gap-1.5 hover:bg-primary-container/25 transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-primary text-[17px]">
                auto_awesome
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wider">
                Mentor
              </span>
              {manuscript.reflectionCount > 0 && (
                <span className="text-[11px] font-bold text-primary tabular-nums">
                  ({manuscript.reflectionCount})
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setPublishModalOpen(true)}
              className="h-9 px-4 rounded-lg bg-inverse-surface text-inverse-on-surface text-xs font-medium flex items-center gap-1.5 hover:opacity-95 transition-all shadow-sm cursor-pointer"
            >
              <span>{manuscript.status === 'published' ? 'Published' : 'Publish'}</span>
              <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
            </button>
          </div>
        </div>
      </section>

      {/* Editorial Canvas Area */}
      <article className="w-full max-w-[740px] mx-auto px-5 sm:px-8 pt-8 flex flex-col min-w-0">
        {/* Meta Byline Header */}
        <div className="flex flex-wrap items-center gap-2 pb-3 text-[11px] uppercase tracking-wider">
          <span className="text-secondary font-medium">{manuscript.dateLabel}</span>
          <span className="opacity-40" aria-hidden="true">
            ·
          </span>
          <select
            aria-label="Manuscript Genre"
            value={manuscript.genre}
            onChange={(e) =>
              onUpdateManuscript({ ...manuscript, genre: e.target.value })
            }
            className="bg-transparent text-outline font-medium uppercase tracking-wider focus:outline-none cursor-pointer"
          >
            <option value="Personal Essay">Personal Essay</option>
            <option value="Personal Memoir">Personal Memoir</option>
            <option value="Lyric Poetry">Lyric Poetry</option>
            <option value="Fieldnotes">Fieldnotes</option>
            <option value="Literary Criticism">Literary Criticism</option>
          </select>
          <span className="opacity-40" aria-hidden="true">
            ·
          </span>
          <span className="text-primary font-semibold tabular-nums">
            Estimated {estimatedReadMins} Min Read
          </span>
        </div>

        {/* Title Entry Area */}
        <div className="w-full pb-4 pt-1">
          <input
            aria-label="Essay Title"
            type="text"
            value={manuscript.title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="Name your reflection..."
            className="w-full bg-transparent font-display text-3xl sm:text-4xl text-on-surface focus:outline-none placeholder:italic placeholder:text-outline-variant font-medium tracking-tight"
          />
        </div>

        {/* Monogram Artisan Accent Rule */}
        <div className="w-full flex items-center gap-3 py-3 mb-5 opacity-80">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-primary-container to-transparent" />
          <div className="w-6 h-6 rounded-full bg-surface-container flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-[14px]">
              history_edu
            </span>
          </div>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-primary-container to-transparent" />
        </div>

        {/* Inline Mentor Reflection Highlighted Anchor (if present) */}
        {manuscript.highlightedPhrase && (
          <div className="mb-5">
            <button
              type="button"
              onClick={() => setShowCraftNote((v) => !v)}
              className="text-left w-full font-reading text-base sm:text-lg leading-relaxed text-on-surface bg-primary-fixed/35 hover:bg-primary-fixed/50 px-3 py-2 rounded-lg transition-colors cursor-pointer"
            >
              <span>{manuscript.highlightedPhrase}</span>
              <span className="inline-flex items-center align-middle ml-2 text-primary text-xs font-ui font-medium">
                <span className="material-symbols-outlined text-[16px] mr-0.5">
                  stylus_note
                </span>
                Craft note
              </span>
            </button>
          </div>
        )}

        {/* Active Craft Reflection Bubble */}
        {showCraftNote && manuscript.craftNoteBody && (
          <aside className="relative mb-6 p-5 rounded-xl bg-surface-container-low shadow-sm border border-outline-variant/30 transition-all">
            <div className="flex items-start justify-between gap-3 pb-2">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-primary-container/30 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[15px]">
                    psychology_alt
                  </span>
                </div>
                <span className="text-[11px] uppercase text-primary font-semibold tracking-wider">
                  {manuscript.craftNoteTitle || 'Craft Note · Sensory Cadence'}
                </span>
              </div>
              <button
                type="button"
                aria-label="Dismiss note"
                onClick={() => setShowCraftNote(false)}
                className="text-outline-variant hover:text-on-surface transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
            <p className="font-reading text-sm text-on-surface-variant italic pl-8 pb-3 leading-relaxed">
              {manuscript.craftNoteBody}
            </p>
            <div className="flex items-center justify-between pl-8 pt-2 border-t border-outline-variant/20">
              <span className="text-[11px] text-outline">
                {manuscript.reflectionCount} mentor perspectives
              </span>
              <button
                type="button"
                onClick={onOpenMentor}
                className="text-xs font-medium px-3 py-1.5 rounded-lg bg-surface-container-highest text-on-surface hover:bg-primary-container/30 transition-colors cursor-pointer"
              >
                Compare variations
              </button>
            </div>
          </aside>
        )}

        {/* Editable Manuscript Workspace */}
        <div className="w-full">
          <textarea
            aria-label="Manuscript prose editor"
            value={bodyText}
            onChange={(e) => handleBodyChange(e.target.value)}
            rows={Math.max(12, bodyText.split('\n').length + 2)}
            placeholder="Begin inscribing your thoughts here. Double-return creates a new stanza or paragraph..."
            className={`w-full bg-transparent font-reading ${
              profile.fontSize === 'generous' ? 'text-xl' : 'text-lg'
            } text-on-surface leading-[1.85] focus:outline-none resize-y placeholder:italic placeholder:text-outline-variant`}
          />
        </div>

        {/* Visual Sensory Photo Plate (if present on manuscript) */}
        {manuscript.image && (
          <figure className="w-full my-6 rounded-xl overflow-hidden shadow-sm bg-surface-container-high border border-outline-variant/25">
            <img
              src={manuscript.image}
              alt={manuscript.imageCaption || manuscript.title}
              referrerPolicy="no-referrer"
              className="w-full h-56 sm:h-64 object-cover"
            />
            {manuscript.imageCaption && (
              <figcaption className="p-3 bg-surface-container text-center text-[11px] text-on-surface-variant uppercase tracking-wider">
                {manuscript.imageCaption}
              </figcaption>
            )}
          </figure>
        )}

        {/* Pull Quote Module (if present) */}
        {manuscript.pullQuote && (
          <div className="w-full my-5 py-6 px-5 text-center bg-surface-container-lowest rounded-xl border border-outline-variant/25">
            <p className="font-display text-xl italic text-on-surface leading-snug">
              {manuscript.pullQuote}
            </p>
            <div className="mt-3 flex items-center justify-center gap-2">
              <span className="h-px w-6 bg-primary-container" />
              <span className="text-[11px] uppercase tracking-wider text-outline">
                {manuscript.pullQuoteSource || manuscript.folioName}
              </span>
              <span className="h-px w-6 bg-primary-container" />
            </div>
          </div>
        )}

        {/* Journal Milestone Strip */}
        <section className="mt-6 mb-4">
          <div className="w-full p-4 rounded-xl bg-surface-container flex items-center justify-between gap-4 border border-outline-variant/25">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-surface-container-lowest flex items-center justify-center text-primary shadow-xs">
                <span className="material-symbols-outlined text-[20px]">
                  auto_stories
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-on-surface">
                  Journal Milestone
                </span>
                <span className="font-reading text-xs text-on-surface-variant tabular-nums">
                  Daily craft goal: {dailyGoalProgress}% achieved
                </span>
              </div>
            </div>
            <div className="w-28 bg-surface-container-highest h-2 rounded-full overflow-hidden">
              <div
                className="bg-primary h-full rounded-full transition-all duration-500"
                style={{ width: `${dailyGoalProgress}%` }}
              />
            </div>
          </div>
        </section>
      </article>

      {/* Floating Writing Studio Craft Toolbar */}
      <div className="fixed bottom-4 left-0 right-0 z-30 px-4 pointer-events-none flex justify-center">
        <div className="pointer-events-auto w-full max-w-[660px] rounded-2xl bg-surface-container-lowest/95 backdrop-blur-xl shadow-xl border border-outline-variant/35 p-2.5 flex flex-col gap-2">
          {/* Upper Toolbar: Formatting & Privacy */}
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-1">
              <button
                type="button"
                title="Section Heading"
                onClick={() => handleInsertFormat('I. New Movement', 'section heading')}
                className="w-9 h-9 rounded-lg flex items-center justify-center font-display text-sm text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
              >
                H1
              </button>
              <button
                type="button"
                title="Subheading"
                onClick={() => handleInsertFormat('— Quiet Margin —', 'subheading')}
                className="w-9 h-9 rounded-lg flex items-center justify-center font-display text-xs text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer"
              >
                H2
              </button>
              <button
                type="button"
                title="Insert Ellipsis Pause"
                onClick={() => handleInsertFormat('...', 'cadence pause')}
                className="w-9 h-9 rounded-lg flex items-center justify-center font-display italic text-sm text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer"
              >
                I
              </button>
              <button
                type="button"
                title="Insert Pull Quote"
                onClick={() =>
                  handleInsertFormat('“We write to keep faith with the hour.”', 'quote')
                }
                className="w-9 h-9 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">
                  format_quote
                </span>
              </button>
              <button
                type="button"
                title="Insert Marginal Note"
                onClick={() =>
                  handleInsertFormat('[Margin note: revisit sensory texture here]', 'marginal note')
                }
                className="w-9 h-9 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">edit_note</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleCyclePrivacy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container text-on-surface-variant text-[11px] font-medium hover:bg-surface-container-high transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[14px] text-secondary">
                {currentPrivacyMeta.icon}
              </span>
              <span>{currentPrivacyMeta.text}</span>
            </button>
          </div>

          {/* Lower Toolbar: Velocity & Consult Mentor */}
          <div className="flex items-center justify-between px-1.5 pt-1.5 border-t border-surface-container-high/80">
            <div className="flex items-center gap-2 text-on-surface-variant text-[11px] uppercase tracking-wider tabular-nums">
              <span className="material-symbols-outlined text-[15px] text-outline">
                schedule
              </span>
              <span>
                {wordCount.toLocaleString()} words · {estimatedReadMins}m read
              </span>
            </div>

            <button
              type="button"
              onClick={onOpenMentor}
              className="px-4 py-2 rounded-lg bg-primary-container text-on-primary-container text-xs font-semibold flex items-center gap-1.5 shadow-sm hover:opacity-95 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[16px]">draw</span>
              <span>Consult Mentor</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Slide-Up Mentor Dialog Sheet */}
      {quickSheetOpen && (
        <div
          className="fixed inset-0 z-50 bg-inverse-surface/40 backdrop-blur-xs flex flex-col justify-end"
          onClick={() => setQuickSheetOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[680px] mx-auto bg-surface rounded-t-3xl p-6 shadow-2xl flex flex-col max-h-[82vh] overflow-y-auto border-t border-outline-variant/40"
          >
            <div className="w-12 h-1 rounded-full bg-outline-variant mx-auto mb-4" />

            <div className="flex items-center justify-between pb-4 border-b border-outline-variant/25">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container">
                  <span className="material-symbols-outlined text-[19px]">
                    neurology
                  </span>
                </div>
                <div>
                  <h2 className="font-display text-lg font-semibold text-on-surface">
                    EliXR Literary Mentor
                  </h2>
                  <p className="text-[11px] text-secondary uppercase tracking-wider">
                    Personal Essayist Companion
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setQuickSheetOpen(false)}
                className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <div className="flex flex-col gap-3.5 pt-4">
              <div className="p-4 rounded-xl bg-surface-container-low flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-primary font-bold uppercase tracking-wider">
                    1. Atmosphere &amp; Rhythm
                  </span>
                  <span className="text-[11px] text-outline">Opening</span>
                </div>
                <p className="font-reading text-sm text-on-surface leading-relaxed">
                  The passage shifts from observation to introspection smoothly. Allowing a brief pause after concrete architectural textures lets the atmosphere settle before naming emotion.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-surface-container-low flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-primary font-bold uppercase tracking-wider">
                    2. Metaphor Polish
                  </span>
                  <span className="text-[11px] text-outline">Acoustic Motif</span>
                </div>
                <p className="font-reading text-sm text-on-surface leading-relaxed">
                  Ground auditory or tactile motifs by naming specific materials—ash wood, cast iron, cotton rag, or salt air.
                </p>
              </div>

              {generatedEpigraph && (
                <div className="p-4 rounded-xl bg-primary-fixed/35 border border-primary/25 space-y-2">
                  <p className="font-reading text-sm italic text-on-surface">
                    “{generatedEpigraph.epigraph}”
                  </p>
                  {generatedEpigraph.note && (
                    <p className="text-xs text-on-surface-variant">
                      {generatedEpigraph.note}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      onUpdateManuscript({
                        ...manuscript,
                        pullQuote: `“${generatedEpigraph.epigraph}”`,
                        pullQuoteSource: 'Opening Epigraph',
                      });
                      setQuickSheetOpen(false);
                      onShowToast('Epigraph added to manuscript');
                    }}
                    className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                  >
                    Insert into manuscript →
                  </button>
                </div>
              )}

              {epigraphError && (
                <p className="text-xs text-error bg-error-container/50 p-3 rounded-lg">
                  {epigraphError}
                </p>
              )}

              <div className="p-4 rounded-xl bg-surface-container-high/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-1">
                <span className="text-xs text-on-surface-variant font-medium">
                  Would you like a suggested opening epigraph from Gemini?
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={epigraphLoading}
                    onClick={handleGenerateEpigraph}
                    className="px-3.5 py-2 rounded-lg bg-primary text-on-primary text-xs font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer whitespace-nowrap"
                  >
                    {epigraphLoading ? 'Composing...' : 'Generate Epigraph'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setQuickSheetOpen(false);
                      onOpenMentor();
                    }}
                    className="px-3.5 py-2 rounded-lg bg-inverse-surface text-inverse-on-surface text-xs font-semibold cursor-pointer whitespace-nowrap"
                  >
                    Deep Critique
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Publish Confirmation Modal */}
      {publishModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPublishModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-surface p-6 shadow-2xl border border-outline-variant/40 space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-primary">
                Print &amp; Circulation
              </span>
              <button
                type="button"
                onClick={() => setPublishModalOpen(false)}
                className="text-outline hover:text-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <h3 className="font-display text-2xl text-on-surface">
              Publish “{manuscript.title || 'Untitled Essay'}”?
            </h3>
            <p className="font-reading text-sm text-on-surface-variant leading-relaxed">
              This manuscript ({wordCount.toLocaleString()} words) will be bound into your Published Works archive under {manuscript.folioName}.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPublishModalOpen(false)}
                className="px-4 py-2 rounded-lg text-xs font-medium text-on-surface-variant hover:bg-surface-container cursor-pointer"
              >
                Keep as Draft
              </button>
              <button
                type="button"
                onClick={() => {
                  onPublishManuscript(manuscript.id);
                  setPublishModalOpen(false);
                }}
                className="px-4 py-2 rounded-lg bg-inverse-surface text-inverse-on-surface text-xs font-semibold cursor-pointer"
              >
                Publish to Folio
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
