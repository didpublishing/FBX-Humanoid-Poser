import { Pose, BoneMapping } from './types';

// This mapping represents the standard Mixamo rig bone names.
// It is used as a high-priority lookup before falling back to pattern matching.
export const MIXAMO_BONE_MAPPING: BoneMapping = {
  Hips: 'mixamorigHips',
  Spine: 'mixamorigSpine1',
  Chest: 'mixamorigSpine2',
  Neck: 'mixamorigNeck',
  Head: 'mixamorigHead',
  'Left Shoulder': 'mixamorigLeftShoulder',
  'Left Arm': 'mixamorigLeftArm',
  'Left Elbow': 'mixamorigLeftForeArm',
  'Left Wrist': 'mixamorigLeftHand',
  'Right Shoulder': 'mixamorigRightShoulder',
  'Right Arm': 'mixamorigRightArm',
  'Right Elbow': 'mixamorigRightForeArm',
  'Right Wrist': 'mixamorigRightHand',
  'Left Hip': 'mixamorigLeftUpLeg',
  'Left Knee': 'mixamorigLeftLeg',
  'Left Ankle': 'mixamorigLeftFoot',
  'Right Hip': 'mixamorigRightUpLeg',
  'Right Knee': 'mixamorigRightLeg',
  'Right Ankle': 'mixamorigRightFoot',
};

// This mapping provides alternative names and patterns to find bones
// in non-standard or non-Mixamo rigs. The dynamic mapping logic will
// check if a bone name in the model *ends with* one of these patterns.
export const BONE_NAME_PATTERNS: { [uiName: string]: string[] } = {
  Hips: ['Hips'],
  Spine: ['Spine', 'Spine1'],
  Chest: ['Spine2', 'Chest'],
  Neck: ['Neck'],
  Head: ['Head'],
  'Left Shoulder': ['LeftShoulder'],
  'Left Arm': ['LeftArm', 'LeftUpperArm'],
  'Left Elbow': ['LeftForeArm', 'LeftLowerArm', 'LeftElbow'],
  'Left Wrist': ['LeftHand', 'LeftWrist'],
  'Right Shoulder': ['RightShoulder'],
  'Right Arm': ['RightArm', 'RightUpperArm'],
  'Right Elbow': ['RightForeArm', 'RightLowerArm', 'RightElbow'],
  'Right Wrist': ['RightHand', 'RightWrist'],
  'Left Hip': ['LeftUpLeg', 'LeftThigh'],
  'Left Knee': ['LeftLeg', 'LeftShin', 'LeftKnee'],
  'Left Ankle': ['LeftFoot', 'LeftAnkle'],
  'Right Hip': ['RightUpLeg', 'RightThigh'],
  'Right Knee': ['RightLeg', 'RightShin', 'RightKnee'],
  'Right Ankle': ['RightFoot', 'RightAnkle'],
};


export const getInitialPose = (): Pose => {
  const pose: Pose = {};
  // The initial pose is created from all possible controllable joints defined in our patterns.
  for (const name of Object.keys(BONE_NAME_PATTERNS)) {
    pose[name] = { x: 0, y: 0, z: 0 };
  }
  return pose;
};

export const INITIAL_POSE = getInitialPose();