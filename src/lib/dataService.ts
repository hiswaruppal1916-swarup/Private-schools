import { DEFAULT_SCHOOL_STATE } from './defaultData';
import { isSupabaseConfigured, supabase } from './supabase';
import type {
  AdmissionEnquiry,
  AnnouncementItem,
  FacilityItem,
  GalleryItem,
  PhotoRemovalRequest,
  SchoolDatabaseState,
  VerifiedReview,
} from '../types/school';

const STORAGE_KEY = 'vidyabharati_school_state_v2';
const DEMO_ADMIN_SESSION_KEY = 'vidyabharati_admin_demo_session_v1';

export function loadLocalState(): SchoolDatabaseState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SCHOOL_STATE;
    const parsed = JSON.parse(raw) as Partial<SchoolDatabaseState>;
    return {
      ...DEFAULT_SCHOOL_STATE,
      ...parsed,
      siteContent: {
        ...DEFAULT_SCHOOL_STATE.siteContent,
        ...(parsed.siteContent || {}),
      },
    };
  } catch {
    return DEFAULT_SCHOOL_STATE;
  }
}

export function saveLocalState(state: SchoolDatabaseState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('Unable to persist local state (storage quota or private mode):', err);
  }
}

export async function fetchSchoolState(): Promise<SchoolDatabaseState> {
  if (!isSupabaseConfigured || !supabase) {
    return loadLocalState();
  }

  try {
    const [
      settingsRes,
      academicsRes,
      hostelRes,
      routineRes,
      menuRes,
      facilitiesRes,
      galleryRes,
      announcementsRes,
      reviewsRes,
    ] = await Promise.all([
      supabase.from('site_content').select('payload').eq('id', 'main').maybeSingle(),
      supabase.from('academic_levels').select('*').order('sort_order', { ascending: true }),
      supabase.from('hostel_sections').select('*').order('sort_order', { ascending: true }),
      supabase.from('daily_routine').select('*').order('sort_order', { ascending: true }),
      supabase.from('weekly_menu').select('*').order('sort_order', { ascending: true }),
      supabase.from('facilities').select('*').order('sort_order', { ascending: true }),
      supabase.from('gallery_items').select('*').order('created_at', { ascending: false }),
      supabase.from('announcements').select('*').order('created_at', { ascending: false }),
      supabase.from('verified_reviews').select('*').order('created_at', { ascending: false }),
    ]);

    const base = loadLocalState();

    return {
      siteContent: settingsRes.data?.payload
        ? { ...DEFAULT_SCHOOL_STATE.siteContent, ...settingsRes.data.payload }
        : base.siteContent,
      academicLevels: academicsRes.data?.length
        ? academicsRes.data.map((r) => ({
            id: r.id,
            title: r.title,
            classRange: r.class_range,
            summary: r.summary,
            details: r.details || [],
            imageUrl: r.image_url,
            isRepresentative: Boolean(r.is_representative),
            curriculumNote: r.curriculum_note || '',
          }))
        : base.academicLevels,
      hostelSections: hostelRes.data?.length
        ? hostelRes.data.map((r) => ({
            id: r.id,
            key: r.section_key,
            title: r.title,
            subtitle: r.subtitle || '',
            description: r.description,
            points: r.points || [],
            imageUrl: r.image_url,
            isRepresentative: Boolean(r.is_representative),
          }))
        : base.hostelSections,
      dailyRoutine: routineRes.data?.length
        ? routineRes.data.map((r) => ({
            id: r.id,
            period: r.period,
            timeLabel: r.time_label,
            activity: r.activity,
            description: r.description,
            confirmed: Boolean(r.confirmed),
          }))
        : base.dailyRoutine,
      weeklyMenu: menuRes.data?.length
        ? menuRes.data.map((r) => ({
            day: r.day,
            breakfast: r.breakfast,
            lunch: r.lunch,
            eveningSnack: r.evening_snack,
            dinner: r.dinner,
            isTemplate: Boolean(r.is_template),
          }))
        : base.weeklyMenu,
      facilities: facilitiesRes.data?.length
        ? facilitiesRes.data.map((r) => ({
            id: r.id,
            name: r.name,
            category: r.category,
            description: r.description,
            imageUrl: r.image_url,
            isRepresentative: Boolean(r.is_representative),
            verified: Boolean(r.verified),
          }))
        : base.facilities,
      gallery: galleryRes.data?.length
        ? galleryRes.data.map((r) => ({
            id: r.id,
            title: r.title,
            category: r.category,
            caption: r.caption || '',
            imageUrl: r.image_url,
            isAuthentic: Boolean(r.is_authentic),
            createdAt: r.created_at,
          }))
        : base.gallery,
      announcements: announcementsRes.data?.length
        ? announcementsRes.data.map((r) => ({
            id: r.id,
            title: r.title,
            body: r.body,
            dateLabel: r.date_label,
            active: Boolean(r.active),
          }))
        : base.announcements,
      reviews: reviewsRes.data
        ? reviewsRes.data.map((r) => ({
            id: r.id,
            reviewerName: r.reviewer_name,
            rating: Number(r.rating),
            text: r.text,
            dateLabel: r.date_label,
            source: r.source,
            profileImageUrl: r.profile_image_url || undefined,
          }))
        : [],
      enquiries: base.enquiries,
      removalRequests: base.removalRequests,
    };
  } catch (err) {
    console.error('Supabase fetch failed, using local fallback:', err);
    return loadLocalState();
  }
}

