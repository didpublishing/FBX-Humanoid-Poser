
import React, { Suspense, useCallback, useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, Grid } from '@react-three/drei';
import * as THREE from 'three';
import Model from './Model';
import { Pose } from '../types';

interface SceneProps {
  fbxUrl: string | null;
  pose: Pose;
  setSnapshotCallback: (callback: (() => void) | null) => void;
  isWireframe: boolean;
  showSkeleton: boolean;
}

const Snapshotter: React.FC<{ setCallback: (callback: (() => void) | null) => void }> = ({ setCallback }) => {
  const { gl, scene, camera } = useThree();

  const takeSnapshot = useCallback(() => {
    const link = document.createElement('a');
    link.setAttribute('download', 'pose_snapshot.png');

    // Temporarily set background to transparent
    const originalClearColor = new THREE.Color();
    gl.getClearColor(originalClearColor);
    const originalClearAlpha = gl.getClearAlpha();
    gl.setClearColor(0x000000, 0);

    // Render with transparent background
    gl.render(scene, camera);

    link.setAttribute('href', gl.domElement.toDataURL('image/png').replace('image/png', 'image/octet-stream'));
    link.click();

    // Restore original background
    gl.setClearColor(originalClearColor, originalClearAlpha);
  }, [gl, scene, camera]);

  useEffect(() => {
    setCallback(() => takeSnapshot);
    return () => setCallback(null);
  }, [setCallback, takeSnapshot]);

  return null;
};


const Scene: React.FC<SceneProps> = ({ fbxUrl, pose, setSnapshotCallback, isWireframe, showSkeleton }) => {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 1, 3], fov: 50 }}
      gl={{ preserveDrawingBuffer: true, alpha: true }}
      style={{ background: 'linear-gradient(to bottom, #1f2937, #111827)' }}
    >
      <ambientLight intensity={1.5} />
      <directionalLight 
        position={[5, 5, 5]} 
        intensity={2.5} 
        castShadow 
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <directionalLight position={[-5, 5, -5]} intensity={1} />
      
      <Suspense fallback={null}>
        {fbxUrl && <Model url={fbxUrl} pose={pose} isWireframe={isWireframe} showSkeleton={showSkeleton} />}
      </Suspense>
      
      <Grid 
        position={[0, -0.9, 0]}
        args={[20, 20]} 
        cellSize={0.2} 
        cellThickness={1} 
        sectionSize={1} 
        sectionThickness={1.5} 
        fadeDistance={25}
        infiniteGrid
        cellColor={new THREE.Color(0x444444)}
        sectionColor={new THREE.Color(0x0077ff)}
      />
      
      <OrbitControls 
        makeDefault 
        minDistance={1} 
        maxDistance={10} 
        target={[0, 1, 0]}
      />
      <Snapshotter setCallback={setSnapshotCallback} />
    </Canvas>
  );
};

export default Scene;