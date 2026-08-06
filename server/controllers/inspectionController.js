const ApiResponse = require('../utils/apiResponse');
const asyncHandler = require('../utils/asyncHandler');
const { bufferToBase64DataUri } = require('../utils/imageUtils');
const { analyzeWorkplaceImage } = require('../services/geminiService');
const { inspectionQuerySchema } = require('../validators/inspectionValidator');
const Inspection = require('../models/Inspection');
const Alert = require('../models/Alert');

/**
 * @route   POST /api/inspections
 * @desc    Upload workplace image, execute Gemini Vision analysis, & persist report in MongoDB Atlas
 * @access  Private
 */
const createInspection = asyncHandler(async (req, res) => {
  if (!req.file && (!req.body || !req.body.imageUrl)) {
    return ApiResponse.error(res, 'Construction photograph is required for engineering inspection.', 400);
  }

  let base64DataUri;
  let imageBuffer;
  let mimeType = 'image/jpeg';

  if (req.file) {
    imageBuffer = req.file.buffer;
    mimeType = req.file.mimetype;
    base64DataUri = bufferToBase64DataUri(imageBuffer, mimeType);
  } else {
    base64DataUri = req.body.imageUrl;
    const matches = base64DataUri.match(/^data:(.+);base64,(.+)$/);
    if (matches) {
      mimeType = matches[1];
      imageBuffer = Buffer.from(matches[2], 'base64');
    } else {
      imageBuffer = Buffer.from(base64DataUri, 'base64');
    }
  }

  // Execute Gemini Vision AI Analysis
  const aiReport = await analyzeWorkplaceImage(imageBuffer, mimeType);
  const userId = req.user._id;

  // Persist directly in MongoDB Atlas Inspection collection
  const inspectionDoc = await Inspection.create({
    userId,
    imageUrl: base64DataUri,
    inspectionDate: new Date(),
    riskLevel: aiReport.riskLevel,
    overallScore: aiReport.overallScore,
    structuralScore: aiReport.structuralScore,
    materialScore: aiReport.materialScore,
    qualityScore: aiReport.qualityScore,
    safetyScore: aiReport.safetyScore,
    confidence: aiReport.confidence,
    violations: aiReport.violations,
    recommendations: aiReport.recommendations,
    summary: aiReport.summary,
    engineeringReport: aiReport.engineeringReport,
    urgency: aiReport.urgency,
    recommendedInspectionInterval: aiReport.recommendedInspectionInterval,
  });

  // Auto-generate Alert in MongoDB Atlas Alert collection if Risk Level is Poor or Critical
  if (['Poor', 'Critical'].includes(aiReport.riskLevel)) {
    await Alert.create({
      userId,
      inspectionId: inspectionDoc._id,
      message: `High risk structural vulnerability identified (${aiReport.riskLevel} risk tier, Structural Score ${aiReport.structuralScore}/100)`,
      severity: aiReport.riskLevel === 'Critical' ? 'Critical' : 'High',
      isRead: false,
    });
  }

  return ApiResponse.success(
    res,
    inspectionDoc,
    'Civil & Structural inspection report generated and persisted in MongoDB Atlas successfully.',
    201
  );
});

/**
 * @route   GET /api/inspections
 * @desc    Query inspection history directly from MongoDB Atlas with filtering, search, and pagination
 * @access  Private
 */
const getInspections = asyncHandler(async (req, res) => {
  const query = inspectionQuerySchema.parse(req.query);
  const userId = req.user._id;

  const filter = {};
  if (req.user.role !== 'admin') {
    filter.userId = userId;
  }

  if (query.riskLevel && query.riskLevel !== 'All') {
    filter.riskLevel = query.riskLevel;
  }

  if (query.search) {
    filter.$or = [
      { summary: { $regex: query.search, $options: 'i' } },
      { 'violations.type': { $regex: query.search, $options: 'i' } },
      { 'violations.description': { $regex: query.search, $options: 'i' } },
    ];
  }

  if (query.dateFrom || query.dateTo) {
    filter.inspectionDate = {};
    if (query.dateFrom) filter.inspectionDate.$gte = new Date(query.dateFrom);
    if (query.dateTo) filter.inspectionDate.$lte = new Date(query.dateTo);
  }

  let sortOptions = { createdAt: -1 };
  if (query.sort === 'oldest') sortOptions = { createdAt: 1 };
  if (query.sort === 'score_asc') sortOptions = { overallScore: 1 };
  if (query.sort === 'score_desc') sortOptions = { overallScore: -1 };

  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 10;
  const skip = (page - 1) * limit;

  const totalDocs = await Inspection.countDocuments(filter);
  const inspections = await Inspection.find(filter)
    .sort(sortOptions)
    .skip(skip)
    .limit(limit);

  return ApiResponse.success(
    res,
    {
      inspections,
      pagination: {
        total: totalDocs,
        page,
        limit,
        totalPages: Math.ceil(totalDocs / limit) || 1,
      },
    },
    'Inspections retrieved from MongoDB Atlas successfully.'
  );
});

/**
 * @route   GET /api/inspections/:id
 * @desc    Get single inspection report by ID from MongoDB Atlas
 * @access  Private
 */
const getInspectionById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const inspection = await Inspection.findById(id);
  
  if (!inspection) {
    return ApiResponse.error(res, 'Inspection report not found in database.', 404);
  }

  return ApiResponse.success(res, inspection, 'Inspection report retrieved successfully.');
});

/**
 * @route   DELETE /api/inspections/:id
 * @desc    Delete inspection report from MongoDB Atlas
 * @access  Private
 */
const deleteInspection = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const inspection = await Inspection.findById(id);

  if (!inspection) {
    return ApiResponse.error(res, 'Inspection report not found in database.', 404);
  }

  if (req.user.role !== 'admin' && inspection.userId.toString() !== req.user._id.toString()) {
    return ApiResponse.error(res, 'Unauthorized to delete this inspection report.', 403);
  }

  await inspection.deleteOne();
  return ApiResponse.success(res, null, 'Inspection report deleted from MongoDB Atlas successfully.');
});

module.exports = {
  createInspection,
  getInspections,
  getInspectionById,
  deleteInspection,
};
