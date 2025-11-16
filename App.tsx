
import React, { useState, useCallback, useRef } from 'react';
import ControlsPanel from './components/ControlsPanel';
import Scene from './components/Scene';
import { Pose } from './types';
import { INITIAL_POSE } from './constants';
import { UploadIcon, DownloadIcon, ResetIcon, WireframeIcon, SkeletonIcon } from './components/Icons';

export default function App() {
  const [fbxUrl, setFbxUrl] = useState<string | null>(null);
  const [pose, setPose] = useState<Pose>(INITIAL_POSE);
  const [snapshotCallback, setSnapshotCallback] = useState<(() => void) | null>(null);
  const [isWireframe, setIsWireframe] = useState<boolean>(false);
  const [showSkeleton, setShowSkeleton] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setFbxUrl(url);
      setPose(INITIAL_POSE);
      setIsWireframe(false);
      setShowSkeleton(false);
    }
  };

  const handleResetPose = useCallback(() => {
    setPose(INITIAL_POSE);
  }, []);

  const handleTakeSnapshot = () => {
    if (snapshotCallback) {
      snapshotCallback();
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="relative h-screen w-screen bg-gray-800 flex flex-col overflow-hidden">
      <header className="bg-gray-900/80 backdrop-blur-sm text-white p-3 flex justify-between items-center z-20 border-b border-gray-700 shadow-lg">
        <h1 className="text-xl font-bold tracking-wider">FBX Poser</h1>
        <div className="flex items-center space-x-4">
          <button
            onClick={triggerFileSelect}
            className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-md text-sm font-medium transition-colors"
          >
            <UploadIcon className="w-5 h-5" />
            <span>Load FBX</span>
          </button>
          <input
            type="file"
            accept=".fbx"
            onChange={handleFileChange}
            ref={fileInputRef}
            className="hidden"
          />
          {fbxUrl && (
            <>
              <button
                onClick={() => setShowSkeleton(!showSkeleton)}
                title={showSkeleton ? 'Hide Rig' : 'Show Rig'}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  showSkeleton
                    ? 'bg-blue-600 hover:bg-blue-500'
                    : 'bg-gray-600 hover:bg-gray-500'
                }`}
              >
                <SkeletonIcon className="w-5 h-5" />
                <span>{showSkeleton ? 'Hide Rig' : 'Show Rig'}</span>
              </button>
              <button
                onClick={() => setIsWireframe(!isWireframe)}
                title={isWireframe ? 'Switch to Solid View' : 'Switch to Wireframe View'}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  isWireframe
                    ? 'bg-blue-600 hover:bg-blue-500'
                    : 'bg-gray-600 hover:bg-gray-500'
                }`}
              >
                <WireframeIcon className="w-5 h-5" />
                <span>{isWireframe ? 'Solid' : 'Wireframe'}</span>
              </button>
              <button
                onClick={handleResetPose}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-600 hover:bg-gray-500 rounded-md text-sm font-medium transition-colors"
              >
                <ResetIcon className="w-5 h-5" />
                <span>Reset Pose</span>
              </button>
              <button
                onClick={handleTakeSnapshot}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-500 rounded-md text-sm font-medium transition-colors"
              >
                <DownloadIcon className="w-5 h-5" />
                <span>Snapshot (PNG)</span>
              </button>
            </>
          )}
        </div>
      </header>
      
      <main className="flex-1 relative">
        <Scene fbxUrl={fbxUrl} pose={pose} setSnapshotCallback={setSnapshotCallback} isWireframe={isWireframe} showSkeleton={showSkeleton} />
        {fbxUrl ? (
          <ControlsPanel pose={pose} onPoseChange={setPose} />
        ) : (
          <div className="absolute inset-0 flex flex-col justify-center items-center bg-gray-800/50 z-10 pointer-events-none">
            <div className="text-center p-8 bg-gray-900 rounded-lg shadow-2xl">
                <UploadIcon className="w-16 h-16 mx-auto text-indigo-400 mb-4" />
                <h2 className="text-2xl font-bold mb-2">Welcome to FBX Poser</h2>
                <p className="text-gray-400 mb-6">Load a rigged humanoid FBX file to begin posing.</p>
                <button 
                  onClick={triggerFileSelect}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-md font-medium transition-colors pointer-events-auto"
                >
                  Select FBX File
                </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}