import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Eye,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  Calendar,
  Building2,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../services/api';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { StaggerContainer, StaggerItem } from '../components/motion/StaggerReveal';
import { SkeletonShimmer } from '../components/motion/SkeletonShimmer';
import { formatDate } from '../utils/formatDate';
import { PageTransition } from '../components/motion/PageTransition';

export const History = () => {
  const navigate = useNavigate();

  const [inspections, setInspections] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [riskLevel, setRiskLevel] = useState('All');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);

  const fetchInspections = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams({
        page: page.toString(),
        limit: '10',
        sort,
      });

      if (search.trim()) queryParams.append('search', search.trim());
      if (riskLevel !== 'All') queryParams.append('riskLevel', riskLevel);

      const res = await api.get(`/inspections?${queryParams.toString()}`);
      if (res.success && res.data) {
        setInspections(res.data.inspections || []);
        if (res.data.pagination) setPagination(res.data.pagination);
      }
    } catch (err) {
      toast.error('Failed to load structural audit history.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInspections();
  }, [search, riskLevel, sort, page]);

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Delete this structural inspection report?')) return;
    try {
      await api.delete(`/inspections/${id}`);
      toast.success('Inspection record deleted.');
      fetchInspections();
    } catch (err) {
      toast.error('Failed to delete record.');
    }
  };

  return (
    <PageTransition>
      <div className="space-y-8 max-w-6xl mx-auto">
        <div>
          <h1 className="font-display font-bold text-3xl text-ink-high tracking-tight flex items-center space-x-3">
            <Building2 className="w-8 h-8 text-cyan" />
            <span>Structural Audit History & Logs</span>
          </h1>
          <p className="font-sans text-xs text-ink-mid mt-1">
            Searchable repository of all civil, structural, and construction quality visual AI assessments
          </p>
        </div>

        <Card className="space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 transform -translate-y-1/2 text-ink-mid" />
              <input
                type="text"
                placeholder="Search cracks, spalling, defects..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="w-full bg-base-900 border border-base-700 text-ink-high placeholder-ink-low text-xs rounded-xl pl-9 pr-4 py-2.5 focus:border-cyan focus:outline-none"
              />
            </div>

            <div className="flex items-center space-x-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
              <span className="font-mono text-xs text-ink-mid mr-1 hidden sm:inline">Risk Tier:</span>
              {['All', 'Excellent', 'Good', 'Moderate', 'Poor', 'Critical'].map((level) => (
                <button
                  key={level}
                  onClick={() => {
                    setRiskLevel(level);
                    setPage(1);
                  }}
                  className={`px-3 py-1 rounded-lg font-mono text-xs transition-all whitespace-nowrap ${
                    riskLevel === level
                      ? 'bg-cyan text-base-950 font-bold shadow-cyan-glow'
                      : 'bg-base-900 border border-base-700 text-ink-mid hover:text-ink-high'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-2 shrink-0">
              <ArrowUpDown className="w-4 h-4 text-ink-mid" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="bg-base-900 border border-base-700 text-ink-high font-mono text-xs rounded-xl px-3 py-2 focus:border-cyan focus:outline-none"
              >
                <option value="newest">Newest Audits First</option>
                <option value="oldest">Oldest First</option>
                <option value="score_desc">Highest Overall Score</option>
                <option value="score_asc">Lowest Overall Score</option>
              </select>
            </div>
          </div>
        </Card>

        {loading ? (
          <div className="space-y-3">
            <SkeletonShimmer height="h-16" width="w-full" />
            <SkeletonShimmer height="h-16" width="w-full" />
            <SkeletonShimmer height="h-16" width="w-full" />
          </div>
        ) : inspections.length === 0 ? (
          <Card className="text-center py-16 space-y-3">
            <Building2 className="w-10 h-10 text-ink-mid mx-auto" />
            <h3 className="font-display font-semibold text-lg text-ink-high">No Structural Reports Found</h3>
            <p className="font-sans text-xs text-ink-mid">
              Try adjusting your search criteria or upload a new construction image.
            </p>
          </Card>
        ) : (
          <StaggerContainer className="space-y-3">
            {inspections.map((item) => (
              <StaggerItem key={item._id || item.id}>
                <div
                  onClick={() => navigate(`/results/${item._id || item.id}`)}
                  className="sentinel-glass p-5 rounded-2xl border border-base-700 hover:border-cyan/40 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer group"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 rounded-xl bg-base-900 border border-base-700 overflow-hidden shrink-0">
                      <img
                        src={item.imageUrl}
                        alt="Inspection Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="space-y-1">
                      <p className="font-sans text-sm font-semibold text-ink-high group-hover:text-cyan transition-colors line-clamp-1">
                        {item.summary || 'Civil & Structural Inspection Audit'}
                      </p>
                      <p className="font-mono text-xs text-ink-mid flex items-center">
                        <Calendar className="w-3.5 h-3.5 mr-1 text-cyan" />
                        <span>{formatDate(item.createdAt || item.inspectionDate)}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end space-x-6 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-base-700">
                    <div className="text-left md:text-right font-mono">
                      <span className="block text-xs font-bold text-ink-high">
                        {item.overallScore || item.safetyScore} / 100
                      </span>
                      <span className="block text-[10px] text-ink-mid">Overall Score</span>
                    </div>

                    <Badge variant={item.riskLevel}>{item.riskLevel}</Badge>

                    <button
                      onClick={(e) => handleDelete(item._id || item.id, e)}
                      title="Delete Record"
                      className="p-2 rounded-lg text-ink-mid hover:text-danger hover:bg-danger/10 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}

        {pagination.totalPages > 1 && (
          <div className="flex items-center justify-between pt-4 border-t border-base-700 font-mono text-xs">
            <span className="text-ink-mid">
              Page {pagination.page} of {pagination.totalPages} ({pagination.total} Total)
            </span>
            <div className="flex items-center space-x-2">
              <button
                disabled={page <= 1}
                onClick={() => setPage(page - 1)}
                className="p-2 rounded-lg bg-base-800 border border-base-700 disabled:opacity-40 text-ink-high hover:border-cyan"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                disabled={page >= pagination.totalPages}
                onClick={() => setPage(page + 1)}
                className="p-2 rounded-lg bg-base-800 border border-base-700 disabled:opacity-40 text-ink-high hover:border-cyan"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
};
