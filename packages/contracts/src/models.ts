import type {
  BindingStatus,
  DoseTaskStatus,
  MedicationPlanSource,
  RiskLevel,
  UserRole,
} from "./enums";

export interface User {
  id: string;
  username: string;
  name: string;
  role: UserRole;
  phone?: string | null;
}

export interface PatientProfile {
  id: string;
  userId: string;
  patientName: string;
  diagnosis: string;
  firstVisitAt: string;
  nextFollowUpAt: string;
  familyGroupId?: string;
}

export interface FamilyMemberSummary {
  id: string;
  userId: string;
  name: string;
  relationship: string;
}

export interface CareGroupSummary {
  id: string;
  doctorId: string;
  patientProfileId: string;
  patientName: string;
  doctorName: string;
  caregiverNames: string[];
  nextFollowUpAt: string;
  unreadCount: number;
  lastCheckInAt?: string;
  qrToken: string;
}

export interface MedicationDose {
  id: string;
  label: string;
  dosage: string;
  scheduledTime: string;
  instructions: string;
}

export interface MedicationPlan {
  id: string;
  patientProfileId: string;
  createdByUserId: string;
  source: MedicationPlanSource;
  title: string;
  notes?: string;
  startDate: string;
  endDate?: string;
  doses: MedicationDose[];
}

export interface DoseTaskView {
  id: string;
  medicationPlanId: string;
  doseId: string;
  patientProfileId: string;
  scheduledAt: string;
  status: DoseTaskStatus;
  checkedInAt?: string;
  medicationTitle: string;
  dosage: string;
  instructions: string;
}

export interface FollowUpPlan {
  id: string;
  patientProfileId: string;
  scheduledAt: string;
  location: string;
  notes: string;
}

export interface CheckInTimelineItem {
  id: string;
  medicationTitle: string;
  scheduledAt: string;
  checkedInAt?: string;
  status: DoseTaskStatus;
}

export interface MedicationRecognitionResult {
  id: string;
  recognizedName: string;
  dosageAdvice: string;
  contraindications: string[];
  adverseReactions: string[];
  confidence: number;
  caution: string;
}

export interface AIAdviceResponse {
  id: string;
  answer: string;
  riskLevel: RiskLevel;
  followUpSuggestion: string;
}

export interface AuthSession {
  accessToken: string;
  user: User;
}

export interface DoctorPatientBinding {
  id: string;
  doctorId: string;
  patientProfileId: string;
  careGroupId: string;
  status: BindingStatus;
}

export interface DashboardSnapshot {
  user: User;
  patients: PatientProfile[];
  careGroups: CareGroupSummary[];
  medicationPlans: MedicationPlan[];
  doseTasks: DoseTaskView[];
  followUps: FollowUpPlan[];
}
