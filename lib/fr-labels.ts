import { pagesFr } from '@/content/ui-pages.fr';
import type { AuditLabels } from '@/components/forms/AuditForm';
export function frAuditLabels(): AuditLabels {
  return { ...pagesFr.audit.form, results: pagesFr.audit.results, industries: pagesFr.audit.industries } as AuditLabels;
}
