import React, { useState } from 'react';
import {
  ArrowLeft,
  Bell,
  BookOpen,
  Building2,
  CheckCircle2,
  Database,
  FileText,
  Home,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  Lock,
  LogOut,
  MapPin,
  Plus,
  RotateCcw,
  ShieldAlert,
  Star,
  Trash2,
  Upload,
  Utensils,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSchool } from '../context/SchoolContext';
import { SchoolCrest } from '../components/SchoolCrest';
import type {
  AdmissionEnquiry,
  GalleryCategory,
  WeeklyMenuDay,
} from '../types/school';

type AdminTab =
  | 'overview'
  | 'about'
  | 'academics'
  | 'hostel'
  | 'menu'
  | 'facilities'
  | 'gallery'
  | 'enquiries'
  | 'announcements'
  | 'reviews'
  | 'contact'
  | 'privacy';

const GALLERY_CATS: Exclude<GalleryCategory, 'All'>[] = [
  'Campus',
  'Classrooms',
  'Hostel',
  'Food & Dining',
  'Sports',
  'Cultural Events',
  'School Functions',
  'Student Activities',
];

const MENU_TABS: { key: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'overview', label: 'Overview', icon: LayoutDashboard },
  { key: 'enquiries', label: 'Enquiries', icon: Inbox },
  { key: 'about', label: 'About & Vision', icon: FileText },
  { key: 'academics', label: 'Academics', icon: BookOpen },
  { key: 'hostel', label: 'Hostel & Routine', icon: Home },
  { key: 'menu', label: 'Food Menu', icon: Utensils },
  { key: 'facilities', label: 'Facilities', icon: Building2 },
  { key: 'gallery', label: 'Gallery', icon: ImageIcon },
  { key: 'announcements', label: 'Notices', icon: Bell },
  { key: 'reviews', label: 'Reviews', icon: Star },
  { key: 'contact', label: 'Contact & Maps', icon: MapPin },
  { key: 'privacy', label: 'Photo Removals', icon: ShieldAlert },
];

