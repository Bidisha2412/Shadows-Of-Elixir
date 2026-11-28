import React, { useState } from 'react';
import { AtmosphereMode, AuthorProfile, Manuscript } from '../types';

interface AuthorFolioProps {
  profile: AuthorProfile;
  manuscripts: Manuscript[];
  onUpdateProfile: (updated: AuthorProfile) => void;
  onOpenManuscript: (id: string) => void;
  onShowToast: (msg: string) => void;
}

type FolioTab = 'selected-works' | 'literary-bio' | 'reading-sanctuary';

export const AuthorFolio: React.FC<AuthorFolioProps> = ({
  profile,
  manuscripts,
  onUpdateProfile,
  onOpenManuscript,
  onShowToast,
}) => {
  const [activeTab, setActiveTab] = useState<FolioTab>('selected-works');
  const [openAccordion, setOpenAccordion] = useState<string | null>('acc-atmosphere');
  const [editModalOpen, setEditModalOpen] = useState(false);

  const [editName, setEditName] = useState(profile.name);
  const [editRole, setEditRole] = useState(profile.role);
  const [editLocation, setEditLocation] = useState(profile.location);
  const [editBio, setEditBio] = useState(profile.bio);

  const publishedWorks = manuscripts.filter((m) => m.status === 'published');
  const totalWords = manuscripts.reduce((acc, m) => {
    return acc + m.paragraphs.join(' ').trim().split(/\s+/).filter(Boolean).length;
  }, 0);

  const toggleAccordion = (id: string) => {
    setOpenAccordion((prev) => (prev === id ? null : id));
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...profile,
      name: editName.trim() || profile.name,
      role: editRole.trim() || profile.role,
      location: editLocation.trim() || profile.location,
      bio: editBio.trim() || profile.bio,
    });
    setEditModalOpen(false);
    onShowToast('Author Folio updated.');
  };

  const handleAtmosphereChange = (atmosphere: AtmosphereMode) => {
    onUpdateProfile({ ...profile, atmosphere });
    onShowToast(
      `Atmosphere set to ${
        atmosphere === 'warm'
          ? 'Warm Paper'
          : atmosphere === 'candlelit'
          ? 'Candlelit Sepia'
          : 'Nocturne Ink'
      }`
    );
  };

  const handleExportMarkdown = () => {
    const markdown = manuscripts
      .map(
        (m) =>
          `# ${m.title}\n_${m.genre} · ${m.dateLabel} · ${m.folioName}_\n\n${m.paragraphs.join(
            '\n\n'
          )}`
      )
      .join('\n\n---\n\n');
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${profile.name.toLowerCase().replace(/\s+/g, '-')}-elixr-folio.md`;
    a.click();
    URL.revokeObjectURL(url);
    onShowToast('Exported complete archive as Markdown.');
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-5 md:px-10 pt-5 pb-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Identity & Practice Metrics Column */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Author Profile Identity */}
          <section className="pt-3 pb-6 px-5 bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/25 flex flex-col items-center text-center relative overflow-hidden">
            <div className="relative mb-4">
              <div className="w-24 h-24 rounded-full p-1 bg-surface-container-lowest shadow-[0_4px_20px_rgba(117,90,42,0.12)] border border-primary/20">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-surface-container-low text-primary flex items-center justify-center shadow-sm border border-outline-variant/30">
                <span className="material-symbols-outlined text-[16px]">verified</span>
              </div>
            </div>

            <div className="space-y-1 max-w-xs">
              <h1 className="font-display text-3xl text-on-surface tracking-tight">
                {profile.name}
              </h1>
              <p className="text-xs font-medium text-primary tracking-wide">
                {profile.role}
              </p>
              <div className="flex items-center justify-center gap-1 text-on-surface-variant text-[11px] uppercase pt-0.5">
                <span className="material-symbols-outlined text-[14px]">location_on</span>
                <span>{profile.location}</span>
              </div>
            </div>

            <p className="mt-4 font-reading text-sm sm:text-base text-on-surface-variant max-w-sm italic leading-relaxed">
              “{profile.bio}”
            </p>

            <div className="flex items-center gap-3 mt-5">
              <button
                type="button"
                onClick={() => {
                  setEditName(profile.name);
                  setEditRole(profile.role);
                  setEditLocation(profile.location);
                  setEditBio(profile.bio);
                  setEditModalOpen(true);
                }}
                className="px-4 py-2 rounded-lg bg-surface-container-low text-on-surface text-xs font-medium hover:bg-surface-container transition-colors shadow-xs flex items-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">edit</span>
                <span>Edit Profile</span>
              </button>
              <button
                type="button"
                onClick={() => setOpenAccordion('acc-atmosphere')}
                className="px-4 py-2 rounded-lg bg-surface-container text-on-surface text-xs font-medium hover:bg-surface-container-high transition-colors shadow-xs flex items-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">tune</span>
                <span>Folio Settings</span>
              </button>
            </div>
          </section>

          {/* Literary Craft Overview */}
          <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-outline-variant/25">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-outline-variant/20">
              <span className="text-[11px] font-semibold uppercase text-on-surface-variant tracking-wider">
                Literary Practice
              </span>
              <span className="text-[11px] font-semibold text-primary">
                Active Season
              </span>
            </div>
            <div className="grid grid-cols-2 gap-y-5 gap-x-4">
              <div className="flex flex-col">
                <span className="font-display text-2xl font-semibold text-on-surface tabular-nums">
                  {profile.daysOfPractice}
                </span>
                <span className="font-reading text-xs text-on-surface-variant">
                  Days of Practice
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-2xl font-semibold text-on-surface tabular-nums">
                  {(profile.wordsCrafted + totalWords).toLocaleString()}
                </span>
                <span className="font-reading text-xs text-on-surface-variant">
                  Words Crafted
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-2xl font-semibold text-on-surface tabular-nums">
                  {publishedWorks.length}
                </span>
                <span className="font-reading text-xs text-on-surface-variant">
                  Published Essays
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-2xl font-semibold text-on-surface tabular-nums">
                  {profile.anthologiesCount}
                </span>
                <span className="font-reading text-xs text-on-surface-variant">
                  Anthologies
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Right Showcase Tabs & Sanctuary Preferences Column */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Showcase Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {(
              [
                { id: 'selected-works', label: 'Selected Works' },
                { id: 'literary-bio', label: 'Literary Bio & Influences' },
                { id: 'reading-sanctuary', label: 'Reading Sanctuary' },
              ] as { id: FolioTab; label: string }[]
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-inverse-surface text-inverse-on-surface shadow-sm'
                      : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          {activeTab === 'selected-works' && (
            <div className="flex flex-col gap-4">
              {publishedWorks.map((work) => (
                <article
                  key={work.id}
                  onClick={() => onOpenManuscript(work.id)}
                  className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant/25 hover:shadow-md transition-shadow cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-2 text-[11px] uppercase tracking-wider">
                    <span className="text-secondary font-semibold">
                      {work.issueLabel || 'EliXR Review'}
                    </span>
                    <span className="text-on-surface-variant tabular-nums">
                      18 min read
                    </span>
                  </div>
                  <h2 className="font-display text-2xl text-on-surface mb-2 leading-snug">
                    {work.title}
                  </h2>
                  <p className="font-reading text-sm text-on-surface-variant line-clamp-2 mb-3">
                    {work.paragraphs[0]}
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-outline-variant/20 text-xs">
                    <span className="text-on-surface-variant">
                      {work.genre} · {work.folioName}
                    </span>
                    <span className="text-primary font-medium flex items-center gap-1">
                      Read essay{' '}
                      <span className="material-symbols-outlined text-[16px]">
                        arrow_forward
                      </span>
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}

          {activeTab === 'literary-bio' && (
            <div className="bg-surface-container-lowest rounded-xl p-5 sm:p-6 shadow-sm border border-outline-variant/25 space-y-4">
              <h3 className="font-display text-xl font-semibold text-on-surface">
                Intellectual Genealogies
              </h3>
              <p className="font-reading text-base text-on-surface-variant leading-relaxed">
                Formed by European modernism, architectural phenomenology, and private epistolary journals. Deeply grounded in the slow rhythm of deliberate composition.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-surface-container-low">
                  <span className="material-symbols-outlined text-primary">
                    auto_stories
                  </span>
                  <div>
                    <div className="text-sm font-medium text-on-surface">
                      Joan Didion · Gaston Bachelard · Inger Christensen
                    </div>
                    <div className="text-[11px] text-on-surface-variant uppercase tracking-wider">
                      Core Stylistic Guides
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-surface-container-low">
                  <span className="material-symbols-outlined text-secondary">
                    ink_pen
                  </span>
                  <div>
                    <div className="text-sm font-medium text-on-surface">
                      Pelikan Souverän M800 &amp; Rough Hand-pressed Vellum
                    </div>
                    <div className="text-[11px] text-on-surface-variant uppercase tracking-wider">
                      Tactile Writing Implements
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reading-sanctuary' && (
            <div className="bg-surface-container-lowest rounded-xl p-5 sm:p-6 shadow-sm border border-outline-variant/25">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-xl font-semibold text-on-surface">
                  Current Bedside Stacks
                </h3>
                <span className="text-[11px] text-primary font-semibold uppercase tracking-wider">
                  3 Active Titles
                </span>
              </div>
              <div className="space-y-3">
                <div className="p-3.5 rounded-lg bg-surface-container-low flex justify-between items-center">
                  <div>
                    <div className="font-reading text-base text-on-surface font-medium">
                      The Poetics of Space
                    </div>
                    <div className="text-xs text-on-surface-variant">
                      Gaston Bachelard · Page 114
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-primary text-lg">
                    bookmark
                  </span>
                </div>
                <div className="p-3.5 rounded-lg bg-surface-container-low flex justify-between items-center">
                  <div>
                    <div className="font-reading text-base text-on-surface font-medium">
                      Blue Nights
                    </div>
                    <div className="text-xs text-on-surface-variant">
                      Joan Didion · Finished
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant text-lg">
                    check_circle
                  </span>
                </div>
                <div className="p-3.5 rounded-lg bg-surface-container-low flex justify-between items-center">
                  <div>
                    <div className="font-reading text-base text-on-surface font-medium">
                      Alphabet
                    </div>
                    <div className="text-xs text-on-surface-variant">
                      Inger Christensen · Re-reading
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-primary text-lg">
                    bookmark
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Sanctuary & Preferences Accordions */}
          <section className="pt-2">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase text-on-surface-variant tracking-wider">
                Sanctuary &amp; Preferences
              </span>
              <span className="material-symbols-outlined text-primary text-sm">lock</span>
            </div>

            <div className="bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/25 divide-y divide-outline-variant/25">
              {/* Privacy & Encryption */}
              <div className="p-4 sm:p-5">
                <button
                  type="button"
                  onClick={() => toggleAccordion('acc-privacy')}
                  className="w-full flex items-center justify-between text-left group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-surface-container-low flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-base">
                        shield_lock
                      </span>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-on-surface group-hover:text-primary transition-colors">
                        Privacy &amp; Encryption
                      </h4>
                      <p className="font-reading text-xs text-on-surface-variant">
                        All local drafts zero-knowledge secured
                      </p>
                    </div>
                  </div>
                  <span
                    className={`material-symbols-outlined text-on-surface-variant transition-transform ${
                      openAccordion === 'acc-privacy' ? 'rotate-180' : ''
                    }`}
                  >
                    expand_more
                  </span>
                </button>
                {openAccordion === 'acc-privacy' && (
                  <div className="pt-3 pl-12">
                    <p className="font-reading text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-2">
                      Unfinished essays and margin notes reside privately within your browser sanctuary until you choose to consult the Mentor or publish.
                    </p>
                    <span className="text-[11px] text-primary font-semibold uppercase tracking-wider">
                      Local Vault Active
                    </span>
                  </div>
                )}
              </div>

              {/* Editorial Mentor Sensibility */}
              <div className="p-4 sm:p-5">
                <button
                  type="button"
                  onClick={() => toggleAccordion('acc-mentor')}
                  className="w-full flex items-center justify-between text-left group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-surface-container-low flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-base">
                        psychology_alt
                      </span>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-on-surface group-hover:text-primary transition-colors">
                        Editorial Mentor Sensibility
                      </h4>
                      <p className="font-reading text-xs text-on-surface-variant">
                        {profile.pacing} Pacing · {profile.critiqueTone} Critique
                      </p>
                    </div>
                  </div>
                  <span
                    className={`material-symbols-outlined text-on-surface-variant transition-transform ${
                      openAccordion === 'acc-mentor' ? 'rotate-180' : ''
                    }`}
                  >
                    expand_more
                  </span>
                </button>
                {openAccordion === 'acc-mentor' && (
                  <div className="pt-3 pl-12 space-y-3">
                    <p className="font-reading text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      Feedback highlights sentence rhythm, acoustic balance, and sensory vocabulary rather than formulaic grammar rules.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {(['Reflective', 'Lyrical', 'Concise'] as const).map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => onUpdateProfile({ ...profile, pacing: p })}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                            profile.pacing === p
                              ? 'bg-inverse-surface text-inverse-on-surface'
                              : 'bg-surface-container text-on-surface'
                          }`}
                        >
                          Pacing: {p}
                        </button>
                      ))}
                      {(['Socratic', 'Gentle', 'Direct'] as const).map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => onUpdateProfile({ ...profile, critiqueTone: t })}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                            profile.critiqueTone === t
                              ? 'bg-primary text-on-primary'
                              : 'bg-surface-container text-on-surface'
                          }`}
                        >
                          Tone: {t}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Typography & Atmosphere */}
              <div className="p-4 sm:p-5">
                <button
                  type="button"
                  onClick={() => toggleAccordion('acc-atmosphere')}
                  className="w-full flex items-center justify-between text-left group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-surface-container-low flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-base">
                        palette
                      </span>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-on-surface group-hover:text-primary transition-colors">
                        Typography &amp; Atmosphere
                      </h4>
                      <p className="font-reading text-xs text-on-surface-variant">
                        Warm Paper, Candlelit Sepia, or Nocturne Ink
                      </p>
                    </div>
                  </div>
                  <span
                    className={`material-symbols-outlined text-on-surface-variant transition-transform ${
                      openAccordion === 'acc-atmosphere' ? 'rotate-180' : ''
                    }`}
                  >
                    expand_more
                  </span>
                </button>
                {openAccordion === 'acc-atmosphere' && (
                  <div className="pt-3 pl-12 space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {(
                        [
                          { id: 'warm', label: 'Warm Paper' },
                          { id: 'candlelit', label: 'Candlelit Sepia' },
                          { id: 'nocturne', label: 'Nocturne Ink' },
                        ] as { id: AtmosphereMode; label: string }[]
                      ).map((mode) => (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => handleAtmosphereChange(mode.id)}
                          className={`px-3.5 py-2 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                            profile.atmosphere === mode.id
                              ? 'bg-inverse-surface text-inverse-on-surface'
                              : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                          }`}
                        >
                          {mode.label}
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-1 text-xs text-on-surface-variant">
                      <span>Studio Reading Size</span>
                      <div className="flex gap-1.5">
                        {(['standard', 'generous'] as const).map((sz) => (
                          <button
                            key={sz}
                            type="button"
                            onClick={() => onUpdateProfile({ ...profile, fontSize: sz })}
                            className={`px-2.5 py-1 rounded text-xs capitalize cursor-pointer ${
                              profile.fontSize === sz
                                ? 'bg-primary text-on-primary'
                                : 'bg-surface-container text-on-surface'
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Account & Export */}
              <div className="p-4 sm:p-5">
                <button
                  type="button"
                  onClick={() => toggleAccordion('acc-export')}
                  className="w-full flex items-center justify-between text-left group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-surface-container-low flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-base">
                        inventory_2
                      </span>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-on-surface group-hover:text-primary transition-colors">
                        Account &amp; Export
                      </h4>
                      <p className="font-reading text-xs text-on-surface-variant">
                        Markdown Archive or Letterpress Print
                      </p>
                    </div>
                  </div>
                  <span
                    className={`material-symbols-outlined text-on-surface-variant transition-transform ${
                      openAccordion === 'acc-export' ? 'rotate-180' : ''
                    }`}
                  >
                    expand_more
                  </span>
                </button>
                {openAccordion === 'acc-export' && (
                  <div className="pt-3 pl-12">
                    <p className="font-reading text-xs sm:text-sm text-on-surface-variant mb-3">
                      Retain complete archival custody of your writing folio in universally readable formats.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={handleExportMarkdown}
                        className="px-3.5 py-2 rounded-lg bg-surface-container text-xs font-semibold text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer"
                      >
                        Export Archive (.md)
                      </button>
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="px-3.5 py-2 rounded-lg bg-surface-container text-xs font-semibold text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer"
                      >
                        Print PDF
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          <div className="py-4 flex flex-col items-center justify-center opacity-50">
            <div className="w-8 h-0.5 bg-outline-variant mb-2" />
            <span className="font-display text-lg tracking-widest text-on-surface">
              EliXR
            </span>
            <span className="text-[10px] text-outline uppercase tracking-widest mt-0.5">
              Folio · Edition VIII
            </span>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {editModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setEditModalOpen(false)}
        >
          <form
            onSubmit={handleSaveProfile}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-surface p-6 shadow-2xl border border-outline-variant/40 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-semibold text-on-surface">
                Edit Author Folio
              </h3>
              <button
                type="button"
                onClick={() => setEditModalOpen(false)}
                className="text-outline hover:text-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                Name
              </label>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full rounded-lg bg-surface-container-lowest border border-outline-variant/40 px-3.5 py-2 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                Literary Discipline
              </label>
              <input
                type="text"
                value={editRole}
                onChange={(e) => setEditRole(e.target.value)}
                className="w-full rounded-lg bg-surface-container-lowest border border-outline-variant/40 px-3.5 py-2 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                Cities / Sanctuary
              </label>
              <input
                type="text"
                value={editLocation}
                onChange={(e) => setEditLocation(e.target.value)}
                className="w-full rounded-lg bg-surface-container-lowest border border-outline-variant/40 px-3.5 py-2 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                Editorial Bio
              </label>
              <textarea
                rows={3}
                value={editBio}
                onChange={(e) => setEditBio(e.target.value)}
                className="w-full rounded-lg bg-surface-container-lowest border border-outline-variant/40 px-3.5 py-2 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditModalOpen(false)}
                className="px-4 py-2 rounded-lg text-xs font-medium text-on-surface-variant hover:bg-surface-container cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-inverse-surface text-inverse-on-surface text-xs font-semibold cursor-pointer"
              >
                Save Folio
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
