import React, { useMemo, useState } from 'react';
import { DEFAULT_MENTOR_ANALYSIS } from '../data/initialData';
import { AuthorProfile, Manuscript, MentorAnalysis } from '../types';

interface AIWritingMentorProps {
  manuscript: Manuscript;
  profile: AuthorProfile;
  onUpdateManuscript: (updated: Manuscript) => void;
  onBackToStudio: () => void;
  onShowToast: (msg: string) => void;
}

export const AIWritingMentor: React.FC<AIWritingMentorProps> = ({
  manuscript,
  profile,
  onUpdateManuscript,
  onBackToStudio,
  onShowToast,
}) => {
  const [selectedParagraphIdx, setSelectedParagraphIdx] = useState(
    manuscript.paragraphs.length > 1 ? 1 : 0
  );
  const [analysis, setAnalysis] = useState<MentorAnalysis>(DEFAULT_MENTOR_ANALYSIS);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [appliedPhrase, setAppliedPhrase] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const safeIdx = Math.min(selectedParagraphIdx, Math.max(0, manuscript.paragraphs.length - 1));
  const activePassage = manuscript.paragraphs[safeIdx] || '';

  const passageWordCount = useMemo(
    () => activePassage.trim().split(/\s+/).filter(Boolean).length,
    [activePassage]
  );

  // Real sentence length matrix computed from the active manuscript
  const sentenceLengths = useMemo(() => {
    const raw = (manuscript.paragraphs.join(' ') || activePassage)
      .split(/[.!?]+/)
      .map((s) => s.trim().split(/\s+/).filter(Boolean).length)
      .filter((len) => len > 0)
      .slice(0, 6);
    if (raw.length === 0) return [12, 31, 16, 28, 8, 22];
    return raw;
  }, [manuscript.paragraphs, activePassage]);

  const maxSentenceLen = Math.max(20, ...sentenceLengths);

  const handleAnalyzeWithGemini = async () => {
    if (!activePassage.trim()) {
      onShowToast('Add a passage in the Writing Studio first.');
      return;
    }
    setIsAnalyzing(true);
    setErrorMsg(null);
    setAppliedPhrase(null);
    try {
      const res = await fetch('/api/mentor/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: manuscript.title,
          genre: manuscript.genre,
          passage: activePassage,
          fullText: manuscript.paragraphs.join('\n\n'),
          sensibility: {
            pacing: profile.pacing,
            critiqueTone: profile.critiqueTone,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Unable to reach Literary Mentor.');
      }
      setAnalysis({
        resonanceLabel: data.resonanceLabel || 'High Resonance',
        voiceAssessment: data.voiceAssessment || DEFAULT_MENTOR_ANALYSIS.voiceAssessment,
        targetPhrase: data.targetPhrase || activePassage.split(' ').slice(0, 4).join(' '),
        suggestedPhrase: data.suggestedPhrase || 'with quiet clarity',
        tuningRationale: data.tuningRationale || 'deepens rhythmic balance.',
        sensoryTitle: data.sensoryTitle || 'Deepen Sensory Texture',
        sensorySubtitle: data.sensorySubtitle || 'Tactile grounding',
        sensoryPrompt: data.sensoryPrompt || DEFAULT_MENTOR_ANALYSIS.sensoryPrompt,
        sensorySeeds:
          Array.isArray(data.sensorySeeds) && data.sensorySeeds.length > 0
            ? data.sensorySeeds
            : DEFAULT_MENTOR_ANALYSIS.sensorySeeds,
        metaphorTitle: data.metaphorTitle || 'Unpack Central Motif',
        metaphorSubtitle: data.metaphorSubtitle || 'Thematic tension',
        metaphorQuestion: data.metaphorQuestion || DEFAULT_MENTOR_ANALYSIS.metaphorQuestion,
        marginaliaPrompts:
          Array.isArray(data.marginaliaPrompts) && data.marginaliaPrompts.length > 0
            ? data.marginaliaPrompts
            : DEFAULT_MENTOR_ANALYSIS.marginaliaPrompts,
      });
      onShowToast('Gemini Literary Mentor has attuned to your passage.');
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to consult the Literary Mentor at this moment.'
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleApplySuggestion = () => {
    if (!analysis.targetPhrase || !analysis.suggestedPhrase) return;
    const updatedParagraphs = [...manuscript.paragraphs];
    const current = updatedParagraphs[safeIdx] || '';
    if (current.includes(analysis.targetPhrase)) {
      updatedParagraphs[safeIdx] = current.replace(
        analysis.targetPhrase,
        analysis.suggestedPhrase
      );
      onUpdateManuscript({
        ...manuscript,
        paragraphs: updatedParagraphs,
        updatedLabel: 'Edited just now',
      });
      setAppliedPhrase(analysis.suggestedPhrase);
      onShowToast(`Adopted: “${analysis.suggestedPhrase}”`);
    } else {
      updatedParagraphs[safeIdx] = `${current} (${analysis.suggestedPhrase})`;
      onUpdateManuscript({
        ...manuscript,
        paragraphs: updatedParagraphs,
        updatedLabel: 'Edited just now',
      });
      setAppliedPhrase(analysis.suggestedPhrase);
      onShowToast(`Appended refinement: “${analysis.suggestedPhrase}”`);
    }
  };

  const handleKeepOriginal = () => {
    setAppliedPhrase(null);
    onShowToast('Preserved your original phrasing.');
  };

  const handleInsertPrompt = (promptText: string) => {
    const updatedParagraphs = [
      ...manuscript.paragraphs,
      `[Marginalia Prompt: ${promptText}]`,
    ];
    onUpdateManuscript({
      ...manuscript,
      paragraphs: updatedParagraphs,
      updatedLabel: 'Edited just now',
    });
    onShowToast('Inserted marginalia prompt into your manuscript.');
  };

  const handleInsertSeed = (seed: string) => {
    const updatedParagraphs = [...manuscript.paragraphs];
    updatedParagraphs[safeIdx] = `${updatedParagraphs[safeIdx]} — ${seed.toLowerCase()}.`;
    onUpdateManuscript({
      ...manuscript,
      paragraphs: updatedParagraphs,
      updatedLabel: 'Edited just now',
    });
    onShowToast(`Wove “${seed}” into passage.`);
  };

  const handleListenCadence = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      onShowToast('Echoing acoustic cadence in silence...');
      return;
    }
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(activePassage);
    utterance.rate = 0.88;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  // Render passage with highlighted targetPhrase if present
  const renderHighlightedPassage = () => {
    const phrase = appliedPhrase || analysis.targetPhrase;
    if (!phrase || !activePassage.includes(phrase)) {
      return `“${activePassage}”`;
    }
    const idx = activePassage.indexOf(phrase);
    const before = activePassage.slice(0, idx);
    const after = activePassage.slice(idx + phrase.length);
    return (
      <>
        “{before}
        <span
          className={`px-1.5 py-0.5 rounded font-medium transition-colors ${
            appliedPhrase
              ? 'bg-primary-fixed/70 text-on-primary-fixed'
              : 'bg-secondary-fixed/60 text-on-surface'
          }`}
        >
          {phrase}
        </span>
        {after}”
      </>
    );
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-5 md:px-10 pt-4 pb-12">
      {/* Top Meta Banner */}
      <div className="pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-outline-variant/25">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-surface-container-high text-primary">
              <span className="material-symbols-outlined text-[15px]">ink_pen</span>
            </span>
            <span className="text-[11px] font-semibold text-primary tracking-widest uppercase">
              EliXR Literary Mentor · Attuned ({profile.critiqueTone})
            </span>
          </div>
          <div className="flex flex-wrap items-baseline gap-2">
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-on-surface">
              {manuscript.title || 'Untitled Reflection'}
            </h1>
            <span className="font-reading text-sm text-secondary italic">
              {manuscript.folioName}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onBackToStudio}
            className="px-3.5 py-2 rounded-lg bg-surface-container-low text-on-surface text-xs font-medium hover:bg-surface-container transition-colors cursor-pointer"
          >
            Back to Studio
          </button>
          <button
            type="button"
            disabled={isAnalyzing}
            onClick={handleAnalyzeWithGemini}
            className="px-4 py-2 rounded-lg bg-inverse-surface text-inverse-on-surface text-xs font-semibold flex items-center gap-1.5 shadow-sm hover:opacity-95 disabled:opacity-50 transition-all cursor-pointer"
          >
            <span
              className={`material-symbols-outlined text-[16px] text-primary-fixed-dim ${
                isAnalyzing ? 'animate-spin' : ''
              }`}
            >
              {isAnalyzing ? 'progress_activity' : 'auto_awesome'}
            </span>
            <span>
              {isAnalyzing ? 'Contemplating...' : 'Analyze Passage with Gemini'}
            </span>
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="mt-4 p-4 rounded-xl bg-error-container/60 text-on-error-container text-sm flex items-center justify-between gap-4">
          <span>{errorMsg}</span>
          <button
            type="button"
            onClick={() => setErrorMsg(null)}
            className="text-xs font-semibold underline shrink-0 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Paragraph Selector if manuscript has multiple paragraphs */}
      {manuscript.paragraphs.length > 1 && (
        <div className="mt-4 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <span className="text-[11px] uppercase tracking-wider text-outline shrink-0">
            Contemplate:
          </span>
          {manuscript.paragraphs.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setSelectedParagraphIdx(idx);
                setAppliedPhrase(null);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors shrink-0 cursor-pointer tabular-nums ${
                safeIdx === idx
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
              }`}
            >
              Paragraph {idx + 1}
            </button>
          ))}
        </div>
      )}

      {/* Main Responsive 2-Column Editorial Mentorship Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-5">
        {/* Left Column: Passage in Contemplation + Editorial Voice Hero */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          {/* Active Focus Passage Card */}
          <section className="relative bg-surface-container-lowest rounded-xl p-5 sm:p-6 shadow-sm border border-outline-variant/25 overflow-hidden">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-[18px]">
                  format_quote
                </span>
                <span className="text-[11px] font-semibold text-secondary uppercase tracking-wider">
                  Passage in Contemplation
                </span>
              </div>
              <span className="text-xs text-outline tabular-nums">
                Paragraph {safeIdx + 1} of {manuscript.paragraphs.length}
              </span>
            </div>

            <div className="pl-4 py-1 border-l-2 border-primary-container">
              <p className="font-reading text-lg text-on-surface leading-relaxed">
                {renderHighlightedPassage()}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-outline-variant/20 flex items-center justify-between text-secondary text-xs">
              <div className="flex items-center gap-2 tabular-nums">
                <span>{passageWordCount} words</span>
                <span aria-hidden="true">·</span>
                <span>{profile.pacing} pacing</span>
              </div>
              <button
                type="button"
                onClick={handleListenCadence}
                className="flex items-center gap-1.5 text-primary hover:text-on-surface transition-colors py-1.5 px-3 rounded-lg bg-surface-container-low font-medium cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">
                  {isSpeaking ? 'stop_circle' : 'volume_up'}
                </span>
                <span>{isSpeaking ? 'Stop cadence' : 'Listen cadence'}</span>
              </button>
            </div>
          </section>

          {/* Editorial Voice & Rhythm Hero Card */}
          <section className="bg-surface-container rounded-xl p-5 sm:p-6 shadow-sm border border-outline-variant/30">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary">
                  <span className="material-symbols-outlined text-[18px]">
                    auto_awesome
                  </span>
                </div>
                <div>
                  <h2 className="font-display text-lg font-semibold text-on-surface leading-snug">
                    Editorial Voice &amp; Rhythm
                  </h2>
                  <p className="text-xs text-secondary">
                    Elena Vance · Senior Prose Reader
                  </p>
                </div>
              </div>
              <span className="text-[11px] text-primary uppercase font-semibold tracking-wider">
                {analysis.resonanceLabel}
              </span>
            </div>

            <p className="font-reading text-base text-on-surface-variant leading-relaxed mb-4">
              {analysis.voiceAssessment}
            </p>

            <div className="bg-surface-container-lowest/90 rounded-xl p-4 mb-4 border border-outline-variant/25">
              <div className="flex items-center gap-1.5 mb-1.5">
                <span className="material-symbols-outlined text-primary text-[16px]">
                  tips_and_updates
                </span>
                <span className="text-[11px] text-primary uppercase tracking-wider font-semibold">
                  Tuning Suggestion
                </span>
              </div>
              <p className="font-reading text-sm sm:text-base text-on-surface leading-relaxed">
                Consider refining{' '}
                <span className="italic text-secondary line-through">
                  “{analysis.targetPhrase}”
                </span>{' '}
                to{' '}
                <span className="font-semibold text-primary">
                  “{analysis.suggestedPhrase}”
                </span>{' '}
                — {analysis.tuningRationale}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleApplySuggestion}
                className="flex-1 min-h-[44px] py-2.5 px-4 rounded-lg bg-inverse-surface text-inverse-on-surface text-xs font-semibold flex items-center justify-center gap-1.5 hover:opacity-95 active:scale-[0.99] transition-all shadow-sm cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">check</span>
                <span>Apply Suggestion</span>
              </button>
              <button
                type="button"
                onClick={handleKeepOriginal}
                className="min-h-[44px] py-2.5 px-4 rounded-lg bg-surface-container-high text-on-surface-variant text-xs font-semibold flex items-center justify-center hover:bg-surface-container-highest active:scale-[0.99] transition-all cursor-pointer"
              >
                Keep Original
              </button>
            </div>
          </section>

          {/* Sovereign Voice Tenet Banner */}
          <div className="bg-surface-container-high/70 rounded-xl p-4 flex items-center gap-3.5 border border-outline-variant/25">
            <div className="w-10 h-10 rounded-full bg-primary/12 flex items-center justify-center shrink-0 text-primary">
              <span className="material-symbols-outlined text-[22px]">verified_user</span>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-on-surface uppercase tracking-wider">
                Your Voice is Sovereign
              </h4>
              <p className="font-reading text-xs sm:text-sm text-secondary leading-snug mt-0.5">
                EliXR never rewrites your authentic cadence without your conscious, deliberate consent.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Inquiry & Exploration + Rhythm Matrix + Marginalia Prompts */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-xl font-semibold text-on-surface">
              Inquiry &amp; Exploration
            </h3>
            <span className="text-[11px] font-semibold text-secondary uppercase tracking-wider">
              3 Modules
            </span>
          </div>

          {/* Module 1: Sensory Texture */}
          <div className="bg-surface-container-low rounded-xl p-5 shadow-sm border border-outline-variant/25">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-secondary-container flex items-center justify-center text-on-secondary-container shrink-0">
                <span className="material-symbols-outlined text-[19px]">flare</span>
              </div>
              <div>
                <h4 className="font-display text-base font-semibold text-on-surface leading-tight">
                  {analysis.sensoryTitle}
                </h4>
                <p className="text-xs text-secondary">{analysis.sensorySubtitle}</p>
              </div>
            </div>
            <p className="mt-3 font-reading text-sm text-on-surface-variant leading-relaxed">
              {analysis.sensoryPrompt}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {analysis.sensorySeeds.map((seed) => (
                <button
                  key={seed}
                  type="button"
                  onClick={() => handleInsertSeed(seed)}
                  title="Click to weave into active paragraph"
                  className="text-xs px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                  + {seed}
                </button>
              ))}
            </div>
          </div>

          {/* Module 2: Cadence & Sentence Flow (Live SVG Rhythm Matrix) */}
          <div className="bg-surface-container-low rounded-xl p-5 shadow-sm border border-outline-variant/25">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-primary-fixed flex items-center justify-center text-on-primary-fixed">
                  <span className="material-symbols-outlined text-[19px]">waves</span>
                </div>
                <div>
                  <h4 className="font-display text-base font-semibold text-on-surface leading-tight">
                    Cadence &amp; Sentence Flow
                  </h4>
                  <p className="text-xs text-secondary">Live syllabic &amp; word pacing</p>
                </div>
              </div>
              <span className="text-[10px] text-primary uppercase font-semibold tracking-wider">
                Rhythmic Wave
              </span>
            </div>

            <div className="bg-surface-container-lowest rounded-lg p-3 border border-outline-variant/20">
              <div className="flex items-center justify-between text-secondary mb-2">
                <span className="text-[10px] font-semibold uppercase tracking-wider">
                  Rhythm Matrix
                </span>
                <span className="text-[11px] text-outline">Sentence word lengths</span>
              </div>
              <svg
                className="w-full h-14 text-primary-container"
                fill="none"
                viewBox="0 0 280 48"
                xmlns="http://www.w3.org/2000/svg"
              >
                <line
                  stroke="currentColor"
                  strokeDasharray="3 3"
                  strokeOpacity="0.25"
                  x1="0"
                  x2="280"
                  y1="24"
                  y2="24"
                />
                {sentenceLengths.map((len, idx) => {
                  const barHeight = Math.max(8, Math.round((len / maxSentenceLen) * 36));
                  const x = 14 + idx * 44;
                  const y = 44 - barHeight;
                  const isLongest = len === Math.max(...sentenceLengths);
                  return (
                    <rect
                      key={idx}
                      x={x}
                      y={y}
                      width="26"
                      height={barHeight}
                      rx="3"
                      fill={isLongest ? '#755a2a' : 'currentColor'}
                      fillOpacity={isLongest ? 1 : 0.42}
                    />
                  );
                })}
              </svg>
              <div className="flex items-center justify-between text-secondary mt-1.5 tabular-nums text-[11px]">
                {sentenceLengths.map((len, idx) => (
                  <span key={idx}>
                    S{idx + 1} ({len}w)
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Module 3: Metaphor Unpacking */}
          <div className="bg-surface-container-low rounded-xl p-5 shadow-sm border border-outline-variant/25">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed shrink-0">
                <span className="material-symbols-outlined text-[19px]">explore</span>
              </div>
              <div>
                <h4 className="font-display text-base font-semibold text-on-surface leading-tight">
                  {analysis.metaphorTitle}
                </h4>
                <p className="text-xs text-secondary">{analysis.metaphorSubtitle}</p>
              </div>
            </div>
            <p className="mt-2.5 font-reading text-sm text-on-surface-variant leading-relaxed">
              {analysis.metaphorQuestion}
            </p>
          </div>

          {/* Marginalia Prompts */}
          <section>
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-[18px]">
                  lightbulb
                </span>
                <h3 className="font-display text-lg font-semibold text-on-surface">
                  Marginalia Prompts
                </h3>
              </div>
              <span className="text-[11px] text-secondary uppercase tracking-wider">
                For Next Stanza
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {analysis.marginaliaPrompts.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-surface-container-lowest rounded-xl p-4 shadow-sm border border-outline-variant/25 flex items-start gap-3"
                >
                  <span className="font-display text-xl text-primary-container leading-none select-none tabular-nums">
                    {idx + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-reading text-sm text-on-surface leading-relaxed">
                      {item.prompt}
                    </p>
                    <span className="inline-block mt-1 text-[11px] text-secondary">
                      {item.effect}
                    </span>
                  </div>
                  <button
                    type="button"
                    title="Insert into manuscript"
                    onClick={() => handleInsertPrompt(item.prompt)}
                    className="shrink-0 w-9 h-9 rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      add_notes
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
