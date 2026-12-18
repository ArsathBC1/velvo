// Enquiry submission. Writes to Firestore `enquiries` when configured; otherwise
// resolves locally (and logs) so the flow works end-to-end before the backend
// is connected.
import { db, firebaseEnabled } from './firebase';

export interface EnquiryInput {
  name: string;
  phone: string;
  email?: string;
  city?: string;
  sofaType?: string;
  designReference?: string;
  sizeDetails?: string;
  fabricPreference?: string;
  budget?: string;
  message?: string;
  imageUrl?: string;
  source?: string;
}

/** Remove keys whose value is undefined/null — Firestore rejects documents
 *  that contain undefined values, which was causing enquiry writes to fail. */
function clean<T extends Record<string, unknown>>(obj: T): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined && v !== null && v !== ''),
  );
}

export async function submitEnquiry(data: EnquiryInput): Promise<void> {
  const payload = {
    ...clean(data as unknown as Record<string, unknown>),
    status: 'New' as const,
    createdAt: new Date().toISOString(),
  };

  if (firebaseEnabled && db) {
    const { collection, addDoc } = await import('firebase/firestore');
    // Keep createdAt as an ISO string (the admin table formats/sorts strings).
    await addDoc(collection(db, 'enquiries'), payload);
    return;
  }

  // Fallback: no backend yet.
  // eslint-disable-next-line no-console
  console.info('[VELVO] Enquiry captured (mock — connect Firebase to persist):', payload);
  await new Promise((r) => setTimeout(r, 650));
}
