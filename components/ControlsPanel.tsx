import React, { useState } from 'react';
import { Pose, Vector3 } from '../types';
import { ChevronUpIcon, ChevronDownIcon } from './Icons';

interface ControlsPanelProps {
  pose: Pose;
  onPoseChange: (newPose: Pose) => void;
}

const JointSliderGroup: React.FC<{
  jointName: string;
  rotation: Vector3;
  onChange: (axis: keyof Vector3, value: number) => void;
}> = ({ jointName, rotation, onChange }) => {
  return (
    <div className="p-3 bg-gray-700/50 rounded-lg">
      <h4 className="text-sm font-semibold text-gray-200 mb-2">{jointName}</h4>
      <div className="space-y-2">
        {(['x', 'y', 'z'] as const).map((axis) => (
          <div key={axis} className="flex items-center space-x-2">
            <label className="w-2 text-xs font-mono text-gray-400 uppercase">{axis}</label>
            <input
              type="range"
              min="-180"
              max="180"
              step="1"
              value={rotation[axis]}
              onChange={(e) => onChange(axis, parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
            <span className="text-xs w-10 text-right font-mono">{rotation[axis]}°</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const ControlsPanel: React.FC<ControlsPanelProps> = ({ pose, onPoseChange }) => {
  const [isOpen, setIsOpen] = useState(true);
  
  const handleJointChange = (jointName: string, axis: keyof Vector3, value: number) => {
    const newPose = {
      ...pose,
      [jointName]: {
        ...pose[jointName],
        [axis]: value,
      },
    };
    onPoseChange(newPose);
  };
  
  const jointGroups = {
    'Torso & Head': ['Hips', 'Spine', 'Chest', 'Neck', 'Head'],
    'Left Arm': ['Left Shoulder', 'Left Arm', 'Left Elbow', 'Left Wrist'],
    'Right Arm': ['Right Shoulder', 'Right Arm', 'Right Elbow', 'Right Wrist'],
    'Left Leg': ['Left Hip', 'Left Knee', 'Left Ankle'],
    'Right Leg': ['Right Hip', 'Right Knee', 'Right Ankle'],
  };

  return (
    <div className="absolute top-4 right-4 z-10 w-80 max-h-[calc(100vh-5rem)]">
        <div className={`bg-gray-900/80 backdrop-blur-md rounded-lg shadow-2xl border border-gray-700 overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[calc(100vh-5rem)]' : 'max-h-12'}`}>
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center p-3 bg-gray-800 hover:bg-gray-700/50"
            >
                <h3 className="font-bold text-lg">Pose Controls</h3>
                {isOpen ? <ChevronDownIcon className="w-6 h-6" /> : <ChevronUpIcon className="w-6 h-6" />}
            </button>
            <div className={`overflow-y-auto transition-all duration-300 ${isOpen ? 'max-h-[calc(100vh-8.5rem)] p-3' : 'max-h-0'}`}>
                <div className="space-y-4">
                  {Object.entries(jointGroups).map(([groupName, joints]) => (
                     <div key={groupName}>
                        <h3 className="text-gray-400 font-bold text-xs uppercase tracking-wider mb-2">{groupName}</h3>
                        <div className="space-y-3">
                          {joints
                            .filter(jointName => pose[jointName])
                            .map((jointName) => (
                              <JointSliderGroup
                                key={jointName}
                                jointName={jointName}
                                rotation={pose[jointName]}
                                onChange={(axis, value) => handleJointChange(jointName, axis, value)}
                              />
                            ))}
                        </div>
                     </div>
                  ))}
                </div>
            </div>
        </div>
    </div>
  );
};

export default ControlsPanel;