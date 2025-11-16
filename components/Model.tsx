
import React, { useMemo, useEffect, useRef } from 'react';
import { useLoader, useFrame } from '@react-three/fiber';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import * as THREE from 'three';
import { Pose, Vector3, BoneMapping } from '../types';
import { MIXAMO_BONE_MAPPING, BONE_NAME_PATTERNS } from '../constants';

interface ModelProps {
  url: string;
  pose: Pose;
  isWireframe: boolean;
  showSkeleton: boolean;
}

/**
 * Scans the bone names of a loaded model and creates a mapping from the app's
 * UI joint names to the actual bone names in the model.
 * @param allBoneNames - An array of all bone names from the loaded model.
 * @returns A BoneMapping object that connects UI names to model bone names.
 */
const createDynamicBoneMapping = (allBoneNames: string[]): BoneMapping => {
    const dynamicMapping: BoneMapping = {};
    const availableBones = new Set(allBoneNames);
    const lowerCaseBoneNames = allBoneNames.map(name => ({ name, lower: name.toLowerCase().replace(/[-_.\s]/g, '') }));

    Object.entries(BONE_NAME_PATTERNS).forEach(([uiName, patterns]) => {
        // Priority 1: Check for a direct Mixamo match from the constants.
        const mixamoName = MIXAMO_BONE_MAPPING[uiName];
        if (mixamoName && availableBones.has(mixamoName)) {
            dynamicMapping[uiName] = mixamoName;
            return;
        }

        // Priority 2: Search using patterns for non-Mixamo rigs.
        for (const pattern of patterns) {
            const lowerPattern = pattern.toLowerCase();
            // Find a bone that ends with the pattern to avoid mismatches (e.g., 'LeftArm' matching 'LeftForeArm')
            const foundBone = lowerCaseBoneNames.find(b => b.lower.endsWith(lowerPattern));
            if (foundBone) {
                dynamicMapping[uiName] = foundBone.name;
                return; // Found a match, so skip to the next UI name
            }
        }
    });

    console.log("Generated Bone Mapping:", dynamicMapping);
    return dynamicMapping;
};


const Model: React.FC<ModelProps> = ({ url, pose, isWireframe, showSkeleton }) => {
  const group = useRef<THREE.Group>(null);
  const model = useLoader(FBXLoader, url);

  const { bones, dynamicBoneMapping, skeletonHelper } = useMemo(() => {
    const boneMap: { [key: string]: THREE.Bone } = {};
    const boneList: THREE.Bone[] = [];
    let helper: THREE.SkeletonHelper | null = null;
    if (model) {
      model.traverse((object) => {
        if ((object as THREE.Bone).isBone) {
          const bone = object as THREE.Bone;
          boneMap[bone.name] = bone;
          boneList.push(bone);
        }
      });
      helper = new THREE.SkeletonHelper(model);
    }
    const allBoneNames = boneList.map(b => b.name);
    const newMapping = createDynamicBoneMapping(allBoneNames);
    return { bones: boneMap, dynamicBoneMapping: newMapping, skeletonHelper: helper };
  }, [model]);

  useEffect(() => {
    if (!model) return;
    // Center and scale model
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    
    const scale = 1.8 / size.y; // Scale to be ~1.8 units tall
    model.scale.set(scale, scale, scale);
    model.position.sub(center.multiplyScalar(scale));
    
    // Add a basic material if none exists
    model.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
            const currentMaterial = (child as THREE.Mesh).material;
            if (!currentMaterial) {
                (child as THREE.Mesh).material = new THREE.MeshStandardMaterial({ color: 0xcccccc });
            } else if (Array.isArray(currentMaterial)) {
                 (child as THREE.Mesh).material = currentMaterial.map(m => m ?? new THREE.MeshStandardMaterial({ color: 0xcccccc }));
            }
        }
    });

  }, [model]);

  useEffect(() => {
    if (!model) return;
    
    model.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        
        materials.forEach(material => {
            if (material instanceof THREE.MeshStandardMaterial) {
                material.wireframe = isWireframe;
            }
        });
      }
    });

  }, [model, isWireframe]);

  useFrame(() => {
    Object.entries(pose).forEach(([jointName, rotation]) => {
      const boneName = dynamicBoneMapping[jointName];
      if (boneName && bones[boneName]) {
        const bone = bones[boneName];

        // Store the bone's initial quaternion from the model file if we haven't already
        if (!bone.userData.initialQuaternion) {
          bone.userData.initialQuaternion = bone.quaternion.clone();
        }

        const initialQuaternion = bone.userData.initialQuaternion as THREE.Quaternion;

        // Create a new quaternion representing the rotation from the sliders
        const euler = new THREE.Euler(
          THREE.MathUtils.degToRad((rotation as Vector3).x),
          THREE.MathUtils.degToRad((rotation as Vector3).y),
          THREE.MathUtils.degToRad((rotation as Vector3).z),
          'XYZ' // Explicitly set Euler order for consistency
        );
        const poseQuaternion = new THREE.Quaternion().setFromEuler(euler);

        // Combine the initial quaternion with the pose quaternion.
        // The order is important: initial * pose applies the pose rotation
        // relative to the bone's initial orientation.
        bone.quaternion.multiplyQuaternions(initialQuaternion, poseQuaternion);
      }
    });
  });

  if (!model) return null;

  return (
    <>
        <primitive ref={group} object={model} dispose={null} />
        {showSkeleton && skeletonHelper && <primitive object={skeletonHelper} />}
    </>
    );
};

export default Model;
