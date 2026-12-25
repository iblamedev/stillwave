import React, { useRef } from 'react';
import { Search, FolderPlus, Upload, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onImportFiles: (files: FileList) => void;
  onImportFolder: (files: FileList) => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  onImportFiles,
  onImportFolder,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const folderInputRef = useRef<HTMLInputElement | null>(null);

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onImportFiles(e.target.files);
    }
  };

  const handleFolder = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onImportFolder(e.target.files);
    }
  };

  return (
    <header className="h-16 px-4 sm:px-8 border-b border-white/5 flex items-center justify-between gap-4 bg-[#0a0a0f]/80 backdrop-blur-xl sticky top-0 z-30 select-none">
      {/* Hidden file inputs */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFiles}
        multiple
        accept="audio/*"
        className="hidden"
      />
      <input
        type="file"
        ref={folderInputRef}
        onChange={handleFolder}
        // @ts-expect-error webkitdirectory is standard in browsers
        webkitdirectory="true"
        directory="true"
        multiple
        className="hidden"
      />

      {/* Search Input - Apple Music glass pill design */}
      <div className="relative flex-1 max-w-md">
        <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search songs, artists, albums..."
          className="w-full bg-white/5 hover:bg-white/10 focus:bg-white/10 text-white placeholder-white/30 text-xs sm:text-sm pl-10 pr-4 py-2 rounded-2xl border border-white/5 focus:border-rose-500/40 outline-none transition-all duration-200"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Offline Security Status Pill */}
        <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-400/10 border border-emerald-400/20 text-emerald-400 text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Offline Ready</span>
        </div>

        {/* Import Files Button */}
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/10 transition-all desktop-hover-glow"
          title="Import single or multiple audio tracks"
        >
          <Upload className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Add Files</span>
        </button>

        {/* Import Entire Music Folder Button */}
        <button
          onClick={() => folderInputRef.current?.click()}
          className="flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white shadow-md shadow-rose-500/20 transition-all btn-vfx-scale"
          title="Import entire local music directory recursively"
        >
          <FolderPlus className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Import Folder</span>
        </button>
      </div>
    </header>
  );
};

