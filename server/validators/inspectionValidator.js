const { z } = require('zod');

const defectSchema = z.object({
  type: z.string(),
  category: z.enum(['Structural', 'Quality', 'Material', 'Geometry', 'Safety', 'General']).default('Structural'),
  severity: z.enum(['Low', 'Medium', 'High', 'Critical']),
  confidence: z.number().min(0).max(100),
  description: z.string(),
  possibleCause: z.string().optional().default('Structural stress or material degradation'),
  recommendedFix: z.string().optional().default('Inspect and apply engineering remediation'),
  boundingBox: z
    .object({
      x: z.number().optional(),
      y: z.number().optional(),
      width: z.number().optional(),
      height: z.number().optional(),
    })
    .optional(),
});

const engineeringReportSchema = z.object({
  overallCondition: z.string().optional().default(''),
  majorConcerns: z.string().optional().default(''),
  structuralObservations: z.string().optional().default(''),
  materialObservations: z.string().optional().default(''),
  constructionQualityObservations: z.string().optional().default(''),
  safetyObservations: z.string().optional().default(''),
  longTermRisks: z.string().optional().default(''),
});

const geminiReportSchema = z.object({
  overallScore: z.number().min(0).max(100),
  structuralScore: z.number().min(0).max(100),
  materialScore: z.number().min(0).max(100),
  qualityScore: z.number().min(0).max(100),
  safetyScore: z.number().min(0).max(100),
  riskLevel: z.enum(['Excellent', 'Good', 'Moderate', 'Poor', 'Critical']),
  confidence: z.number().min(0).max(100),
  violations: z.array(defectSchema),
  recommendations: z.array(z.string()),
  summary: z.string(),
  engineeringReport: engineeringReportSchema.optional(),
  urgency: z.enum(['Immediate Action Required', 'High Priority', 'Medium Priority', 'Routine Maintenance']).optional().default('Medium Priority'),
  recommendedInspectionInterval: z.string().optional().default('30 Days'),
});

const inspectionQuerySchema = z.object({
  search: z.string().optional(),
  riskLevel: z.enum(['Excellent', 'Good', 'Moderate', 'Poor', 'Critical', 'All']).optional(),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
  sort: z.enum(['newest', 'oldest', 'score_asc', 'score_desc']).optional(),
  page: z.coerce.number().min(1).optional().default(1),
  limit: z.coerce.number().min(1).max(100).optional().default(10),
});

module.exports = {
  defectSchema,
  engineeringReportSchema,
  geminiReportSchema,
  inspectionQuerySchema,
};
