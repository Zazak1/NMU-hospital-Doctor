import type {
  AIAdviceResponse,
  CareGroupSummary,
  DoseTaskView,
  FamilyMemberSummary,
  FollowUpPlan,
  MedicationPlan,
  MedicationRecognitionResult,
  PatientProfile,
  User,
} from "./models";

export const demoUsers: User[] = [
  {
    id: "doctor-1",
    username: "doctor_demo",
    phone: "13800000001",
    name: "林主任",
    role: "doctor",
  },
  {
    id: "patient-1",
    username: "patient_demo",
    phone: "13800000002",
    name: "王阿姨",
    role: "patient",
  },
  {
    id: "caregiver-1",
    username: "caregiver_demo",
    phone: "13800000003",
    name: "李女士",
    role: "caregiver",
  },
];

export const demoPatients: PatientProfile[] = [
  {
    id: "patient-profile-1",
    userId: "patient-1",
    patientName: "王阿姨",
    diagnosis: "高血压合并糖尿病随访",
    firstVisitAt: "2026-03-10T09:30:00.000Z",
    nextFollowUpAt: "2026-03-28T08:30:00.000Z",
    familyGroupId: "family-1",
  },
];

export const demoFamilyMembers: FamilyMemberSummary[] = [
  {
    id: "family-member-1",
    userId: "caregiver-1",
    name: "李女士",
    relationship: "女儿",
  },
];

export const demoCareGroups: CareGroupSummary[] = [
  {
    id: "care-group-1",
    doctorId: "doctor-1",
    patientProfileId: "patient-profile-1",
    patientName: "王阿姨",
    doctorName: "林主任",
    caregiverNames: ["李女士"],
    nextFollowUpAt: "2026-03-28T08:30:00.000Z",
    unreadCount: 2,
    lastCheckInAt: "2026-03-19T00:10:00.000Z",
    qrToken: "QR:doctor-1",
  },
];

export const demoMedicationPlans: MedicationPlan[] = [
  {
    id: "med-plan-1",
    patientProfileId: "patient-profile-1",
    createdByUserId: "doctor-1",
    source: "prescribed",
    title: "晨晚血压管理方案",
    notes: "饭后服用，连续 14 天后回诊评估",
    startDate: "2026-03-18",
    endDate: "2026-04-01",
    doses: [
      {
        id: "dose-1",
        label: "早晨",
        dosage: "缬沙坦 80mg 1 片",
        scheduledTime: "08:00",
        instructions: "早餐后 30 分钟服用",
      },
      {
        id: "dose-2",
        label: "晚间",
        dosage: "二甲双胍 500mg 1 片",
        scheduledTime: "20:00",
        instructions: "晚餐后服用，并记录血糖",
      },
    ],
  },
];

export const demoDoseTasks: DoseTaskView[] = [
  {
    id: "dose-task-1",
    medicationPlanId: "med-plan-1",
    doseId: "dose-1",
    patientProfileId: "patient-profile-1",
    scheduledAt: "2026-03-19T00:00:00.000Z",
    status: "completed",
    checkedInAt: "2026-03-19T00:10:00.000Z",
    medicationTitle: "晨晚血压管理方案",
    dosage: "缬沙坦 80mg 1 片",
    instructions: "早餐后 30 分钟服用",
  },
  {
    id: "dose-task-2",
    medicationPlanId: "med-plan-1",
    doseId: "dose-2",
    patientProfileId: "patient-profile-1",
    scheduledAt: "2026-03-19T12:00:00.000Z",
    status: "pending",
    medicationTitle: "晨晚血压管理方案",
    dosage: "二甲双胍 500mg 1 片",
    instructions: "晚餐后服用，并记录血糖",
  },
];

export const demoFollowUps: FollowUpPlan[] = [
  {
    id: "follow-up-1",
    patientProfileId: "patient-profile-1",
    scheduledAt: "2026-03-28T08:30:00.000Z",
    location: "心内科门诊 3 诊室",
    notes: "复查血压、空腹血糖与近期用药依从性",
  },
];

export const demoRecognitionResult: MedicationRecognitionResult = {
  id: "recognition-1",
  recognizedName: "缬沙坦片 80mg",
  dosageAdvice: "成人常见起始剂量为每日 80mg，需以医生方案为准",
  contraindications: ["妊娠期慎用", "双侧肾动脉狭窄患者需医生评估"],
  adverseReactions: ["头晕", "低血压", "轻度胃肠不适"],
  confidence: 0.92,
  caution: "识别结果仅作辅助，请以医生处方和药盒说明书为准。",
};

export const demoAiAdvice: AIAdviceResponse = {
  id: "ai-1",
  answer:
    "目前描述更像常见用药后的轻度乏力，先补充水分并记录血压、血糖。如果持续超过 24 小时或出现胸闷、呼吸困难，请立即联系医生。",
  riskLevel: "medium",
  followUpSuggestion: "继续观察 6 小时，如血压低于 90/60 或症状加重应线下就医。",
};
