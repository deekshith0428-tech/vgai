import React, { useEffect, useState } from 'react';
import { ShieldAlert, Users, Eye, BarChart3, TrendingUp, AlertTriangle } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';
import { api } from '../services/api';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { AnimatedCounter } from '../components/motion/AnimatedCounter';
import { SkeletonShimmer } from '../components/motion/SkeletonShimmer';
import { formatDate } from '../utils/formatDate';
import { PageTransition } from '../components/motion/PageTransition';

export const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const [statsRes, usersRes, analyticsRes] = await Promise.all([
          api.get('/admin/stats'),
          api.get('/admin/users'),
          api.get('/admin/analytics'),
        ]);

        if (statsRes.success) setStats(statsRes.data);
        if (usersRes.success) setUsers(usersRes.data);
        if (analyticsRes.success) setAnalytics(analyticsRes.data);
      } catch (err) {
        console.error('Failed to load admin analytics:', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchAdminData();
  }, []);

  if (loading) {
    return (
      <div className="space-y-8 max-w-6xl mx-auto">
        <SkeletonShimmer height="h-12" width="w-64" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <SkeletonShimmer height="h-32" />
          <SkeletonShimmer height="h-32" />
          <SkeletonShimmer height="h-32" />
          <SkeletonShimmer height="h-32" />
        </div>
      </div>
    );
  }

  const violationsData = analytics?.violationsByType || [];
  const riskPieData = analytics?.riskDistribution || [];
  const trendData = analytics?.monthlyTrend || [];

  return (
    <PageTransition>
      <div className="space-y-8 max-w-6xl mx-auto">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-danger/10 border border-danger/40 flex items-center justify-center text-danger">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-display font-bold text-3xl text-ink-high tracking-tight">
              EHS Admin Operations Console
            </h1>
            <p className="font-sans text-xs text-ink-mid mt-0.5">
              Organization-wide safety compliance analytics & user management
            </p>
          </div>
        </div>

        {/* Top 4 Admin Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card hoverGlow>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-ink-mid uppercase">Registered Users</span>
              <Users className="w-4 h-4 text-cyan" />
            </div>
            <div className="mt-3 text-3xl font-display font-bold text-ink-high">
              <AnimatedCounter value={stats?.totalUsers || 0} />
            </div>
          </Card>

          <Card hoverGlow>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-ink-mid uppercase">Platform Audits</span>
              <Eye className="w-4 h-4 text-cyan" />
            </div>
            <div className="mt-3 text-3xl font-display font-bold text-ink-high">
              <AnimatedCounter value={stats?.totalInspections || 0} />
            </div>
          </Card>

          <Card hoverGlow>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-ink-mid uppercase">Avg Org Safety Score</span>
              <TrendingUp className="w-4 h-4 text-success" />
            </div>
            <div className="mt-3 text-3xl font-display font-bold text-success">
              <AnimatedCounter value={stats?.avgSafetyScore || 85} suffix="/100" />
            </div>
          </Card>

          <Card hoverGlow>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-ink-mid uppercase">Critical Hazards</span>
              <AlertTriangle className="w-4 h-4 text-danger" />
            </div>
            <div className="mt-3 text-3xl font-display font-bold text-danger">
              <AnimatedCounter value={stats?.criticalAlertsTotal || 0} />
            </div>
          </Card>
        </div>

        {/* Charts Section: Violations Bar Chart + Risk Donut Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Bar Chart: Violations by Category */}
          <Card className="lg:col-span-2 space-y-4">
            <h3 className="font-display font-semibold text-lg text-ink-high">
              Violations Frequency by Category
            </h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={violationsData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                  <XAxis dataKey="type" tick={{ fill: '#9AA5B8', fontSize: 11 }} angle={-15} textAnchor="end" />
                  <YAxis tick={{ fill: '#9AA5B8', fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#111624', borderColor: '#1A2032', color: '#F5F7FA' }}
                  />
                  <Bar dataKey="count" fill="#00E5FF" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Donut Chart: Risk Distribution */}
          <Card className="space-y-4">
            <h3 className="font-display font-semibold text-lg text-ink-high">Risk Distribution</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={riskPieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {riskPieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#111624', borderColor: '#1A2032', color: '#F5F7FA' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Trend Line Chart */}
        <Card className="space-y-4">
          <h3 className="font-display font-semibold text-lg text-ink-high">
            Inspections Volume & Safety Score Trend
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <XAxis dataKey="month" tick={{ fill: '#9AA5B8', fontSize: 11 }} />
                <YAxis tick={{ fill: '#9AA5B8', fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#111624', borderColor: '#1A2032', color: '#F5F7FA' }}
                />
                <Line type="monotone" dataKey="inspections" stroke="#00E5FF" strokeWidth={3} />
                <Line type="monotone" dataKey="avgScore" stroke="#00D68F" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Registered Users Table */}
        <Card className="space-y-4">
          <h3 className="font-display font-semibold text-lg text-ink-high">
            User Accounts Management ({users.length})
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left font-sans text-xs">
              <thead>
                <tr className="border-b border-base-700 font-mono text-ink-mid text-[11px] uppercase">
                  <th className="pb-3">User Name</th>
                  <th className="pb-3">Email Address</th>
                  <th className="pb-3">System Role</th>
                  <th className="pb-3">Joined Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-base-700/60 text-ink-high">
                {users.map((u) => (
                  <tr key={u._id || u.id} className="hover:bg-base-900/60 transition-colors">
                    <td className="py-3 font-semibold">{u.name}</td>
                    <td className="py-3 font-mono text-ink-mid">{u.email}</td>
                    <td className="py-3">
                      <Badge variant={u.role === 'admin' ? 'High' : 'info'}>{u.role}</Badge>
                    </td>
                    <td className="py-3 font-mono text-ink-mid">{formatDate(u.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </PageTransition>
  );
};
