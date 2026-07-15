export type Role = 'admin' | 'radiologist' | 'doctor_surgeon' | 'researcher_student';
export type CaseStatus = 'queued' | 'processing' | 'completed' | 'failed';
export type ViewName = 'dashboard' | 'new-analysis' | 'history' | 'model' | 'research' | 'users' | 'admin';
export type Modality = 'T1' | 'T1CE' | 'T2' | 'FLAIR';

export const ROLE_LABELS: Record<Role, string> = {
  admin: 'Administrator',
  radiologist: 'Radiologist',
  doctor_surgeon: 'Doctor / Surgeon',
  researcher_student: 'Researcher / Student',
};

export const ROLE_DESCRIPTIONS: Record<Role, string> = {
  admin: 'Full system oversight, account management, all cases and audit logs.',
  radiologist: 'Upload MRI cases, run segmentation and clinically review owned cases.',
  doctor_surgeon: 'Read completed cases and record a second clinical review.',
  researcher_student: 'Read completed anonymised cases and aggregate model metrics.',
};

export interface User {
  id: string;
  email: string;
  full_name: string;
  role: Role;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  last_login_at: string | null;
}

export interface AuthResponse {
  user: User;
  expires_minutes: number;
}

export interface AuditEntry {
  id: number;
  user_id: string | null;
  user_email: string | null;
  action: string;
  detail: string | null;
  timestamp: string;
}

export interface TestMetrics {
  dice: number;
  dice_95_ci: [number, number];
  iou: number;
  sensitivity: number;
  specificity: number;
  test_cases: number;
}

export interface ModelInfo {
  model_id: string;
  model_name: string;
  task: string;
  architecture: string;
  input_shape: Array<string | number>;
  channel_order: string[];
  normalization: string;
  segmentation_threshold: number;
  sliding_window_overlap: number;
  training_patch_dhw: number[];
  checkpoint_epoch: number;
  trainable_parameters: number;
  best_validation_dice: number;
  test_metrics: TestMetrics;
  training_sources: string[];
  warning: string;
  cpu_runtime_verified: boolean;
}

export interface Artifact {
  id: string;
  label: string;
  filename: string;
}

export interface CaseResult {
  case: {
    id: string;
    label: string;
    input_type: string;
    created_at: string;
  };
  input: {
    channel_order: string[];
    original_shape_dhw: number[];
    prepared_shape_dhw: number[];
    spacing_dhw_mm: number[] | null;
    physical_volume_available: boolean;
    ground_truth_uploaded: boolean;
  };
  model: {
    model_id: string;
    model_name: string;
    architecture: string;
    input_shape: Array<string | number>;
    test_metrics: TestMetrics;
  };
  processing: {
    profile: string;
    overlap: number;
    patch_size_dhw: number[];
    patch_count: number;
    inference_seconds: number;
    normalization: string;
    postprocessing: Record<string, number>;
  };
  segmentation: {
    tumour_detected_by_threshold: boolean;
    predicted_tumour_voxels: number;
    predicted_tumour_volume_mm3: number | null;
    predicted_tumour_volume_ml: number | null;
    threshold: number;
    mean_probability_inside_mask: number | null;
    maximum_probability: number;
    confidence_proxy: {
      level: string;
      message: string;
      disclaimer: string;
    };
  };
  metrics: {
    case: Record<string, number> | null;
    model_test: TestMetrics;
    note: string;
  };
  visualization: {
    available_modalities?: Modality[];
    slice_counts: Record<'axial' | 'coronal' | 'sagittal', number>;
    recommended_slice: Record<'axial' | 'coronal' | 'sagittal', number>;
    mesh: {
      brain_available: boolean;
      tumour_available: boolean;
      units: string;
    };
  };
  artifacts: Artifact[];
  review: {
    status: string;
    reviewer: string | null;
    note: string;
  };
  warning: string;
}

export interface CaseRecord {
  id: string;
  label: string;
  input_type: string;
  inference_profile: string;
  status: CaseStatus;
  stage: string;
  progress: number;
  created_at: string;
  updated_at: string;
  model_version: string;
  error: string | null;
  result: CaseResult | null;
  review_status: string;
  reviewer: string | null;
  review_note: string | null;
  created_by_id: string | null;
  events?: LogEvent[];
}

export interface LogEvent {
  id: number;
  case_id: string;
  timestamp: string;
  level: string;
  stage: string;
  message: string;
}

export interface MeshPart {
  vertices: number[][];
  faces: number[][];
}

export interface MeshPayload {
  units: string;
  brain: MeshPart | null;
  tumour: MeshPart | null;
}

export interface VolumeMetadata {
  format_version: number;
  dtype: 'uint8';
  layout: 'DHW_C_ORDER';
  modality: Modality;
  shape_dhw: [number, number, number];
  source_shape_dhw: [number, number, number];
  crop_start_dhw: [number, number, number];
  crop_end_dhw: [number, number, number];
  downsample_scale: number;
  spacing_dhw_mm: [number, number, number] | null;
  available_modalities?: Modality[];
  mri_filenames?: Record<Modality, string>;
  mri_filename: string;
  mask_filename: string;
  mri_bytes: number;
  mask_bytes: number;
  description: string;
  mri_url: string;
  mask_url: string;
}
