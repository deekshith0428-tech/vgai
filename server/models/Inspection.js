const mongoose = require('mongoose');

const violationSchema = new mongoose.Schema(
  {
    type: { type: String, required: true },
    category: {
      type: String,
      enum: ['Structural', 'Quality', 'Material', 'Geometry', 'Safety', 'General'],
      default: 'Structural',
    },
    severity: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Critical'],
      default: 'Medium',
    },
    confidence: { type: Number, min: 0, max: 100, default: 90 },
    description: { type: String, default: '' },
    possibleCause: { type: String, default: '' },
    recommendedFix: { type: String, default: '' },
    boundingBox: {
      x: { type: Number, default: 0 },
      y: { type: Number, default: 0 },
      width: { type: Number, default: 0 },
      height: { type: Number, default: 0 },
    },
  },
  { _id: true }
);

const inspectionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    inspectionDate: {
      type: Date,
      default: Date.now,
    },
    riskLevel: {
      type: String,
      enum: ['Excellent', 'Good', 'Moderate', 'Poor', 'Critical'],
      default: 'Moderate',
    },
    overallScore: { type: Number, min: 0, max: 100, default: 75 },
    structuralScore: { type: Number, min: 0, max: 100, default: 75 },
    materialScore: { type: Number, min: 0, max: 100, default: 75 },
    qualityScore: { type: Number, min: 0, max: 100, default: 75 },
    safetyScore: { type: Number, min: 0, max: 100, default: 75 },
    confidence: { type: Number, min: 0, max: 100, default: 95 },
    violations: [violationSchema],
    recommendations: [{ type: String }],
    summary: { type: String, required: true },
    engineeringReport: {
      overallCondition: { type: String, default: '' },
      majorConcerns: { type: String, default: '' },
      structuralObservations: { type: String, default: '' },
      materialObservations: { type: String, default: '' },
      constructionQualityObservations: { type: String, default: '' },
      safetyObservations: { type: String, default: '' },
      longTermRisks: { type: String, default: '' },
    },
    urgency: {
      type: String,
      enum: ['Immediate Action Required', 'High Priority', 'Medium Priority', 'Routine Maintenance'],
      default: 'Medium Priority',
    },
    recommendedInspectionInterval: {
      type: String,
      default: '30 Days',
    },
  },
  {
    timestamps: true,
  }
);

inspectionSchema.index({ userId: 1, createdAt: -1 });
inspectionSchema.index({ riskLevel: 1 });

module.exports = mongoose.model('Inspection', inspectionSchema);
