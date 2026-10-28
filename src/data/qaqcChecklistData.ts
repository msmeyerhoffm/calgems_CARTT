/**
 * Field Certification Program (FCP) QA/QC Review Checklist
 * Derived from Standard SOP & Regulations (14 CCR).
 */

export interface ChecklistSection {
  id: string;
  title: string;
  items: { id: string; label: string; codeRef?: string }[];
}

export const QAQC_OPERATIONS_LIST = [
  "Prior to Arrival & Upon Arrival",
  "Cleanout Tag (Tubing)",
  "Cleanout Tag (CTU)",
  "Mudding Operations",
  "Abandonment Pressure Test",
  "Cement Placement (Tubing)",
  "Cement Placement (CTU)",
  "Cement Squeeze Operations",
  "Cement Plug Tag – All Tubing Weight (3,000 lb min)",
  "Cement Plug Tag – Partial Tubing Weight",
  "Cement Plug Tag – CTU",
  "Surface Plug Tag",
  "Perforations / Cavity Shots",
  "Abandoned Well Location Inspection",
  "BOPE Stack Verification & Pressure Witness",
  "Koomey Accumulator Drawdown Witnessing"
];

export const QAQC_REVIEW_TRIGGERS = [
  "Annual Random Sampling",
  "High-Risk Operation Review",
  "Complaint / Enforcement Challenge",
  "Targeted Follow-Up Review",
  "Newly Certified FE",
  "District Certification Audit"
];

export const QAQC_SECTIONS: ChecklistSection[] = [
  {
    id: "regulatoryAccuracy",
    title: "A. Regulatory Accuracy",
    items: [
      { id: "ra_1", label: "Applied applicable CCR Title 14 regulations (e.g. § 1722.5, § 1723)", codeRef: "14 CCR" },
      { id: "ra_2", label: "Applied permit Conditions of Approval (COAs) accurately" },
      { id: "ra_3", label: "Identified mandatory on-site witnessing requirements correctly" },
      { id: "ra_4", label: "Applied escalation requirements appropriately" },
      { id: "ra_5", label: "Obtained and documented AOGE / SOGE guidance when required" },
      { id: "ra_6", label: "Identified non-compliant field conditions correctly" },
      { id: "ra_7", label: "Applied correct statutory and regulatory citations" },
      { id: "ra_8", label: "Followed Witnessing Well Abandonments / BOPE SOP requirements" }
    ]
  },
  {
    id: "technicalWitnessing",
    title: "B. Technical Witnessing & Evaluation Accuracy",
    items: [
      { id: "tw_1", label: "Cleanout depth verification against approved drilling/workover program" },
      { id: "tw_2", label: "Cement placement calculations, slurry weight, and pumped volumes verified" },
      { id: "tw_3", label: "Squeeze pressure response interpretation (hesitation squeeze lockup)" },
      { id: "tw_4", label: "Pressure test requirements and evaluation (low/high pressure hold periods)" },
      { id: "tw_5", label: "Cement tag interpretation and string depth measurement" },
      { id: "tw_6", label: "Tag weight standards applied (including 3,000 lb minimum string weight)", codeRef: "14 CCR § 1723(c)" },
      { id: "tw_7", label: "5% plug length tolerance application correctly calculated", codeRef: "SOP App. B" },
      { id: "tw_8", label: "Surface plug verification (minimum 25-ft solid cement column)" },
      { id: "tw_9", label: "Abandoned Well Location inspection requirements (casing cutoff 5 ft below grade & marker plate)" },
      { id: "tw_10", label: "Correct distinction between: Pass / Fail / Inconclusive / Violation" },
      { id: "tw_11", label: "Appropriate escalation of abnormal pressure drops or out-of-tolerance conditions" },
      { id: "tw_12", label: "Consistent enforcement decision-making" }
    ]
  },
  {
    id: "enforcementDecisions",
    title: "C. Enforcement Decisions",
    items: [
      { id: "ed_1", label: "Enforcement decisions aligned with Title 14 regulations and division policy" },
      { id: "ed_2", label: "No improper approval of non-compliant conditions" },
      { id: "ed_3", label: "Similar field scenarios received consistent enforcement outcomes" },
      { id: "ed_4", label: "Notice of Violation (NOV) issued when required by threshold rules" },
      { id: "ed_5", label: "Immediate on-site corrections documented appropriately in narrative" },
      { id: "ed_6", label: "Escalation thresholds properly recognized before releasing rig crew" },
      { id: "ed_7", label: "No unauthorized variances from SOP or statutory policy" }
    ]
  },
  {
    id: "wellstarDocQuality",
    title: "D. WellSTAR Documentation Quality (Target: ≥98% Completeness, ≥95% Defensibility)",
    items: [
      { id: "wd_1", label: "Correct Field Inspection (FI) inspection type selected in WellSTAR" },
      { id: "wd_2", label: "Correct FI forms selected for each operation witnessed" },
      { id: "wd_3", label: "All mandatory required form fields completed with precise values" },
      { id: "wd_4", label: "Calculations support evaluations and conclusions selected" },
      { id: "wd_5", label: "Narratives are technically accurate, concise, and legally defensible" },
      { id: "wd_6", label: "Evaluation comments support enforcement decisions taken" },
      { id: "wd_7", label: "AOGE / SOGE guidance documented with timestamp and engineer name" },
      { id: "wd_8", label: "Corrective Action fields used appropriately with deadline dates" },
      { id: "wd_9", label: "Documentation fully supports enforcement defensibility in administrative review" }
    ]
  },
  {
    id: "photoVideoQa",
    title: "E. Photo & Video Documentation QA",
    items: [
      { id: "pv_1", label: "Required photos/videos obtained (equipment nameplate, chart, tag depth)" },
      { id: "pv_2", label: "Required EXIF metadata (GPS location, timestamp) verified" },
      { id: "pv_3", label: "Media directly substantiates pass/fail evaluation determinations" },
      { id: "pv_4", label: "Observed violations or leaks adequately documented in clear resolution" },
      { id: "pv_5", label: "Media is legible, unobstructed, and properly labeled in WellSTAR" },
      { id: "pv_6", label: "Minimum compliant inspection photo quotas met" },
      { id: "pv_7", label: "Field Photo & Video Documentation Protocol followed" }
    ]
  },
  {
    id: "consistencyPolicy",
    title: "F. Consistency & Policy Alignment",
    items: [
      { id: "cp_1", label: "Witnessing Well Abandonments SOP adhered to strictly" },
      { id: "cp_2", label: "Field Inspection Evaluation Policy followed" },
      { id: "cp_3", label: "Current regulatory policy memoranda referenced when applicable" }
    ]
  }
];

export const CORRECTIVE_ACTION_OPTIONS = [
  "Coaching provided by Supervisor",
  "Targeted retraining assigned on specific SOP module",
  "Additional supervised witnessing required on next 3 operations",
  "Follow-up QA/QC review required within 30 days",
  "Temporary suspension of independent witnessing authority",
  "Certification review initiated with Division Headquarters",
  "Technical Training Program notified for additional coursework"
];
