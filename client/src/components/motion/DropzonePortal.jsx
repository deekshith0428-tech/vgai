import React from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const DropzonePortal = ({ onFileSelected, isAnalyzing = false }) => {
  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp'],
    },
    maxSize: 10 * 1024 * 1024, // 10MB
    multiple: false,
    disabled: isAnalyzing,
    onDropAccepted: (files) => {
      if (files.length > 0) {
        onFileSelected(files[0]);
      }
    },
  });

  return (
    <div
      {...getRootProps()}
      className={`relative w-full p-10 rounded-2xl cursor-pointer transition-all duration-300 text-center overflow-hidden border-2 border-dashed ${
        isDragActive
          ? 'border-cyan bg-cyan/10 shadow-cyan-glow scale-[1.01]'
          : isDragReject
          ? 'border-danger bg-danger/10 shadow-danger-glow'
          : 'border-base-700 bg-base-800/40 hover:border-cyan/50 hover:bg-base-800/80'
      }`}
    >
      <input {...getInputProps()} />

      {/* Cyber Corner HUD Reticles */}
      <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-cyan/60" />
      <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-cyan/60" />
      <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-cyan/60" />
      <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-cyan/60" />

      <motion.div
        animate={{ y: isDragActive ? -5 : 0 }}
        className="flex flex-col items-center justify-center space-y-4 z-10 relative"
      >
        <div className="w-16 h-16 rounded-full bg-cyan/10 border border-cyan/30 flex items-center justify-center text-cyan shadow-cyan-glow">
          {isDragReject ? (
            <AlertCircle className="w-8 h-8 text-danger" />
          ) : (
            <UploadCloud className="w-8 h-8 text-cyan animate-pulse" />
          )}
        </div>

        <div>
          <h3 className="font-display font-semibold text-lg text-ink-high">
            {isDragActive
              ? 'Release Workplace Image to Analyze'
              : 'Drag & Drop Workplace Photo Here'}
          </h3>
          <p className="font-sans text-xs text-ink-mid mt-1">
            Supports JPEG, PNG, WebP up to 10MB (Auto-downscaled to 1600px)
          </p>
        </div>

        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-base-700/60 border border-base-600 font-mono text-xs text-cyan">
          <ImageIcon className="w-3.5 h-3.5" />
          <span>Select File from Machine</span>
        </div>
      </motion.div>
    </div>
  );
};
