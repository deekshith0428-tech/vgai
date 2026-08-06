import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Eye,
  Activity,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  UploadCloud,
  ChevronRight,
  Building2,
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';
import { api } from '../services/api';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { RadialSafetyGauge } from '../components/motion/RadialSafetyGauge';
import { AnimatedCounter } from '../components/motion/AnimatedCounter';
import { StaggerContainer, StaggerItem } from '../components/motion/StaggerReveal';
import { DashboardCardSkeleton, SkeletonShimmer } from '../components/motion/SkeletonShimmer';
import { RiskPulse } from '../components/motion/RiskPulse';
import { formatDate } from '../utils/formatDate';
import { PageTransition } from '../components/motion/PageTransition';

export const Dashboard = () => {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await api.get('/dashboard/summary');
        if (res.success && res.data) {
          setData(res.data);
        }
      } catch (err) {
        console.error('Failed to fetch dashboard summary:', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();
  }, []);

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <DashboardCardSkeleton />
          <DashboardCardSkeleton />
          <DashboardCardSkeleton />
          <DashboardCardSkeleton />
        </div>
        <SkeletonShimmer height="h-64" width="w-full" />
      </div>
    );
  }

  const stats = data?.stats || {};
  const recent = data?.recentActivity || [];

  return (
    <PageTransition>
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-3xl text-ink-high tracking-tight flex items-center space-x-3">
              <Building2 className="w-8 h-8 text-cyan" />
              <span>Civil & Structural Inspection Console</span>
            </h1>
            <p className="font-sans text-xs text-ink-mid mt-1">
              Real-time visual telemetry, concrete/steel defect analysis, & structural hazard statistics
            </p>
          </div>
          <Link
            to="/inspection"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-cyan text-base-950 font-display font-semibold text-sm shadow-cyan-glow hover:bg-cyan/90 transition-all"
          >
            <Eye className="w-4 h-4" />
            <span>New Structural Audit</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card hoverGlow>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-ink-mid uppercase tracking-wider">
                Total Audits Executed
              </span>
              <div className="w-8 h-8 rounded-lg bg-cyan/10 border border-cyan/30 flex items-center justify-center text-cyan">
                <Eye className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="text-3xl font-display font-bold text-ink-high">
                <AnimatedCounter value={stats.totalInspections?.value || 0} />
              </span>
              <span className="font-mono text-xs text-success flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" />
                {stats.totalInspections?.change || '+0%'}
              </span>
            </div>
            <div className="h-10 mt-3 -mx-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={(stats.totalInspections?.sparkline || []).map((v, i) => ({ v }))}>
                  <Area type="monotone" dataKey="v" stroke="#00E5FF" fill="rgba(0,229,255,0.15)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card hoverGlow>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-ink-mid uppercase tracking-wider">
                Today's Audits
              </span>
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                <Activity className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="text-3xl font-display font-bold text-ink-high">
                <AnimatedCounter value={stats.todayInspections?.value || 0} />
              </span>
              <span className="font-mono text-xs text-success flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" />
                {stats.todayInspections?.change || '+0%'}
              </span>
            </div>
            <div className="h-10 mt-3 -mx-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={(stats.todayInspections?.sparkline || []).map((v, i) => ({ v }))}>
                  <Area type="monotone" dataKey="v" stroke="#818CF8" fill="rgba(129,140,248,0.15)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card hoverGlow>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-ink-mid uppercase tracking-wider">
                Avg Structural Score
              </span>
              <div className="w-8 h-8 rounded-lg bg-success/10 border border-success/30 flex items-center justify-center text-success">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <div>
                <span className="text-3xl font-display font-bold text-ink-high">
                  <AnimatedCounter value={stats.avgOverallScore?.value || 82} suffix="/100" />
                </span>
                <p className="font-mono text-[10px] text-ink-mid mt-1">Design Target: &gt;75</p>
              </div>
              <RadialSafetyGauge score={stats.avgOverallScore?.value || 82} size={64} strokeWidth={6} label="" />
            </div>
          </Card>

          <Card hoverGlow>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-ink-mid uppercase tracking-wider">
                Critical Hazards
              </span>
              <RiskPulse level="Critical">
                <div className="w-8 h-8 rounded-lg bg-danger/10 border border-danger/40 flex items-center justify-center text-danger">
                  <AlertTriangle className="w-4 h-4" />
                </div>
              </RiskPulse>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="text-3xl font-display font-bold text-danger">
                <AnimatedCounter value={stats.criticalAlerts?.value || 0} />
              </span>
              <span className="font-mono text-xs text-danger flex items-center">
                Urgent Action
              </span>
            </div>
            <div className="h-10 mt-3 -mx-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={(stats.criticalAlerts?.sparkline || []).map((v, i) => ({ v }))}>
                  <Area type="monotone" dataKey="v" stroke="#FF3B5C" fill="rgba(255,59,92,0.15)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-1 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center space-x-2 text-cyan font-mono text-xs mb-2">
                <UploadCloud className="w-4 h-4" />
                <span>STRUCTURAL AUDIT PORTAL</span>
              </div>
              <h3 className="font-display font-semibold text-xl text-ink-high">Analyze Construction Image</h3>
              <p className="font-sans text-xs text-ink-mid mt-1">
                Upload photos of beams, columns, slabs, walls, or bridges to run Gemini Civil Engineering inspection.
              </p>
            </div>

            <div
              onClick={() => navigate('/inspection')}
              className="p-8 rounded-xl border-2 border-dashed border-cyan/40 bg-cyan/5 hover:bg-cyan/10 hover:border-cyan transition-all text-center cursor-pointer group"
            >
              <Eye className="w-10 h-10 text-cyan mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <span className="font-display font-semibold text-sm text-ink-high block">
                Open Engineering Portal
              </span>
              <span className="font-mono text-[10px] text-ink-mid mt-1 block">
                Supports JPG, PNG up to 10MB
              </span>
            </div>
          </Card>

          <Card className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between border-b border-base-700 pb-4">
              <div>
                <h3 className="font-display font-semibold text-xl text-ink-high">Recent Structural Audits</h3>
                <p className="font-sans text-xs text-ink-mid">Latest AI civil engineering reports</p>
              </div>
              <Link
                to="/history"
                className="font-mono text-xs text-cyan hover:underline flex items-center"
              >
                <span>View Full Audit Logs</span>
                <ChevronRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </div>

            {recent.length === 0 ? (
              <div className="py-12 text-center text-ink-mid font-sans text-xs">
                No inspections recorded yet. Upload a construction image to begin.
              </div>
            ) : (
              <StaggerContainer className="space-y-3">
                {recent.map((item) => (
                  <StaggerItem key={item._id || item.id}>
                    <div
                      onClick={() => navigate(`/results/${item._id || item.id}`)}
                      className="p-4 rounded-xl bg-base-900/60 border border-base-700 hover:border-cyan/40 transition-all flex items-center justify-between cursor-pointer group"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-lg bg-base-800 border border-base-700 overflow-hidden shrink-0">
                          {item.imageUrl ? (
                            <img src={item.imageUrl} alt="Inspection" className="w-full h-full object-cover" />
                          ) : (
                            <Eye className="w-6 h-6 text-cyan m-auto mt-3" />
                          )}
                        </div>
                        <div>
                          <p className="font-sans text-sm font-semibold text-ink-high line-clamp-1 group-hover:text-cyan transition-colors">
                            {item.summary || 'Civil & Structural Audit'}
                          </p>
                          <p className="font-mono text-[10px] text-ink-mid mt-0.5">
                            {formatDate(item.createdAt || item.inspectionDate)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4 shrink-0">
                        <div className="text-right hidden sm:block font-mono">
                          <span className="block text-xs font-bold text-ink-high">
                            {item.overallScore || item.safetyScore}/100
                          </span>
                          <span className="block text-[10px] text-ink-mid">Score</span>
                        </div>
                        <Badge variant={item.riskLevel}>{item.riskLevel}</Badge>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}
          </Card>
        </div>
      </div>
    </PageTransition>
  );
};
