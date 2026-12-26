import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  fetchAdminPrivateData,
  fetchSchoolState,
  getDemoAdminSession,
  persistSiteStateChanges,
  saveLocalState,
  setDemoAdminSession,
  submitAdmissionEnquiry,
  submitPhotoRemovalRequest,
  syncAnnouncementUpsert,
  syncFacilityUpsert,
  syncGalleryDelete,
  syncGalleryInsert,
  syncReviewDelete,
  syncReviewInsert,
  uploadGalleryAsset,
} from '../lib/dataService';
import { DEFAULT_SCHOOL_STATE } from '../lib/defaultData';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type {
  AcademicLevel,
  AdmissionEnquiry,
  AnnouncementItem,
  DailyRoutineItem,
  FacilityItem,
  GalleryItem,
  HostelSection,
  PhotoRemovalRequest,
  SchoolDatabaseState,
  SiteContent,
  VerifiedReview,
  WeeklyMenuDay,
} from '../types/school';

interface SchoolContextValue {
  state: SchoolDatabaseState;
  loading: boolean;
  isAdmin: boolean;
  adminEmail: string | null;
  supabaseConnected: boolean;
  loginAdmin: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logoutAdmin: () => Promise<void>;
  updateSiteContent: (patch: Partial<SiteContent>) => Promise<void>;
  updateAcademicLevel: (level: AcademicLevel) => Promise<void>;
  updateHostelSection: (section: HostelSection) => Promise<void>;
  updateDailyRoutine: (items: DailyRoutineItem[]) => Promise<void>;
  updateWeeklyMenu: (days: WeeklyMenuDay[]) => Promise<void>;
  upsertFacility: (facility: FacilityItem) => Promise<void>;
  deleteFacility: (id: string) => Promise<void>;
  addGalleryItem: (
    item: Omit<GalleryItem, 'id' | 'createdAt'>,
    file?: File | null
  ) => Promise<void>;
  deleteGalleryItem: (id: string) => Promise<void>;
  upsertAnnouncement: (item: AnnouncementItem) => Promise<void>;
  deleteAnnouncement: (id: string) => Promise<void>;
  addReview: (item: Omit<VerifiedReview, 'id'>) => Promise<void>;
  deleteReview: (id: string) => Promise<void>;
  addEnquiry: (payload: Omit<AdmissionEnquiry, 'id' | 'status' | 'createdAt'>) => Promise<AdmissionEnquiry>;
  updateEnquiryStatus: (id: string, status: AdmissionEnquiry['status']) => Promise<void>;
  addRemovalRequest: (
    payload: Omit<PhotoRemovalRequest, 'id' | 'status' | 'createdAt'>
  ) => Promise<PhotoRemovalRequest>;
  updateRemovalStatus: (id: string, status: PhotoRemovalRequest['status']) => Promise<void>;
  resetDemoData: () => void;
  refreshPrivateAdminData: () => Promise<void>;
}

const SchoolContext = createContext<SchoolContextValue | null>(null);