export async function fetchAdminPrivateData(): Promise<{
  enquiries: AdmissionEnquiry[];
  removalRequests: PhotoRemovalRequest[];
}> {
  if (!isSupabaseConfigured || !supabase) {
    const local = loadLocalState();
    return { enquiries: local.enquiries, removalRequests: local.removalRequests };
  }

  const [enqRes, remRes] = await Promise.all([
    supabase.from('admission_enquiries').select('*').order('created_at', { ascending: false }),
    supabase.from('photo_removal_requests').select('*').order('created_at', { ascending: false }),
  ]);

  return {
    enquiries: (enqRes.data || []).map((r) => ({
      id: r.id,
      parentName: r.parent_name,
      studentName: r.student_name,
      applyingClass: r.applying_class,
      contactNumber: r.contact_number,
      whatsappNumber: r.whatsapp_number || undefined,
      email: r.email || undefined,
      hostelRequirement: r.hostel_requirement,
      message: r.message || '',
      status: r.status,
      createdAt: r.created_at,
    })),
    removalRequests: (remRes.data || []).map((r) => ({
      id: r.id,
      requesterName: r.requester_name,
      relationship: r.relationship,
      contactNumber: r.contact_number,
      email: r.email || undefined,
      photoDescription: r.photo_description,
      reason: r.reason,
      status: r.status,
      createdAt: r.created_at,
    })),
  };
}

export async function submitAdmissionEnquiry(
  payload: Omit<AdmissionEnquiry, 'id' | 'status' | 'createdAt'>
): Promise<AdmissionEnquiry> {
  const newItem: AdmissionEnquiry = {
    ...payload,
    id: `enq-${crypto.randomUUID()}`,
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('admission_enquiries').insert({
      id: newItem.id,
      parent_name: newItem.parentName,
      student_name: newItem.studentName,
      applying_class: newItem.applyingClass,
      contact_number: newItem.contactNumber,
      whatsapp_number: newItem.whatsappNumber || null,
      email: newItem.email || null,
      hostel_requirement: newItem.hostelRequirement,
      message: newItem.message,
      status: newItem.status,
    });
    if (error) throw new Error(error.message);
  }

  return newItem;
}

export async function submitPhotoRemovalRequest(
  payload: Omit<PhotoRemovalRequest, 'id' | 'status' | 'createdAt'>
): Promise<PhotoRemovalRequest> {
  const newItem: PhotoRemovalRequest = {
    ...payload,
    id: `rem-${crypto.randomUUID()}`,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('photo_removal_requests').insert({
      id: newItem.id,
      requester_name: newItem.requesterName,
      relationship: newItem.relationship,
      contact_number: newItem.contactNumber,
      email: newItem.email || null,
      photo_description: newItem.photoDescription,
      reason: newItem.reason,
      status: newItem.status,
    });
    if (error) throw new Error(error.message);
  }

  return newItem;
}

export async function persistSiteStateChanges(state: SchoolDatabaseState): Promise<void> {
  saveLocalState(state);

  if (!isSupabaseConfigured || !supabase) return;

  await supabase.from('site_content').upsert({
    id: 'main',
    payload: state.siteContent,
    updated_at: new Date().toISOString(),
  });
}

export async function uploadGalleryAsset(file: File): Promise<string> {
  if (isSupabaseConfigured && supabase) {
    const ext = file.name.split('.').pop() || 'jpg';
    const path = `gallery/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    const { error } = await supabase.storage.from('school-media').upload(path, file, {
      cacheControl: '3600',
      upsert: false,
    });
    if (error) throw new Error(error.message);
    const { data } = supabase.storage.from('school-media').getPublicUrl(path);
    return data.publicUrl;
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Could not read uploaded image file'));
    reader.readAsDataURL(file);
  });
}

export async function syncGalleryInsert(item: GalleryItem): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  const { error } = await supabase.from('gallery_items').insert({
    id: item.id,
    title: item.title,
    category: item.category,
    caption: item.caption,
    image_url: item.imageUrl,
    is_authentic: item.isAuthentic,
  });
  if (error) throw new Error(error.message);
}

export async function syncGalleryDelete(id: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  const { error } = await supabase.from('gallery_items').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function syncFacilityUpsert(item: FacilityItem, sortOrder: number): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  await supabase.from('facilities').upsert({
    id: item.id,
    name: item.name,
    category: item.category,
    description: item.description,
    image_url: item.imageUrl,
    is_representative: item.isRepresentative,
    verified: item.verified,
    sort_order: sortOrder,
  });
}

export async function syncAnnouncementUpsert(item: AnnouncementItem): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  await supabase.from('announcements').upsert({
    id: item.id,
    title: item.title,
    body: item.body,
    date_label: item.dateLabel,
    active: item.active,
  });
}

export async function syncReviewInsert(item: VerifiedReview): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  await supabase.from('verified_reviews').insert({
    id: item.id,
    reviewer_name: item.reviewerName,
    rating: item.rating,
    text: item.text,
    date_label: item.dateLabel,
    source: item.source,
    profile_image_url: item.profileImageUrl || null,
  });
}

export async function syncReviewDelete(id: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  await supabase.from('verified_reviews').delete().eq('id', id);
}

export function getDemoAdminSession(): boolean {
  try {
    return sessionStorage.getItem(DEMO_ADMIN_SESSION_KEY) === 'active';
  } catch {
    return false;
  }
}

export function setDemoAdminSession(active: boolean): void {
  try {
    if (active) sessionStorage.setItem(DEMO_ADMIN_SESSION_KEY, 'active');
    else sessionStorage.removeItem(DEMO_ADMIN_SESSION_KEY);
  } catch {
    // ignore
  }
}