export const AdminDashboard: React.FC = () => {
  const {
    state,
    isAdmin,
    adminEmail,
    supabaseConnected,
    loginAdmin,
    logoutAdmin,
    updateSiteContent,
    updateAcademicLevel,
    updateDailyRoutine,
    updateWeeklyMenu,
    upsertFacility,
    deleteFacility,
    addGalleryItem,
    deleteGalleryItem,
    upsertAnnouncement,
    deleteAnnouncement,
    addReview,
    deleteReview,
    updateEnquiryStatus,
    updateRemovalStatus,
    resetDemoData,
  } = useSchool();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [savedToast, setSavedToast] = useState('');

  // Gallery upload form
  const [galTitle, setGalTitle] = useState('');
  const [galCat, setGalCat] = useState<Exclude<GalleryCategory, 'All'>>('Campus');
  const [galCaption, setGalCaption] = useState('');
  const [galAuthentic, setGalAuthentic] = useState(true);
  const [galFile, setGalFile] = useState<File | null>(null);
  const [galUrl, setGalUrl] = useState('');

  // Announcement form
  const [annTitle, setAnnTitle] = useState('');
  const [annBody, setAnnBody] = useState('');
  const [annDate, setAnnDate] = useState('Current Notice');

  // Facility form
  const [facName, setFacName] = useState('');
  const [facCat, setFacCat] = useState('Classrooms');
  const [facDesc, setFacDesc] = useState('');
  const [facImg, setFacImg] = useState('/images/campus-exterior.jpg');
  const [facVerified, setFacVerified] = useState(true);

  // Review form
  const [revName, setRevName] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revText, setRevText] = useState('');
  const [revDate, setRevDate] = useState('Verified');

  // Local editable drafts synced on demand
  const [contentDraft, setContentDraft] = useState(state.siteContent);
  const [routineDraft, setRoutineDraft] = useState(state.dailyRoutine);
  const [menuDraft, setMenuDraft] = useState<WeeklyMenuDay[]>(state.weeklyMenu);

  const flashSaved = (msg = 'Changes saved.') => {
    setSavedToast(msg);
    setTimeout(() => setSavedToast(''), 2800);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);
    const res = await loginAdmin(loginEmail, loginPass);
    setLoginLoading(false);
    if (!res.ok) setLoginError(res.error || 'Sign in failed.');
  };

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-forest-deep p-5 text-ivory">
        <div className="w-full max-w-md rounded-sm border border-gold/25 bg-ivory p-8 text-charcoal shadow-elevated">
          <div className="flex items-center gap-3.5 border-b border-sage-border pb-5">
            <SchoolCrest size={46} />
            <div>
              <h1 className="font-display text-2xl font-medium text-forest-deep">Admin Portal</h1>
              <p className="text-xs text-charcoal-muted">Vidyabharati Abashik School</p>
            </div>
          </div>

          <div
            className={`mt-5 flex items-start gap-2.5 rounded-sm border px-3.5 py-2.5 text-xs ${
              supabaseConnected
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                : 'border-gold/40 bg-ivory-warm text-charcoal-soft'
            }`}
          >
            <Database className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              {supabaseConnected
                ? 'Connected to live Supabase Auth & PostgreSQL database.'
                : 'Running in Local Preview Mode (Supabase env vars not set yet). Sign in with any email & 4+ character password to test all CMS tools locally.'}
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-5 space-y-4">
            {loginError && (
              <p className="rounded-sm border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {loginError}
              </p>
            )}
            <div>
              <label className="mb-1 block text-xs font-medium text-charcoal">Admin Email</label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@vidyabharati.school"
                className="w-full rounded-sm border border-sage-border bg-white px-3.5 py-2.5 text-sm outline-none focus:border-forest"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-charcoal">Password</label>
              <input
                type="password"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-sm border border-sage-border bg-white px-3.5 py-2.5 text-sm outline-none focus:border-forest"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loginLoading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory hover:bg-forest-light disabled:opacity-60"
            >
              <Lock className="h-3.5 w-3.5" />
              {loginLoading ? 'Signing In...' : 'Sign In to Dashboard'}
            </button>
          </form>

          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-forest hover:text-gold-dark"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to Public Website
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 flex flex-wrap items-center justify-between gap-4 border-b border-sage-border bg-forest-deep px-5 py-3.5 text-ivory sm:px-8">
        <div className="flex items-center gap-3">
          <SchoolCrest size={34} />
          <div>
            <p className="font-display text-lg font-medium leading-none text-white">
              Vidyabharati CMS
            </p>
            <p className="mt-0.5 text-[10.5px] text-gold-light">
              {supabaseConnected ? 'Supabase Live Mode' : 'Local Preview Mode'} • {adminEmail}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {savedToast && (
            <span className="inline-flex items-center gap-1.5 rounded-sm bg-gold/20 px-3 py-1.5 text-xs text-gold-light">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {savedToast}
            </span>
          )}
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-sm border border-white/20 px-3.5 py-2 text-[11px] font-medium uppercase tracking-wider text-ivory hover:border-gold hover:text-gold-light"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            View Site
          </Link>
          <button
            onClick={logoutAdmin}
            className="inline-flex items-center gap-1.5 rounded-sm bg-white/10 px-3.5 py-2 text-[11px] font-medium uppercase tracking-wider text-ivory hover:bg-red-700"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1440px] gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Sidebar nav */}
        <aside className="lg:col-span-3 xl:col-span-2">
          <nav className="flex gap-1.5 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
            {MENU_TABS.map((item) => {
              const Icon = item.icon;
              const active = tab === item.key;
              const badge =
                item.key === 'enquiries'
                  ? state.enquiries.filter((e) => e.status === 'new').length
                  : item.key === 'privacy'
                    ? state.removalRequests.filter((r) => r.status === 'pending').length
                    : 0;
              return (
                <button
                  key={item.key}
                  onClick={() => {
                    setTab(item.key);
                    setContentDraft(state.siteContent);
                    setRoutineDraft(state.dailyRoutine);
                    setMenuDraft(state.weeklyMenu);
                  }}
                  className={`flex shrink-0 items-center justify-between gap-2 rounded-sm px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                    active
                      ? 'bg-forest text-ivory'
                      : 'text-charcoal-soft hover:bg-sage hover:text-forest-deep'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" />
                    <span className="whitespace-nowrap">{item.label}</span>
                  </span>
                  {badge > 0 && (
                    <span className="rounded-full bg-gold px-1.5 py-0.5 text-[10px] font-bold text-forest-deep">
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Workspace */}
        <main className="min-w-0 rounded-sm border border-sage-border bg-white p-5 shadow-soft sm:p-7 lg:col-span-9 xl:col-span-10">
          {tab === 'overview' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sage-border pb-4">
                <div>
                  <h2 className="font-display text-3xl text-forest-deep">Dashboard Overview</h2>
                  <p className="text-xs text-charcoal-muted">
                    Manage website content, gallery assets, dining menu, and private enquiries.
                  </p>
                </div>
                {!supabaseConnected && (
                  <button
                    onClick={() => {
                      if (confirm('Reset local preview data back to initial defaults?')) {
                        resetDemoData();
                        setContentDraft(state.siteContent);
                        flashSaved('Defaults restored.');
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-sage-border px-3 py-2 text-xs text-charcoal-soft hover:border-forest hover:text-forest-deep"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset Preview Data
                  </button>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  { label: 'Admission Enquiries', val: state.enquiries.length },
                  { label: 'Gallery Photos', val: state.gallery.length },
                  { label: 'Verified Reviews', val: state.reviews.length },
                  { label: 'Pending Photo Removals', val: state.removalRequests.filter((r) => r.status === 'pending').length },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-sm border border-sage-border bg-ivory p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                      {stat.label}
                    </p>
                    <p className="mt-2 font-display text-4xl font-medium text-forest-deep">
                      {stat.val}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-sm border border-gold/35 bg-ivory p-5 text-xs leading-relaxed text-charcoal-soft">
                <p className="font-semibold text-forest-deep">Before Publishing Checklist</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>
                    Confirm official Bengali name (<span className="font-bengali">বিদ্যাভারতী আবাসিক স্কুল</span> vs{' '}
                    <span className="font-bengali">বিদ্যালয়</span>) under <strong>About &amp; Vision</strong>.
                  </li>
                  <li>
                    Verify and confirm the official geographical address, phone, WhatsApp, and Google Maps link under{' '}
                    <strong>Contact &amp; Maps</strong>.
                  </li>
                  <li>
                    Replace the 4 architectural preview photos (Hostel, Dining, Library, Playground) under{' '}
                    <strong>Gallery</strong> once authentic school photos are ready.
                  </li>
                  <li>Enter verified daily routine timings and weekly dining menu before publishing.</li>
                  <li>
                    Connect your live Supabase project via <code className="rounded bg-sage px-1 py-0.5">.env</code> (
                    <code className="rounded bg-sage px-1 py-0.5">VITE_SUPABASE_URL</code> &amp;{' '}
                    <code className="rounded bg-sage px-1 py-0.5">VITE_SUPABASE_ANON_KEY</code>) using{' '}
                    <code className="rounded bg-sage px-1 py-0.5">supabase/schema.sql</code>.
                  </li>
                </ul>
              </div>
            </div>
          )}

          {tab === 'about' && (
            <div className="space-y-5">
              <h2 className="border-b border-sage-border pb-3 font-display text-3xl text-forest-deep">
                About, Hero &amp; Mission / Vision
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium">Official School Name</label>
                  <input
                    value={contentDraft.schoolName}
                    onChange={(e) => setContentDraft({ ...contentDraft, schoolName: e.target.value })}
                    className="w-full rounded-sm border border-sage-border px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium">Bengali Name</label>
                  <input
                    value={contentDraft.bengaliName}
                    onChange={(e) => setContentDraft({ ...contentDraft, bengaliName: e.target.value })}
                    className="font-bengali w-full rounded-sm border border-sage-border px-3 py-2 text-sm"
                  />
                  <p className="mt-1 text-[10.5px] text-charcoal-muted">
                    Building facade signage reads: বিদ্যাভারতী আবাসিক বিদ্যালয়
                  </p>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Hero Headline</label>
                <input
                  value={contentDraft.heroHeadline}
                  onChange={(e) => setContentDraft({ ...contentDraft, heroHeadline: e.target.value })}
                  className="w-full rounded-sm border border-sage-border px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">About Introduction</label>
                <textarea
                  rows={3}
                  value={contentDraft.aboutIntro}
                  onChange={(e) => setContentDraft({ ...contentDraft, aboutIntro: e.target.value })}
                  className="w-full rounded-sm border border-sage-border px-3 py-2 text-sm"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium">Institutional Vision</label>
                  <textarea
                    rows={3}
                    value={contentDraft.vision}
                    onChange={(e) => setContentDraft({ ...contentDraft, vision: e.target.value })}
                    className="w-full rounded-sm border border-sage-border px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium">Institutional Mission</label>
                  <textarea
                    rows={3}
                    value={contentDraft.mission}
                    onChange={(e) => setContentDraft({ ...contentDraft, mission: e.target.value })}
                    className="w-full rounded-sm border border-sage-border px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <button
                onClick={async () => {
                  await updateSiteContent(contentDraft);
                  flashSaved('About & Vision saved.');
                }}
                className="rounded-sm bg-forest px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory hover:bg-forest-light"
              >
                Save Changes
              </button>
            </div>
          )}

          {tab === 'academics' && (
            <div className="space-y-6">
              <h2 className="border-b border-sage-border pb-3 font-display text-3xl text-forest-deep">
                Academics Management
              </h2>
              <div>
                <label className="mb-1 block text-xs font-medium">Board Affiliation &amp; Recognition Note</label>
                <input
                  value={contentDraft.boardAffiliationNote}
                  onChange={(e) =>
                    setContentDraft({ ...contentDraft, boardAffiliationNote: e.target.value })
                  }
                  className="w-full rounded-sm border border-sage-border px-3 py-2 text-sm"
                />
                <button
                  onClick={async () => {
                    await updateSiteContent({ boardAffiliationNote: contentDraft.boardAffiliationNote });
                    flashSaved('Affiliation note updated.');
                  }}
                  className="mt-2 rounded-sm bg-forest px-4 py-1.5 text-xs font-semibold text-ivory"
                >
                  Save Note
                </button>
              </div>
              <div className="grid gap-5 md:grid-cols-3">
                {state.academicLevels.map((lvl) => (
                  <div key={lvl.id} className="space-y-3 rounded-sm border border-sage-border bg-ivory p-4">
                    <p className="font-display text-xl text-forest-deep">{lvl.title}</p>
                    <textarea
                      rows={3}
                      defaultValue={lvl.summary}
                      onBlur={(e) => updateAcademicLevel({ ...lvl, summary: e.target.value })}
                      className="w-full rounded-sm border border-sage-border bg-white p-2 text-xs"
                    />
                    <input
                      defaultValue={lvl.curriculumNote}
                      onBlur={(e) => updateAcademicLevel({ ...lvl, curriculumNote: e.target.value })}
                      className="w-full rounded-sm border border-sage-border bg-white p-2 text-xs"
                      placeholder="Curriculum note"
                    />
                    <p className="text-[10.5px] text-charcoal-muted">Changes auto-save when leaving field.</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'hostel' && (
            <div className="space-y-6">
              <h2 className="border-b border-sage-border pb-3 font-display text-3xl text-forest-deep">
                Hostel Daily Routine
              </h2>
              <div className="space-y-3">
                {routineDraft.map((item, idx) => (
                  <div
                    key={item.id}
                    className="grid gap-3 rounded-sm border border-sage-border bg-ivory p-4 sm:grid-cols-12 sm:items-center"
                  >
                    <input
                      value={item.timeLabel}
                      onChange={(e) => {
                        const copy = [...routineDraft];
                        copy[idx] = { ...item, timeLabel: e.target.value };
                        setRoutineDraft(copy);
                      }}
                      className="rounded-sm border border-sage-border bg-white px-2.5 py-2 text-xs sm:col-span-2"
                    />
                    <input
                      value={item.activity}
                      onChange={(e) => {
                        const copy = [...routineDraft];
                        copy[idx] = { ...item, activity: e.target.value };
                        setRoutineDraft(copy);
                      }}
                      className="rounded-sm border border-sage-border bg-white px-2.5 py-2 text-xs sm:col-span-3"
                    />
                    <input
                      value={item.description}
                      onChange={(e) => {
                        const copy = [...routineDraft];
                        copy[idx] = { ...item, description: e.target.value };
                        setRoutineDraft(copy);
                      }}
                      className="rounded-sm border border-sage-border bg-white px-2.5 py-2 text-xs sm:col-span-5"
                    />
                    <label className="flex items-center gap-1.5 text-xs sm:col-span-2">
                      <input
                        type="checkbox"
                        checked={item.confirmed}
                        onChange={(e) => {
                          const copy = [...routineDraft];
                          copy[idx] = { ...item, confirmed: e.target.checked };
                          setRoutineDraft(copy);
                        }}
                      />
                      Confirmed
                    </label>
                  </div>
                ))}
              </div>
              <button
                onClick={async () => {
                  await updateDailyRoutine(routineDraft);
                  flashSaved('Daily routine updated.');
                }}
                className="rounded-sm bg-forest px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory"
              >
                Save Routine
              </button>
            </div>
          )}

          {tab === 'menu' && (
            <div className="space-y-5">
              <h2 className="border-b border-sage-border pb-3 font-display text-3xl text-forest-deep">
                Weekly Food Menu Editor
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-sage-border bg-ivory text-forest-deep">
                      <th className="p-2.5">Day</th>
                      <th className="p-2.5">Breakfast</th>
                      <th className="p-2.5">Lunch</th>
                      <th className="p-2.5">Evening Snack</th>
                      <th className="p-2.5">Dinner</th>
                    </tr>
                  </thead>
                  <tbody>
                    {menuDraft.map((d, idx) => (
                      <tr key={d.day} className="border-b border-sage-border">
                        <td className="p-2 font-semibold">{d.day}</td>
                        {(['breakfast', 'lunch', 'eveningSnack', 'dinner'] as const).map((field) => (
                          <td key={field} className="p-1.5">
                            <input
                              value={d[field]}
                              onChange={(e) => {
                                const copy = [...menuDraft];
                                copy[idx] = { ...d, [field]: e.target.value, isTemplate: false };
                                setMenuDraft(copy);
                              }}
                              className="w-full rounded-sm border border-sage-border px-2 py-1.5 text-xs"
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button
                onClick={async () => {
                  await updateWeeklyMenu(menuDraft);
                  flashSaved('Weekly meal menu saved.');
                }}
                className="rounded-sm bg-forest px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory"
              >
                Save Weekly Menu
              </button>
            </div>
          )}

          {tab === 'facilities' && (
            <div className="space-y-6">
              <h2 className="border-b border-sage-border pb-3 font-display text-3xl text-forest-deep">
                Facilities Manager
              </h2>
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!facName.trim()) return;
                  await upsertFacility({
                    id: `fac-${Date.now()}`,
                    name: facName.trim(),
                    category: facCat,
                    description: facDesc.trim(),
                    imageUrl: facImg.trim() || '/images/campus-exterior.jpg',
                    isRepresentative: !facVerified,
                    verified: facVerified,
                  });
                  setFacName('');
                  setFacDesc('');
                  flashSaved('Facility added.');
                }}
                className="grid gap-3 rounded-sm border border-sage-border bg-ivory p-4 sm:grid-cols-2"
              >
                <input
                  placeholder="Facility name *"
                  value={facName}
                  onChange={(e) => setFacName(e.target.value)}
                  className="rounded-sm border border-sage-border bg-white px-3 py-2 text-xs"
                  required
                />
                <input
                  placeholder="Category (e.g., Library, Sports)"
                  value={facCat}
                  onChange={(e) => setFacCat(e.target.value)}
                  className="rounded-sm border border-sage-border bg-white px-3 py-2 text-xs"
                />
                <input
                  placeholder="Image URL"
                  value={facImg}
                  onChange={(e) => setFacImg(e.target.value)}
                  className="rounded-sm border border-sage-border bg-white px-3 py-2 text-xs sm:col-span-2"
                />
                <textarea
                  rows={2}
                  placeholder="Short verified description"
                  value={facDesc}
                  onChange={(e) => setFacDesc(e.target.value)}
                  className="rounded-sm border border-sage-border bg-white px-3 py-2 text-xs sm:col-span-2"
                />
                <label className="flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={facVerified}
                    onChange={(e) => setFacVerified(e.target.checked)}
                  />
                  Verified real facility photo
                </label>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-forest px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ivory"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Facility
                </button>
              </form>

              <div className="grid gap-4 sm:grid-cols-2">
                {state.facilities.map((f) => (
                  <div key={f.id} className="flex gap-3 rounded-sm border border-sage-border p-3">
                    <img src={f.imageUrl} alt={f.name} className="h-20 w-24 shrink-0 rounded-sm object-cover" />
                    <div className="flex-1">
                      <p className="font-display text-lg text-forest-deep">{f.name}</p>
                      <p className="text-[11px] text-gold-dark">{f.category}</p>
                      <p className="mt-1 line-clamp-2 text-xs text-charcoal-soft">{f.description}</p>
                    </div>
                    <button
                      onClick={() => deleteFacility(f.id)}
                      className="self-start p-1.5 text-red-600 hover:bg-red-50"
                      aria-label="Delete facility"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'gallery' && (
            <div className="space-y-6">
              <h2 className="border-b border-sage-border pb-3 font-display text-3xl text-forest-deep">
                Gallery Asset Manager
              </h2>
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!galTitle.trim() || (!galFile && !galUrl.trim())) return;
                  await addGalleryItem(
                    {
                      title: galTitle.trim(),
                      category: galCat,
                      caption: galCaption.trim(),
                      imageUrl: galUrl.trim(),
                      isAuthentic: galAuthentic,
                    },
                    galFile
                  );
                  setGalTitle('');
                  setGalCaption('');
                  setGalUrl('');
                  setGalFile(null);
                  flashSaved('Photo added to gallery.');
                }}
                className="grid gap-3 rounded-sm border border-sage-border bg-ivory p-4 sm:grid-cols-2"
              >
                <input
                  placeholder="Photo title *"
                  value={galTitle}
                  onChange={(e) => setGalTitle(e.target.value)}
                  className="rounded-sm border border-sage-border bg-white px-3 py-2 text-xs"
                  required
                />
                <select
                  value={galCat}
                  onChange={(e) => setGalCat(e.target.value as Exclude<GalleryCategory, 'All'>)}
                  className="rounded-sm border border-sage-border bg-white px-3 py-2 text-xs"
                >
                  {GALLERY_CATS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setGalFile(e.target.files?.[0] || null)}
                  className="rounded-sm border border-sage-border bg-white px-3 py-1.5 text-xs"
                />
                <input
                  placeholder="Or paste image URL"
                  value={galUrl}
                  onChange={(e) => setGalUrl(e.target.value)}
                  className="rounded-sm border border-sage-border bg-white px-3 py-2 text-xs"
                />
                <input
                  placeholder="Caption / description"
                  value={galCaption}
                  onChange={(e) => setGalCaption(e.target.value)}
                  className="rounded-sm border border-sage-border bg-white px-3 py-2 text-xs sm:col-span-2"
                />
                <label className="flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={galAuthentic}
                    onChange={(e) => setGalAuthentic(e.target.checked)}
                  />
                  Authentic school photo (guardian consent confirmed if students visible)
                </label>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-forest px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ivory"
                >
                  <Upload className="h-3.5 w-3.5" /> Add to Gallery
                </button>
              </form>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {state.gallery.map((g) => (
                  <div key={g.id} className="overflow-hidden rounded-sm border border-sage-border">
                    <img src={g.imageUrl} alt={g.title} className="h-40 w-full object-cover" />
                    <div className="flex items-start justify-between gap-2 p-3">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-gold-dark">
                          {g.category} • {g.isAuthentic ? 'Authentic' : 'Preview'}
                        </p>
                        <p className="font-display text-lg text-forest-deep">{g.title}</p>
                      </div>
                      <button
                        onClick={() => deleteGalleryItem(g.id)}
                        className="p-1.5 text-red-600 hover:bg-red-50"
                        aria-label="Delete photo"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'enquiries' && (
            <div className="space-y-4">
              <h2 className="border-b border-sage-border pb-3 font-display text-3xl text-forest-deep">
                Private Admission Enquiries
              </h2>
              {state.enquiries.length === 0 ? (
                <p className="py-10 text-center text-sm text-charcoal-muted">
                  No enquiries submitted yet. Submissions from the public form appear privately here.
                </p>
              ) : (
                <div className="space-y-3">
                  {state.enquiries.map((e) => (
                    <div
                      key={e.id}
                      className="flex flex-col justify-between gap-3 rounded-sm border border-sage-border bg-ivory p-4 sm:flex-row sm:items-center"
                    >
                      <div className="text-xs">
                        <p className="font-display text-xl text-forest-deep">
                          {e.studentName} — {e.applyingClass}
                        </p>
                        <p className="text-charcoal-soft">
                          Guardian: <strong>{e.parentName}</strong> • {e.contactNumber}{' '}
                          {e.whatsappNumber ? `(WA: ${e.whatsappNumber})` : ''}
                        </p>
                        <p className="text-charcoal-muted">
                          {e.hostelRequirement} {e.email ? `• ${e.email}` : ''}
                        </p>
                        {e.message && <p className="mt-1 italic text-charcoal">{e.message}</p>}
                      </div>
                      <select
                        value={e.status}
                        onChange={(ev) =>
                          updateEnquiryStatus(e.id, ev.target.value as AdmissionEnquiry['status'])
                        }
                        className="rounded-sm border border-sage-border bg-white px-3 py-2 text-xs font-medium"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="scheduled">Visit Scheduled</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'announcements' && (
            <div className="space-y-5">
              <h2 className="border-b border-sage-border pb-3 font-display text-3xl text-forest-deep">
                Announcements &amp; Notices
              </h2>
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!annTitle.trim()) return;
                  await upsertAnnouncement({
                    id: `ann-${Date.now()}`,
                    title: annTitle.trim(),
                    body: annBody.trim(),
                    dateLabel: annDate.trim() || 'Notice',
                    active: true,
                  });
                  setAnnTitle('');
                  setAnnBody('');
                  flashSaved('Announcement published.');
                }}
                className="grid gap-3 rounded-sm border border-sage-border bg-ivory p-4"
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    placeholder="Notice title *"
                    value={annTitle}
                    onChange={(e) => setAnnTitle(e.target.value)}
                    className="rounded-sm border border-sage-border bg-white px-3 py-2 text-xs"
                    required
                  />
                  <input
                    placeholder="Label (e.g., Current Notice)"
                    value={annDate}
                    onChange={(e) => setAnnDate(e.target.value)}
                    className="rounded-sm border border-sage-border bg-white px-3 py-2 text-xs"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Notice description"
                  value={annBody}
                  onChange={(e) => setAnnBody(e.target.value)}
                  className="rounded-sm border border-sage-border bg-white px-3 py-2 text-xs"
                />
                <button
                  type="submit"
                  className="justify-self-start rounded-sm bg-forest px-5 py-2 text-xs font-semibold uppercase tracking-wider text-ivory"
                >
                  Publish Notice
                </button>
              </form>
              <div className="space-y-3">
                {state.announcements.map((a) => (
                  <div key={a.id} className="flex items-start justify-between gap-3 rounded-sm border border-sage-border p-4">
                    <div>
                      <p className="text-[10.5px] font-semibold uppercase tracking-wider text-gold-dark">
                        {a.dateLabel}
                      </p>
                      <p className="font-display text-xl text-forest-deep">{a.title}</p>
                      <p className="mt-1 text-xs text-charcoal-soft">{a.body}</p>
                    </div>
                    <button
                      onClick={() => deleteAnnouncement(a.id)}
                      className="p-1.5 text-red-600 hover:bg-red-50"
                      aria-label="Delete notice"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'reviews' && (
            <div className="space-y-5">
              <h2 className="border-b border-sage-border pb-3 font-display text-3xl text-forest-deep">
                Verified Reviews Manager
              </h2>
              <p className="rounded-sm border border-gold/35 bg-ivory p-3.5 text-xs text-charcoal-soft">
                Add only genuine, permission-confirmed parent reviews or connect an authorized
                Google Reviews API endpoint under <strong>Contact &amp; Maps</strong>. Never enter
                fabricated testimonials.
              </p>
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!revName.trim() || !revText.trim()) return;
                  await addReview({
                    reviewerName: revName.trim(),
                    rating: revRating,
                    text: revText.trim(),
                    dateLabel: revDate.trim() || 'Verified',
                    source: 'google_verified',
                  });
                  setRevName('');
                  setRevText('');
                  flashSaved('Verified review added.');
                }}
                className="grid gap-3 rounded-sm border border-sage-border bg-ivory p-4 sm:grid-cols-3"
              >
                <input
                  placeholder="Reviewer name *"
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                  className="rounded-sm border border-sage-border bg-white px-3 py-2 text-xs"
                  required
                />
                <select
                  value={revRating}
                  onChange={(e) => setRevRating(Number(e.target.value))}
                  className="rounded-sm border border-sage-border bg-white px-3 py-2 text-xs"
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {n} Stars
                    </option>
                  ))}
                </select>
                <input
                  placeholder="Date label"
                  value={revDate}
                  onChange={(e) => setRevDate(e.target.value)}
                  className="rounded-sm border border-sage-border bg-white px-3 py-2 text-xs"
                />
                <textarea
                  rows={2}
                  placeholder="Exact verified review text *"
                  value={revText}
                  onChange={(e) => setRevText(e.target.value)}
                  className="rounded-sm border border-sage-border bg-white px-3 py-2 text-xs sm:col-span-3"
                  required
                />
                <button
                  type="submit"
                  className="justify-self-start rounded-sm bg-forest px-5 py-2 text-xs font-semibold uppercase tracking-wider text-ivory"
                >
                  Add Verified Review
                </button>
              </form>
              {state.reviews.map((r) => (
                <div key={r.id} className="flex items-start justify-between gap-3 rounded-sm border border-sage-border p-4 text-xs">
                  <div>
                    <p className="font-semibold text-forest-deep">
                      {r.reviewerName} — {r.rating}/5 ({r.dateLabel})
                    </p>
                    <p className="mt-1 text-charcoal-soft">{r.text}</p>
                  </div>
                  <button onClick={() => deleteReview(r.id)} className="text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {tab === 'contact' && (
            <div className="space-y-4">
              <h2 className="border-b border-sage-border pb-3 font-display text-3xl text-forest-deep">
                Contact &amp; Google Maps Configuration
              </h2>
              <textarea
                rows={2}
                placeholder="Official school address"
                value={contentDraft.officialAddress}
                onChange={(e) => setContentDraft({ ...contentDraft, officialAddress: e.target.value })}
                className="w-full rounded-sm border border-sage-border px-3 py-2 text-sm"
              />
              <label className="flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={contentDraft.addressConfirmed}
                  onChange={(e) =>
                    setContentDraft({ ...contentDraft, addressConfirmed: e.target.checked })
                  }
                />
                Exact geographical address confirmed for public display
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  placeholder="Phone number"
                  value={contentDraft.phone}
                  onChange={(e) => setContentDraft({ ...contentDraft, phone: e.target.value })}
                  className="rounded-sm border border-sage-border px-3 py-2 text-sm"
                />
                <input
                  placeholder="WhatsApp number (with country code)"
                  value={contentDraft.whatsapp}
                  onChange={(e) => setContentDraft({ ...contentDraft, whatsapp: e.target.value })}
                  className="rounded-sm border border-sage-border px-3 py-2 text-sm"
                />
                <input
                  placeholder="Official email"
                  value={contentDraft.email}
                  onChange={(e) => setContentDraft({ ...contentDraft, email: e.target.value })}
                  className="rounded-sm border border-sage-border px-3 py-2 text-sm"
                />
                <input
                  placeholder="Office hours"
                  value={contentDraft.officeHours}
                  onChange={(e) => setContentDraft({ ...contentDraft, officeHours: e.target.value })}
                  className="rounded-sm border border-sage-border px-3 py-2 text-sm"
                />
                <input
                  placeholder="Google Maps Embed URL (https://www.google.com/maps/embed?...)"
                  value={contentDraft.googleMapsEmbedUrl}
                  onChange={(e) =>
                    setContentDraft({ ...contentDraft, googleMapsEmbedUrl: e.target.value })
                  }
                  className="rounded-sm border border-sage-border px-3 py-2 text-sm sm:col-span-2"
                />
                <input
                  placeholder="Google Maps Directions URL"
                  value={contentDraft.googleMapsDirectionsUrl}
                  onChange={(e) =>
                    setContentDraft({ ...contentDraft, googleMapsDirectionsUrl: e.target.value })
                  }
                  className="rounded-sm border border-sage-border px-3 py-2 text-sm sm:col-span-2"
                />
                <input
                  placeholder="Google Place ID"
                  value={contentDraft.googlePlaceId}
                  onChange={(e) =>
                    setContentDraft({ ...contentDraft, googlePlaceId: e.target.value })
                  }
                  className="rounded-sm border border-sage-border px-3 py-2 text-sm"
                />
                <input
                  placeholder="Google Reviews Profile URL"
                  value={contentDraft.googleReviewsUrl}
                  onChange={(e) =>
                    setContentDraft({ ...contentDraft, googleReviewsUrl: e.target.value })
                  }
                  className="rounded-sm border border-sage-border px-3 py-2 text-sm"
                />
              </div>
              <button
                onClick={async () => {
                  await updateSiteContent(contentDraft);
                  flashSaved('Contact & Google Maps saved.');
                }}
                className="rounded-sm bg-forest px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory"
              >
                Save Contact Info
              </button>
            </div>
          )}

          {tab === 'privacy' && (
            <div className="space-y-4">
              <h2 className="border-b border-sage-border pb-3 font-display text-3xl text-forest-deep">
                Photo Removal Requests (Child Privacy)
              </h2>
              {state.removalRequests.length === 0 ? (
                <p className="py-10 text-center text-sm text-charcoal-muted">
                  No photo removal requests submitted.
                </p>
              ) : (
                state.removalRequests.map((r) => (
                  <div key={r.id} className="flex flex-col justify-between gap-3 rounded-sm border border-sage-border bg-ivory p-4 text-xs sm:flex-row sm:items-center">
                    <div>
                      <p className="font-semibold text-forest-deep">
                        {r.requesterName} ({r.relationship}) — {r.contactNumber}
                      </p>
                      <p className="mt-1">Photo: {r.photoDescription}</p>
                      <p className="text-charcoal-soft">Reason: {r.reason}</p>
                    </div>
                    <select
                      value={r.status}
                      onChange={(e) =>
                        updateRemovalStatus(r.id, e.target.value as 'pending' | 'reviewed' | 'resolved')
                      }
                      className="rounded-sm border border-sage-border bg-white px-3 py-2"
                    >
                      <option value="pending">Pending</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="resolved">Resolved</option>
                    </select>
                  </div>
                ))
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
