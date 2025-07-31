import React, { useState, useEffect, useRef } from 'react';
import { XMarkIcon, StopIcon } from '@heroicons/react/24/outline';
import { VoiceData, RecordingState } from '../types';

interface ImprovedVoiceRecorderProps {
  onRecordingComplete: (voiceData: VoiceData) => void;
  onCancel: () => void;
  isVisible: boolean;
}

const ImprovedVoiceRecorder: React.FC<ImprovedVoiceRecorderProps> = ({
  onRecordingComplete,
  onCancel,
  isVisible
}) => {
  const [recordingState, setRecordingState] = useState<RecordingState>({
    isRecording: false,
    recordingTime: 0,
    mediaRecorder: null,
    audioChunks: []
  });

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Format time (MM:SS)
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  // Start recording
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100,
        }
      });

      streamRef.current = stream;

      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
          ? 'audio/webm;codecs=opus'
          : MediaRecorder.isTypeSupported('audio/webm')
          ? 'audio/webm'
          : MediaRecorder.isTypeSupported('audio/mp4')
          ? 'audio/mp4'
          : 'audio/wav'
      });

      const audioChunks: Blob[] = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunks.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunks, { type: mediaRecorder.mimeType });
        const audioUrl = URL.createObjectURL(audioBlob);
        
        const voiceData: VoiceData = {
          duration: recordingState.recordingTime,
          audioUrl,
          progress: 0,
          status: 'completed'
        };

        onRecordingComplete(voiceData);
        cleanup();
      };

      mediaRecorder.start(100); // Collect data every 100ms

      setRecordingState(prev => ({
        ...prev,
        isRecording: true,
        mediaRecorder,
        audioChunks,
        recordingTime: 0
      }));

      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingState(prev => ({
          ...prev,
          recordingTime: prev.recordingTime + 1
        }));
      }, 1000);

    } catch (error) {
      console.error('Error accessing microphone:', error);
      onCancel();
    }
  };

  // Stop recording
  const stopRecording = () => {
    if (recordingState.mediaRecorder && recordingState.isRecording) {
      recordingState.mediaRecorder.stop();
    }
  };

  // Cancel recording
  const cancelRecording = () => {
    if (recordingState.mediaRecorder && recordingState.isRecording) {
      recordingState.mediaRecorder.stop();
    }
    cleanup();
    onCancel();
  };

  // Cleanup resources
  const cleanup = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }

    setRecordingState({
      isRecording: false,
      recordingTime: 0,
      mediaRecorder: null,
      audioChunks: []
    });
  };

  // Start recording when component becomes visible
  useEffect(() => {
    if (isVisible && !recordingState.isRecording) {
      startRecording();
    }

    return () => {
      cleanup();
    };
  }, [isVisible]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      cleanup();
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 bg-white rounded-2xl shadow-xl flex flex-col z-10 w-72 overflow-hidden border border-GreatifyNeutral-200/50 backdrop-blur-lg">
      {/* Header with timer */}
      <div 
        style={{
          background: 'linear-gradient(135deg, #00373A 0%, #00773F 100%)',
        }}
        className="w-full p-4 flex justify-between items-center"
      >
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          <span className="text-white font-medium">Recording</span>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-lg px-3 py-1">
          <span className="text-white text-sm font-medium tabular-nums">
            {formatTime(recordingState.recordingTime)}
          </span>
        </div>
      </div>
      
      {/* Sound wave visualization */}
      <div className="px-6 py-6 bg-gradient-to-b from-GreatifyNeutral-50/50 to-white">
        <div className="flex items-end justify-center h-16 w-full">
          {[...Array(20)].map((_, index) => (
            <div 
              key={index} 
              className="w-1 bg-gradient-to-t from-GreatifyGreen-500 to-GreatifyGreen-400 rounded-full mx-0.5"
              style={{
                animation: 'bounce 1.2s infinite ease-in-out',
                animationDelay: `${index * 0.06}s`,
                height: `${10 + Math.floor(Math.random() * 40)}px`,
                opacity: index % 2 === 0 ? 0.9 : 0.7
              }}
            ></div>
          ))}
        </div>
      </div>
      
      {/* Control buttons */}
      <div className="flex justify-center gap-4 p-4 bg-white">
        <button 
          className="w-11 h-11 rounded-xl bg-GreatifyNeutral-100 flex items-center justify-center text-GreatifyNeutral-500 hover:bg-GreatifyNeutral-200 transition-all duration-200"
          onClick={cancelRecording}
        >
          <XMarkIcon className="h-5 w-5" />
        </button>
        
        <button 
          className="w-11 h-11 rounded-xl bg-gradient-to-br from-GreatifyGreen-500 to-GreatifyGreen-600 flex items-center justify-center text-white hover:opacity-90 transition-all duration-200 shadow-md"
          onClick={stopRecording}
        >
          <StopIcon className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};

export default ImprovedVoiceRecorder;