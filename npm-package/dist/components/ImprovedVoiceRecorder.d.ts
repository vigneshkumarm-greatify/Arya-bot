import React from 'react';
import { VoiceData } from '../types';
interface ImprovedVoiceRecorderProps {
    onRecordingComplete: (voiceData: VoiceData) => void;
    onCancel: () => void;
    isVisible: boolean;
}
declare const ImprovedVoiceRecorder: React.FC<ImprovedVoiceRecorderProps>;
export default ImprovedVoiceRecorder;
//# sourceMappingURL=ImprovedVoiceRecorder.d.ts.map