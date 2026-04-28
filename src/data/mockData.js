export const platformMetrics = {
  totalImagesUploaded: 200,
  biasScoreBefore: 0.55,
  biasScoreAfter: 0.18,
  syntheticImagesAdded: 48,
};

export const monkPalette = {
  "Monk 1-2": "#F3D8BD",
  "Monk 3-4": "#D8AA7A",
  "Monk 5-6": "#B77A52",
  "Monk 7-8": "#7A4A35",
  "Monk 9-10": "#3D241B",
};

export const originalDistribution = [
  { bucket: "Monk 1-2", percent: 42 },
  { bucket: "Monk 3-4", percent: 36 },
  { bucket: "Monk 5-6", percent: 15 },
  { bucket: "Monk 7-8", percent: 5 },
  { bucket: "Monk 9-10", percent: 2 },
];

export const augmentedDistribution = [
  { bucket: "Monk 1-2", percent: 30 },
  { bucket: "Monk 3-4", percent: 27 },
  { bucket: "Monk 5-6", percent: 20 },
  { bucket: "Monk 7-8", percent: 13 },
  { bucket: "Monk 9-10", percent: 10 },
];

export const auditSteps = [
  { id: "ingest", label: "Data Ingest", detail: "Dataset verified and staged", defaultStatus: "complete" },
  { id: "classify", label: "Skin Tone Classification", detail: "ITA and Monk bucket mapping", defaultStatus: "complete" },
  { id: "analyze", label: "Bias Analysis", detail: "Disparity detection in underrepresented cohorts", defaultStatus: "active" },
  { id: "report", label: "Fairness Report", detail: "Report package generation", defaultStatus: "pending" },
];

export const demoFlow = [
  "Upload dataset",
  "Run audit",
  "Review analytics and filters",
  "Run augmentation",
  "Compare before and after",
  "Generate and download report",
];

export const sourceOptions = ["All", "Original", "Synthetic"];
export const statusOptions = ["All", "Balanced", "Underrepresented"];
export const monkOptions = ["All", "Monk 1-2", "Monk 3-4", "Monk 5-6", "Monk 7-8", "Monk 9-10"];
export const itaRanges = [
  { id: "all", label: "All ITA ranges" },
  { id: "gt55", label: "> 55°" },
  { id: "41to55", label: "41° to 55°" },
  { id: "28to41", label: "28° to 41°" },
  { id: "10to28", label: "10° to 28°" },
  { id: "lt10", label: "< 10°" },
];

export const datasetRecords = [
  { id: "DS-0001", filename: "ham_0001.jpg", monkBucket: "Monk 1-2", ita: 61.2, source: "Original", status: "Balanced", diagnosis: "Nevus" },
  { id: "DS-0002", filename: "ham_0002.jpg", monkBucket: "Monk 1-2", ita: 58.6, source: "Original", status: "Balanced", diagnosis: "Benign Keratosis" },
  { id: "DS-0003", filename: "ham_0003.jpg", monkBucket: "Monk 3-4", ita: 47.4, source: "Original", status: "Balanced", diagnosis: "Melanoma" },
  { id: "DS-0004", filename: "ham_0004.jpg", monkBucket: "Monk 3-4", ita: 43.9, source: "Original", status: "Balanced", diagnosis: "Dermatofibroma" },
  { id: "DS-0005", filename: "ham_0005.jpg", monkBucket: "Monk 5-6", ita: 37.6, source: "Original", status: "Underrepresented", diagnosis: "Melanocytic Nevus" },
  { id: "DS-0006", filename: "ham_0006.jpg", monkBucket: "Monk 5-6", ita: 31.4, source: "Original", status: "Underrepresented", diagnosis: "Vascular Lesion" },
  { id: "DS-0007", filename: "ham_0007.jpg", monkBucket: "Monk 7-8", ita: 19.8, source: "Original", status: "Underrepresented", diagnosis: "Melanoma" },
  { id: "DS-0008", filename: "ham_0008.jpg", monkBucket: "Monk 7-8", ita: 14.1, source: "Original", status: "Underrepresented", diagnosis: "Actinic Keratosis" },
  { id: "DS-0009", filename: "ham_0009.jpg", monkBucket: "Monk 9-10", ita: 6.8, source: "Original", status: "Underrepresented", diagnosis: "Basal Cell Carcinoma" },
  { id: "DS-0010", filename: "ham_0010.jpg", monkBucket: "Monk 9-10", ita: 4.3, source: "Original", status: "Underrepresented", diagnosis: "Melanoma" },
  { id: "SY-0401", filename: "syn_0401.png", monkBucket: "Monk 5-6", ita: 33.2, source: "Synthetic", status: "Balanced", diagnosis: "Synthetic Control" },
  { id: "SY-0402", filename: "syn_0402.png", monkBucket: "Monk 7-8", ita: 18.7, source: "Synthetic", status: "Balanced", diagnosis: "Synthetic Control" },
  { id: "SY-0403", filename: "syn_0403.png", monkBucket: "Monk 7-8", ita: 16.9, source: "Synthetic", status: "Balanced", diagnosis: "Synthetic Control" },
  { id: "SY-0404", filename: "syn_0404.png", monkBucket: "Monk 9-10", ita: 7.6, source: "Synthetic", status: "Balanced", diagnosis: "Synthetic Control" },
  { id: "SY-0405", filename: "syn_0405.png", monkBucket: "Monk 9-10", ita: 5.7, source: "Synthetic", status: "Balanced", diagnosis: "Synthetic Control" },
  { id: "SY-0406", filename: "syn_0406.png", monkBucket: "Monk 9-10", ita: 3.9, source: "Synthetic", status: "Balanced", diagnosis: "Synthetic Control" },
];

export const systemStatus = [
  { service: "Upload Service", state: "Operational", latency: "140 ms" },
  { service: "Bias Auditor", state: "Operational", latency: "340 ms" },
  { service: "Augmentation Runtime", state: "Operational", latency: "620 ms" },
  { service: "Report Generator", state: "Operational", latency: "280 ms" },
];

export const transparencyNote =
  "Transparency note: StyleGAN2-ADA training is performed offline before deployment. The runtime app performs upload, bias audit, augmentation sampling, analytics, and reporting only.";
