
export interface Vector3 {
  x: number;
  y: number;
  z: number;
}

export interface Pose {
  [jointName: string]: Vector3;
}

export interface BoneMapping {
  [uiName: string]: string;
}
