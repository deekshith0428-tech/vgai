import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, RefreshCw, Cpu, Building2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../services/api';
import { compressImage } from '../utils/imageCompress';
import { DropzonePortal } from '../components/motion/DropzonePortal';
import { ScanlineReveal } from '../components/motion/ScanlineReveal';
import { MagneticButton } from '../components/motion/MagneticButton';
import { Card } from '../components/ui/Card';
import { PageTransition } from '../components/motion/PageTransition';

export const Inspection = () => {
  const navigate = useNavigate();

  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileSelected = async (file) => {
    try {
      const compressedDataUri = await compressImage(file, 1600, 1600, 0.8);
      setSelectedFile(file);
      setImagePreview(compressedDataUri);
      toast.success('Construction photograph optimized for Gemini Structural AI analysis (1600px max).');
    } catch (err) {
      console.error('Image compression error:', err);
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
      setSelectedFile(file);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setImagePreview(null);
    setIsAnalyzing(false);
  };

  const handleRunInspection = async () => {
    if (!imagePreview) {
      toast.error('Please select or drag a construction photo to analyze.');
      return;
    }

    setIsAnalyzing(true);

    try {
      const res = await api.post('/inspections', {
        imageUrl: imagePreview,
      });

      if (res.success && res.data) {
        toast.success('Civil & Structural Engineering Inspection Report generated!');
        const inspectionId = res.data._id || res.data.id;
        setTimeout(() => {
          navigate(`/results/${inspectionId}`);
        }, 800);
      }
    } catch (err) {
      toast.error(err.message || 'Structural inspection failed. Please try again.');
      setIsAnalyzing(false);
    }
  };

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="font-display font-bold text-3xl text-ink-high tracking-tight flex items-center space-x-3">
            <Building2 className="w-8 h-8 text-cyan" />
            <span>New Civil & Structural Engineering Audit</span>
          </h1>
          <p className="font-sans text-xs text-ink-mid mt-1">
            Analyze structural integrity, material defects, construction quality, geometry, and safety hazards using Google Gemini Vision AI
          </p>
        </div>

        {!imagePreview ? (
          <DropzonePortal onFileSelected={handleFileSelected} isAnalyzing={isAnalyzing} />
        ) : (
          <Card className="space-y-6">
            <div className="flex items-center justify-between border-b border-base-700 pb-4">
              <div className="flex items-center space-x-2 font-mono text-xs text-cyan">
                <Cpu className="w-4 h-4 animate-spin" />
                <span>READY FOR STRUCTURAL AUDIT TELEMETRY</span>
              </div>

              {!isAnalyzing && (
                <button
                  onClick={handleReset}
                  className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-base-800 border border-base-700 text-xs font-mono text-ink-mid hover:text-danger hover:border-danger/40 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Replace Photo</span>
                </button>
              )}
            </div>

            <ScanlineReveal imagePreview={imagePreview} isAnalyzing={isAnalyzing} />

            <div className="flex items-center justify-between pt-2">
              <div className="font-mono text-xs text-ink-mid hidden sm:block">
                <span>ENGINEERING MODEL: GEMINI-1.5-FLASH</span>
                <span className="mx-2">•</span>
                <span>AUDIT FOCUS: STRUCTURAL + MATERIAL + SAFETY</span>
              </div>

              <div className="flex items-center space-x-4 ml-auto">
                {!isAnalyzing && (
                  <button
                    onClick={handleReset}
                    className="px-4 py-2.5 rounded-xl font-mono text-xs text-ink-mid hover:text-ink-high"
                  >
                    Cancel
                  </button>
                )}
                <MagneticButton
                  onClick={handleRunInspection}
                  disabled={isAnalyzing}
                  variant="primary"
                  className="px-8 py-3"
                >
                  <Eye className="w-4 h-4" />
                  <span>{isAnalyzing ? 'Analyzing Structure...' : 'Execute Civil Audit'}</span>
                </MagneticButton>
              </div>
            </div>
          </Card>
        )}
      </div>
    </PageTransition>
  );
};
