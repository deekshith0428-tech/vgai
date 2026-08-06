import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Printer,
  Trash2,
  ArrowLeft,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Sparkles,
  Building2,
  Wrench,
  ShieldAlert,
  FileCheck,
  Calendar,
  Layers,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../services/api';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { RadialSafetyGauge } from '../components/motion/RadialSafetyGauge';
import { DetectionOverlay } from '../components/motion/DetectionOverlay';
import { StaggerContainer, StaggerItem } from '../components/motion/StaggerReveal';
import { RiskPulse } from '../components/motion/RiskPulse';
import { SkeletonShimmer } from '../components/motion/SkeletonShimmer';
import { formatDate } from '../utils/formatDate';
import { PageTransition } from '../components/motion/PageTransition';

export const Results = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [inspection, setInspection] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeCategoryTab, setActiveCategoryTab] = useState('All');

  useEffect(() => {
    const fetchInspection = async () => {
      try {
        const res = await api.get(`/inspections/${id}`);
        if (res.success && res.data) {
          setInspection(res.data);
        }
      } catch (err) {
        toast.error('Failed to load civil engineering inspection record.');
      } finally {
        setLoading(false);
      }
    };
    fetchInspection();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this structural engineering report?')) return;
    try {
      await api.delete(`/inspections/${id}`);
      toast.success('Report deleted successfully.');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.message || 'Failed to delete report.');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto space-y-6">
        <SkeletonShimmer height="h-10" width="w-64" />
        <SkeletonShimmer height="h-96" width="w-full" />
      </div>
    );
  }

  if (!inspection) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-display text-ink-high">Engineering Report Not Found</h2>
        <Link to="/dashboard" className="text-cyan font-mono text-xs mt-4 inline-block hover:underline">
          Return to Control Center
        </Link>
      </div>
    );
  }

  const {
    overallScore = 75,
    structuralScore = 75,
    materialScore = 75,
    qualityScore = 75,
    safetyScore = 75,
    riskLevel = 'Moderate',
    confidence = 95,
    violations = [],
    recommendations = [],
    summary = '',
    engineeringReport = {},
    urgency = 'Medium Priority',
    recommendedInspectionInterval = '30 Days',
    imageUrl,
    inspectionDate,
  } = inspection;

  const categories = ['All', 'Structural', 'Quality', 'Material', 'Geometry', 'Safety'];

  const filteredViolations = activeCategoryTab === 'All'
    ? violations
    : violations.filter(v => v.category === activeCategoryTab);

  return (
    <PageTransition>
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Navigation & Export Action Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 no-print">
          <Link
            to="/dashboard"
            className="inline-flex items-center space-x-2 text-xs font-mono text-ink-mid hover:text-cyan transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </Link>

          <div className="flex items-center space-x-3">
            <button
              onClick={handlePrint}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-base-800 border border-base-700 font-mono text-xs text-ink-high hover:border-cyan/40 hover:text-cyan transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>Export Engineering PDF</span>
            </button>
            <button
              onClick={handleDelete}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-base-800 border border-base-700 font-mono text-xs text-danger hover:bg-danger/10 hover:border-danger/40 transition-all"
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete Report</span>
            </button>
          </div>
        </div>

        {/* Report Header Card */}
        <Card className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-cyan/30">
          <div className="space-y-2">
            <div className="flex items-center space-x-3">
              <RiskPulse level={riskLevel}>
                <Badge variant={riskLevel}>{riskLevel} Risk Condition</Badge>
              </RiskPulse>
              <span className="font-mono text-xs text-ink-mid">
                AI Vision Confidence: <span className="text-cyan font-bold">{confidence}%</span>
              </span>
            </div>
            <h1 className="font-display font-bold text-2xl md:text-3xl text-ink-high flex items-center space-x-3">
              <Building2 className="w-8 h-8 text-cyan shrink-0" />
              <span>Civil & Structural Engineering Inspection Report</span>
            </h1>
            <p className="font-mono text-xs text-ink-mid flex items-center">
              <Clock className="w-3.5 h-3.5 mr-1.5 text-cyan" />
              <span>Audited on {formatDate(inspectionDate)}</span>
            </p>
          </div>

          <div className="flex items-center space-x-6 shrink-0 bg-base-900/60 p-4 rounded-2xl border border-base-700">
            <RadialSafetyGauge score={overallScore} size={110} strokeWidth={10} label="Overall Score" />
          </div>
        </Card>

        {/* 5-Score Matrix Dashboard */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          <Card className="text-center p-4">
            <span className="font-mono text-[10px] text-ink-mid uppercase block mb-1">Overall Condition</span>
            <span className="font-display font-bold text-2xl text-cyan">{overallScore}</span>
            <span className="font-mono text-[10px] text-ink-low block mt-1">/ 100</span>
          </Card>
          <Card className="text-center p-4">
            <span className="font-mono text-[10px] text-ink-mid uppercase block mb-1">Structural Integrity</span>
            <span className={`font-display font-bold text-2xl ${structuralScore < 65 ? 'text-danger' : 'text-success'}`}>
              {structuralScore}
            </span>
            <span className="font-mono text-[10px] text-ink-low block mt-1">/ 100</span>
          </Card>
          <Card className="text-center p-4">
            <span className="font-mono text-[10px] text-ink-mid uppercase block mb-1">Material Quality</span>
            <span className={`font-display font-bold text-2xl ${materialScore < 65 ? 'text-amber' : 'text-cyan'}`}>
              {materialScore}
            </span>
            <span className="font-mono text-[10px] text-ink-low block mt-1">/ 100</span>
          </Card>
          <Card className="text-center p-4">
            <span className="font-mono text-[10px] text-ink-mid uppercase block mb-1">Construction Quality</span>
            <span className={`font-display font-bold text-2xl ${qualityScore < 65 ? 'text-amber' : 'text-cyan'}`}>
              {qualityScore}
            </span>
            <span className="font-mono text-[10px] text-ink-low block mt-1">/ 100</span>
          </Card>
          <Card className="text-center p-4 col-span-2 sm:col-span-1">
            <span className="font-mono text-[10px] text-ink-mid uppercase block mb-1">Site Safety</span>
            <span className={`font-display font-bold text-2xl ${safetyScore < 65 ? 'text-danger' : 'text-success'}`}>
              {safetyScore}
            </span>
            <span className="font-mono text-[10px] text-ink-low block mt-1">/ 100</span>
          </Card>
        </div>

        {/* Main Section: Bounding Box Overlay + Narrative Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between font-mono text-xs text-ink-mid">
              <span>VISUAL RETICLE DEFECT OVERLAY ({violations.length})</span>
              <span className="text-cyan">ACI / IS CIVIL STANDARDS</span>
            </div>

            <DetectionOverlay imageSrc={imageUrl} violations={violations} />
          </div>

          <div className="space-y-6">
            <Card className="space-y-4 border-cyan/20">
              <div className="flex items-center space-x-2 text-cyan font-mono text-xs">
                <Sparkles className="w-4 h-4" />
                <span>PROFESSIONAL SUMMARY</span>
              </div>
              <blockquote className="font-sans text-sm text-ink-high italic leading-relaxed border-l-2 border-cyan pl-4 py-1">
                "{summary}"
              </blockquote>
            </Card>

            <Card className="space-y-3">
              <span className="font-mono text-xs text-ink-mid uppercase tracking-wider block">
                Engineering Assessment Footer
              </span>
              <div className="space-y-2 font-mono text-xs">
                <div className="flex justify-between py-1 border-b border-base-700">
                  <span className="text-ink-mid">Estimated Urgency:</span>
                  <span className="text-danger font-bold">{urgency}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-base-700">
                  <span className="text-ink-mid">Inspection Interval:</span>
                  <span className="text-cyan font-bold">{recommendedInspectionInterval}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-ink-mid">AI Audit Model:</span>
                  <span className="text-ink-high">Gemini 1.5 Structural</span>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Detected Problems List with Category Filtering */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <h3 className="font-display font-semibold text-xl text-ink-high flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-amber" />
              <span>Detected Structural & Quality Defects ({violations.length})</span>
            </h3>

            {/* Category Filter Chips */}
            <div className="flex items-center space-x-1.5 overflow-x-auto pb-2 sm:pb-0">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategoryTab(cat)}
                  className={`px-3 py-1 rounded-lg font-mono text-xs transition-all whitespace-nowrap ${
                    activeCategoryTab === cat
                      ? 'bg-cyan text-base-950 font-bold shadow-cyan-glow'
                      : 'bg-base-900 border border-base-700 text-ink-mid hover:text-ink-high'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredViolations.length === 0 ? (
            <Card className="text-center py-8 text-success font-sans text-sm">
              <CheckCircle2 className="w-8 h-8 text-success mx-auto mb-2" />
              <span>
                {violations.length === 0
                  ? "No obvious structural or construction defects are visible in this image. However, visual inspection alone cannot guarantee structural safety. A physical engineering inspection is recommended for complete assessment."
                  : `No defects flagged under ${activeCategoryTab} category.`}
              </span>
            </Card>
          ) : (
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredViolations.map((v, idx) => (
                <StaggerItem key={idx}>
                  <Card className="space-y-3 border-base-700 hover:border-cyan/30">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="px-2 py-0.5 rounded bg-base-900 border border-cyan/40 font-mono text-[10px] text-cyan uppercase">
                          {v.category || 'Structural'}
                        </span>
                        <span className="font-display font-semibold text-base text-ink-high">{v.type}</span>
                      </div>
                      <Badge variant={v.severity}>{v.severity}</Badge>
                    </div>

                    <p className="font-sans text-xs text-ink-high leading-relaxed">
                      {v.description}
                    </p>

                    {v.possibleCause && (
                      <div className="p-2.5 rounded-lg bg-base-900/80 border border-base-700 font-sans text-xs space-y-1">
                        <span className="font-mono text-[10px] text-amber uppercase font-semibold block">
                          Possible Root Cause:
                        </span>
                        <p className="text-ink-mid text-[11px]">{v.possibleCause}</p>
                      </div>
                    )}

                    {v.recommendedFix && (
                      <div className="p-2.5 rounded-lg bg-cyan/5 border border-cyan/20 font-sans text-xs space-y-1">
                        <span className="font-mono text-[10px] text-cyan uppercase font-semibold block flex items-center gap-1">
                          <Wrench className="w-3 h-3" /> Recommended Engineering Fix:
                        </span>
                        <p className="text-ink-high text-[11px] font-medium">{v.recommendedFix}</p>
                      </div>
                    )}

                    <div className="flex items-center justify-between font-mono text-[11px] text-ink-low pt-2 border-t border-base-700">
                      <span>Detection Confidence:</span>
                      <span className="text-cyan font-semibold">{v.confidence}%</span>
                    </div>
                  </Card>
                </StaggerItem>
              ))}
            </StaggerContainer>
          )}
        </div>

        {/* Detailed Engineering Observations Breakdown */}
        {engineeringReport && Object.keys(engineeringReport).length > 0 && (
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-xl text-ink-high flex items-center space-x-2">
              <FileCheck className="w-5 h-5 text-cyan" />
              <span>Detailed Engineering Observations</span>
            </h3>

            <Card className="space-y-4 divide-y divide-base-700">
              {engineeringReport.overallCondition && (
                <div className="pt-3 first:pt-0">
                  <span className="font-mono text-xs text-cyan uppercase font-semibold block mb-1">
                    Overall Condition & Integrity
                  </span>
                  <p className="font-sans text-xs text-ink-high leading-relaxed">
                    {engineeringReport.overallCondition}
                  </p>
                </div>
              )}

              {engineeringReport.majorConcerns && (
                <div className="pt-3">
                  <span className="font-mono text-xs text-danger uppercase font-semibold block mb-1">
                    Major Critical Concerns
                  </span>
                  <p className="font-sans text-xs text-ink-high leading-relaxed">
                    {engineeringReport.majorConcerns}
                  </p>
                </div>
              )}

              {engineeringReport.structuralObservations && (
                <div className="pt-3">
                  <span className="font-mono text-xs text-ink-mid uppercase font-semibold block mb-1">
                    Structural Observations (Beams, Columns, Slabs, Foundation)
                  </span>
                  <p className="font-sans text-xs text-ink-high leading-relaxed">
                    {engineeringReport.structuralObservations}
                  </p>
                </div>
              )}

              {engineeringReport.materialObservations && (
                <div className="pt-3">
                  <span className="font-mono text-xs text-ink-mid uppercase font-semibold block mb-1">
                    Material Quality & Degradation (Concrete, Rebar, Corrosion, Water Damage)
                  </span>
                  <p className="font-sans text-xs text-ink-high leading-relaxed">
                    {engineeringReport.materialObservations}
                  </p>
                </div>
              )}

              {engineeringReport.constructionQualityObservations && (
                <div className="pt-3">
                  <span className="font-mono text-xs text-ink-mid uppercase font-semibold block mb-1">
                    Construction Workmanship (Honeycombing, Joints, Alignment, Plastering)
                  </span>
                  <p className="font-sans text-xs text-ink-high leading-relaxed">
                    {engineeringReport.constructionQualityObservations}
                  </p>
                </div>
              )}

              {engineeringReport.safetyObservations && (
                <div className="pt-3">
                  <span className="font-mono text-xs text-amber uppercase font-semibold block mb-1">
                    Site Safety & Environmental Hazards
                  </span>
                  <p className="font-sans text-xs text-ink-high leading-relaxed">
                    {engineeringReport.safetyObservations}
                  </p>
                </div>
              )}

              {engineeringReport.longTermRisks && (
                <div className="pt-3">
                  <span className="font-mono text-xs text-danger uppercase font-semibold block mb-1">
                    Long-Term Progression Risks
                  </span>
                  <p className="font-sans text-xs text-ink-high leading-relaxed">
                    {engineeringReport.longTermRisks}
                  </p>
                </div>
              )}
            </Card>
          </div>
        )}

        {/* Prioritized AI Recommendations */}
        <div className="space-y-4">
          <h3 className="font-display font-semibold text-xl text-ink-high flex items-center space-x-2">
            <CheckCircle2 className="w-5 h-5 text-cyan" />
            <span>Actionable Engineering Recommendations (By Priority)</span>
          </h3>

          <Card className="space-y-3">
            {recommendations.map((rec, idx) => (
              <div key={idx} className="flex items-start space-x-3 p-3 rounded-xl bg-base-900/60 border border-base-700">
                <span className="w-6 h-6 rounded-full bg-cyan/10 border border-cyan/30 text-cyan font-mono text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">
                  {idx + 1}
                </span>
                <p className="font-sans text-xs text-ink-high leading-relaxed">
                  {rec}
                </p>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </PageTransition>
  );
};