export const SchoolProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<SchoolDatabaseState>(DEFAULT_SCHOOL_STATE);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);

  const refreshPrivateAdminData = useCallback(async () => {
    try {
      const priv = await fetchAdminPrivateData();
      setState((prev) => ({
        ...prev,
        enquiries: priv.enquiries,
        removalRequests: priv.removalRequests,
      }));
    } catch (e) {
      console.warn('Could not load admin private records:', e);
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      const loaded = await fetchSchoolState();
      if (!active) return;
      setState(loaded);

      if (isSupabaseConfigured && supabase) {
        const { data } = await supabase.auth.getSession();
        if (data.session?.user) {
          const { data: profile } = await supabase
            .from('admin_profiles')
            .select('role')
            .eq('user_id', data.session.user.id)
            .maybeSingle();
          if (profile?.role === 'admin' || profile?.role === 'editor') {
            setIsAdmin(true);
            setAdminEmail(data.session.user.email || 'admin');
            await refreshPrivateAdminData();
          }
        }
      } else if (getDemoAdminSession()) {
        setIsAdmin(true);
        setAdminEmail('Local Preview Admin');
      }

      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, [refreshPrivateAdminData]);

  const commitState = useCallback(async (updater: (prev: SchoolDatabaseState) => SchoolDatabaseState) => {
    let next!: SchoolDatabaseState;
    setState((prev) => {
      next = updater(prev);
      saveLocalState(next);
      return next;
    });
    if (isSupabaseConfigured && supabase) {
      await persistSiteStateChanges(next);
    }
  }, []);

  const loginAdmin = useCallback(
    async (email: string, password: string): Promise<{ ok: boolean; error?: string }> => {
      if (isSupabaseConfigured && supabase) {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) return { ok: false, error: error.message };
        if (!data.user) return { ok: false, error: 'Authentication failed.' };
        const { data: profile } = await supabase
          .from('admin_profiles')
          .select('role')
          .eq('user_id', data.user.id)
          .maybeSingle();
        if (!profile || (profile.role !== 'admin' && profile.role !== 'editor')) {
          await supabase.auth.signOut();
          return { ok: false, error: 'This account does not have administrator permissions.' };
        }
        setIsAdmin(true);
        setAdminEmail(data.user.email || email);
        await refreshPrivateAdminData();
        return { ok: true };
      }

      // Honest local preview mode — requires non-empty input, never pretends to be production auth.
      if (!email.trim() || password.trim().length < 4) {
        return { ok: false, error: 'Enter an email and at least 4 characters for Local Preview mode.' };
      }
      setDemoAdminSession(true);
      setIsAdmin(true);
      setAdminEmail(email.trim());
      return { ok: true };
    },
    [refreshPrivateAdminData]
  );

  const logoutAdmin = useCallback(async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setDemoAdminSession(false);
    setIsAdmin(false);
    setAdminEmail(null);
  }, []);

  const updateSiteContent = useCallback(
    async (patch: Partial<SiteContent>) => {
      await commitState((prev) => ({
        ...prev,
        siteContent: { ...prev.siteContent, ...patch },
      }));
    },
    [commitState]
  );

  const updateAcademicLevel = useCallback(
    async (level: AcademicLevel) => {
      await commitState((prev) => ({
        ...prev,
        academicLevels: prev.academicLevels.map((l) => (l.id === level.id ? level : l)),
      }));
      if (isSupabaseConfigured && supabase) {
        await supabase.from('academic_levels').upsert({
          id: level.id,
          title: level.title,
          class_range: level.classRange,
          summary: level.summary,
          details: level.details,
          image_url: level.imageUrl,
          is_representative: level.isRepresentative,
          curriculum_note: level.curriculumNote,
        });
      }
    },
    [commitState]
  );

  const updateHostelSection = useCallback(
    async (section: HostelSection) => {
      await commitState((prev) => ({
        ...prev,
        hostelSections: prev.hostelSections.map((s) => (s.id === section.id ? section : s)),
      }));
      if (isSupabaseConfigured && supabase) {
        await supabase.from('hostel_sections').upsert({
          id: section.id,
          section_key: section.key,
          title: section.title,
          subtitle: section.subtitle,
          description: section.description,
          points: section.points,
          image_url: section.imageUrl,
          is_representative: section.isRepresentative,
        });
      }
    },
    [commitState]
  );

  const updateDailyRoutine = useCallback(
    async (items: DailyRoutineItem[]) => {
      await commitState((prev) => ({ ...prev, dailyRoutine: items }));
      if (isSupabaseConfigured && supabase) {
        await supabase.from('daily_routine').upsert(
          items.map((r, i) => ({
            id: r.id,
            period: r.period,
            time_label: r.timeLabel,
            activity: r.activity,
            description: r.description,
            confirmed: r.confirmed,
            sort_order: i,
          }))
        );
      }
    },
    [commitState]
  );

  const updateWeeklyMenu = useCallback(
    async (days: WeeklyMenuDay[]) => {
      await commitState((prev) => ({ ...prev, weeklyMenu: days }));
      if (isSupabaseConfigured && supabase) {
        await supabase.from('weekly_menu').upsert(
          days.map((d, i) => ({
            day: d.day,
            breakfast: d.breakfast,
            lunch: d.lunch,
            evening_snack: d.eveningSnack,
            dinner: d.dinner,
            is_template: d.isTemplate,
            sort_order: i,
          }))
        );
      }
    },
    [commitState]
  );

  const upsertFacility = useCallback(
    async (facility: FacilityItem) => {
      let sortIdx = 0;
      await commitState((prev) => {
        const exists = prev.facilities.some((f) => f.id === facility.id);
        const list = exists
          ? prev.facilities.map((f) => (f.id === facility.id ? facility : f))
          : [...prev.facilities, facility];
        sortIdx = list.findIndex((f) => f.id === facility.id);
        return { ...prev, facilities: list };
      });
      await syncFacilityUpsert(facility, sortIdx);
    },
    [commitState]
  );

  const deleteFacility = useCallback(
    async (id: string) => {
      await commitState((prev) => ({
        ...prev,
        facilities: prev.facilities.filter((f) => f.id !== id),
      }));
      if (isSupabaseConfigured && supabase) {
        await supabase.from('facilities').delete().eq('id', id);
      }
    },
    [commitState]
  );

  const addGalleryItem = useCallback(
    async (item: Omit<GalleryItem, 'id' | 'createdAt'>, file?: File | null) => {
      const imageUrl = file ? await uploadGalleryAsset(file) : item.imageUrl;
      const newItem: GalleryItem = {
        ...item,
        imageUrl,
        id: `g-${Date.now()}`,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      await commitState((prev) => ({ ...prev, gallery: [newItem, ...prev.gallery] }));
      await syncGalleryInsert(newItem);
    },
    [commitState]
  );

  const deleteGalleryItem = useCallback(
    async (id: string) => {
      await commitState((prev) => ({
        ...prev,
        gallery: prev.gallery.filter((g) => g.id !== id),
      }));
      await syncGalleryDelete(id);
    },
    [commitState]
  );

  const upsertAnnouncement = useCallback(
    async (item: AnnouncementItem) => {
      await commitState((prev) => {
        const exists = prev.announcements.some((a) => a.id === item.id);
        return {
          ...prev,
          announcements: exists
            ? prev.announcements.map((a) => (a.id === item.id ? item : a))
            : [item, ...prev.announcements],
        };
      });
      await syncAnnouncementUpsert(item);
    },
    [commitState]
  );

  const deleteAnnouncement = useCallback(
    async (id: string) => {
      await commitState((prev) => ({
        ...prev,
        announcements: prev.announcements.filter((a) => a.id !== id),
      }));
      if (isSupabaseConfigured && supabase) {
        await supabase.from('announcements').delete().eq('id', id);
      }
    },
    [commitState]
  );

  const addReview = useCallback(
    async (item: Omit<VerifiedReview, 'id'>) => {
      const newItem: VerifiedReview = { ...item, id: `rev-${Date.now()}` };
      await commitState((prev) => ({ ...prev, reviews: [newItem, ...prev.reviews] }));
      await syncReviewInsert(newItem);
    },
    [commitState]
  );

  const deleteReview = useCallback(
    async (id: string) => {
      await commitState((prev) => ({
        ...prev,
        reviews: prev.reviews.filter((r) => r.id !== id),
      }));
      await syncReviewDelete(id);
    },
    [commitState]
  );

  const addEnquiry = useCallback(
    async (payload: Omit<AdmissionEnquiry, 'id' | 'status' | 'createdAt'>) => {
      const created = await submitAdmissionEnquiry(payload);
      setState((prev) => {
        const next = { ...prev, enquiries: [created, ...prev.enquiries] };
        saveLocalState(next);
        return next;
      });
      return created;
    },
    []
  );

  const updateEnquiryStatus = useCallback(
    async (id: string, status: AdmissionEnquiry['status']) => {
      await commitState((prev) => ({
        ...prev,
        enquiries: prev.enquiries.map((e) => (e.id === id ? { ...e, status } : e)),
      }));
      if (isSupabaseConfigured && supabase) {
        await supabase.from('admission_enquiries').update({ status }).eq('id', id);
      }
    },
    [commitState]
  );

  const addRemovalRequest = useCallback(
    async (payload: Omit<PhotoRemovalRequest, 'id' | 'status' | 'createdAt'>) => {
      const created = await submitPhotoRemovalRequest(payload);
      setState((prev) => {
        const next = { ...prev, removalRequests: [created, ...prev.removalRequests] };
        saveLocalState(next);
        return next;
      });
      return created;
    },
    []
  );

  const updateRemovalStatus = useCallback(
    async (id: string, status: PhotoRemovalRequest['status']) => {
      await commitState((prev) => ({
        ...prev,
        removalRequests: prev.removalRequests.map((r) => (r.id === id ? { ...r, status } : r)),
      }));
      if (isSupabaseConfigured && supabase) {
        await supabase.from('photo_removal_requests').update({ status }).eq('id', id);
      }
    },
    [commitState]
  );

  const resetDemoData = useCallback(() => {
    saveLocalState(DEFAULT_SCHOOL_STATE);
    setState(DEFAULT_SCHOOL_STATE);
  }, []);

  return (
    <SchoolContext.Provider
      value={{
        state,
        loading,
        isAdmin,
        adminEmail,
        supabaseConnected: isSupabaseConfigured,
        loginAdmin,
        logoutAdmin,
        updateSiteContent,
        updateAcademicLevel,
        updateHostelSection,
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
        addEnquiry,
        updateEnquiryStatus,
        addRemovalRequest,
        updateRemovalStatus,
        resetDemoData,
        refreshPrivateAdminData,
      }}
    >
      {children}
    </SchoolContext.Provider>
  );
};

export function useSchool(): SchoolContextValue {
  const ctx = useContext(SchoolContext);
  if (!ctx) throw new Error('useSchool must be used inside SchoolProvider');
  return ctx;
}
