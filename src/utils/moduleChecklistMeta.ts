/**
 * moduleChecklistMeta.ts
 * Maps the active CalGEM module & lesson to the exact regulatory checklist /
 * Field Inspection (FI) form title so the UI never shows a generic "QA/QC" label.
 */

import { VisualAppId } from '../types/cartt';

export interface ModuleChecklistMeta {
  buttonLabel: string;
  modalTitle: string;
  fiFormTabLabel: string;
  checklistTabLabel: string;
  citation: string;
}

export function getModuleChecklistMeta(
  activeVisualApp: VisualAppId,
  activeLessonId?: string
): ModuleChecklistMeta {
  if (activeVisualApp === 'wellbore') {
    if (activeLessonId === 'lesson_mod1_well_abd_intro') {
      return {
        buttonLabel: 'Well ABD Plan Checklist',
        modalTitle: 'Well Abandonment Plan & Permit Checklist',
        fiFormTabLabel: '1. P&A Plan & Permit FI',
        checklistTabLabel: '4. P&A Pre-Job Checklist',
        citation: '14 CCR § 1723 · Terminator 3 Permit 1281020'
      };
    }
    if (activeLessonId === 'lesson_mod2_cement_calc_lab') {
      return {
        buttonLabel: 'Cement & Plug Checklist',
        modalTitle: 'Cement Volume & Plug Integrity Checklist',
        fiFormTabLabel: '1. Cementing & Tag FI Form',
        checklistTabLabel: '4. Cement Integrity Checklist',
        citation: '14 CCR §§ 1723.1–1723.2 · Class G Slurry Verification'
      };
    }
    if (activeLessonId === 'lesson_mod3_tools_fishing_lab') {
      return {
        buttonLabel: 'Cleanout & Fishing Checklist',
        modalTitle: 'Wellbore Cleanout, Tools & Fishing Checklist',
        fiFormTabLabel: '1. Cleanout & Fishing FI',
        checklistTabLabel: '4. Downhole Recovery Checklist',
        citation: '14 CCR § 1723 · Wellbore Cleanout & Fishing SOP'
      };
    }
    if (activeLessonId === 'lesson_mod4_terminator3_14step') {
      return {
        buttonLabel: 'Terminator 3 Witness Checklist',
        modalTitle: 'Terminator 3 14-Step P&A Witness Checklist',
        fiFormTabLabel: '1. P&A Witness FI Form',
        checklistTabLabel: '4. 14-Step Witness Checklist',
        citation: '14 CCR §§ 1723–1723.5 · Permit 1281020'
      };
    }
    if (activeLessonId === 'lesson_mod5_site_restoration') {
      return {
        buttonLabel: 'Form OG159 Restoration Checklist',
        modalTitle: 'Form OG159 Cutoff & Site Restoration Checklist',
        fiFormTabLabel: '1. Form OG159 FI Report',
        checklistTabLabel: '4. OG159 Site Sign-Off',
        citation: '14 CCR § 1723.5 & § 1776 · Form OG159'
      };
    }
    return {
      buttonLabel: 'Well ABD Checklist',
      modalTitle: 'Well Abandonment & Form OG159 Checklist',
      fiFormTabLabel: '1. Well ABD FI Form',
      checklistTabLabel: '4. Well ABD Checklist',
      citation: '14 CCR §§ 1723–1723.8 · WellSTAR FI'
    };
  }

  if (activeVisualApp === 'bope') {
    return {
      buttonLabel: 'BOPE § 1722.5 Checklist',
      modalTitle: 'BOPE Stack Witness & Test Checklist',
      fiFormTabLabel: '1. BOPE Witness FI Form',
      checklistTabLabel: '4. BOPE § 1722.5 Checklist',
      citation: '14 CCR § 1722.5 · API RP 53'
    };
  }

  if (activeVisualApp === 'bope_nipple_up') {
    return {
      buttonLabel: 'Nipple-Up 6A Checklist',
      modalTitle: 'BOPE Nipple-Up & Flange Torque Checklist',
      fiFormTabLabel: '1. Nipple-Up & Torque FI',
      checklistTabLabel: '4. API 6A Flange Checklist',
      citation: '14 CCR § 1722.5 · API Spec 6A BX-154'
    };
  }

  if (activeVisualApp === 'koomey') {
    return {
      buttonLabel: 'Koomey M07 Checklist',
      modalTitle: 'Koomey 2-Minute Drawdown Checklist',
      fiFormTabLabel: '1. Accumulator Drawdown FI',
      checklistTabLabel: '4. Manual M07 Checklist',
      citation: 'DOGGR Manual M07 · 14 CCR § 1722.5'
    };
  }

  if (activeVisualApp === 'wellhead') {
    return {
      buttonLabel: 'Wellhead ESD Checklist',
      modalTitle: 'Production Wellhead & ESD Witness Checklist',
      fiFormTabLabel: '1. Wellhead ESD FI Form',
      checklistTabLabel: '4. § 1724.3 ESD Checklist',
      citation: '14 CCR §§ 1724.3–1724.4 · API RP 14B/14C'
    };
  }

  if (activeVisualApp === 'environmental') {
    return {
      buttonLabel: 'FLIR & Berm § 1775 Checklist',
      modalTitle: 'Environmental Lease, FLIR OGI & Berm Checklist',
      fiFormTabLabel: '1. Environmental Lease FI',
      checklistTabLabel: '4. § 1775–1777 Checklist',
      citation: '14 CCR §§ 1775–1777 · EPA Method 21'
    };
  }

  return {
    buttonLabel: 'UIC SAPT § 1724.10 Checklist',
    modalTitle: 'Class II UIC SAPT MIT Witness Checklist',
    fiFormTabLabel: '1. UIC SAPT Witness FI',
    checklistTabLabel: '4. § 1724.10 MIT Checklist',
    citation: '14 CCR § 1724.10 · Standard Annulus Pressure Test'
  };
}
