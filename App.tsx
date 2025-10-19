
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Disclaimer } from './components/Disclaimer';
import { PatientInfoForm } from './components/PatientInfoForm';
import { FileUpload } from './components/FileUpload';
import { ChatDisplay } from './components/ChatDisplay';
import { ChatInput } from './components/ChatInput';
import type { PatientProfile, UploadedFile, ChatMessage, FileInput } from './types';
import { analyzeMedicalData } from './services/geminiService';
import { fileToGenerativePart } from './utils/fileUtils';

const App: React.FC = () => {
  const [patientProfile, setPatientProfile] = useState<PatientProfile>({
    age: '',
    gender: '',
    symptoms: '',
    history: '',
  });
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setUploadedFiles(prevFiles => [
        ...prevFiles,
        {
          name: file.name,
          type: file.type,
          size: file.size,
          base64: reader.result as string,
          file: file,
        },
      ]);
    };
    reader.readAsDataURL(file);
  };

  const removeFile = (fileName: string) => {
    setUploadedFiles(prevFiles => prevFiles.filter(f => f.name !== fileName));
  };
  
  const handleSendQuery = useCallback(async (query: string) => {
    if (!query.trim() && uploadedFiles.length === 0) {
      setError("Please enter a query or upload a file.");
      return;
    }

    setIsLoading(true);
    setError(null);

    const userMessage: ChatMessage = {
        role: 'user',
        text: query,
        files: uploadedFiles.map(f => f.base64)
    };
    setChatHistory(prev => [...prev, userMessage]);

    try {
        const fileInputs: FileInput[] = await Promise.all(
          uploadedFiles.map(file => fileToGenerativePart(file.file))
        );

        const responseText = await analyzeMedicalData(patientProfile, query, fileInputs);

        const aiMessage: ChatMessage = {
            role: 'model',
            text: responseText,
            files: []
        };
        setChatHistory(prev => [...prev, aiMessage]);

    } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "An unknown error occurred.";
        setError(errorMessage);
        const aiErrorMessage: ChatMessage = {
            role: 'model',
            text: `Error: ${errorMessage}`,
            files: []
        };
        setChatHistory(prev => [...prev, aiErrorMessage]);
    } finally {
        setIsLoading(false);
        setUploadedFiles([]); // Clear files after submission
    }
  }, [patientProfile, uploadedFiles]);

  const handleClearSession = useCallback(() => {
    setPatientProfile({ age: '', gender: '', symptoms: '', history: '' });
    setUploadedFiles([]);
    setChatHistory([]);
    setError(null);
    setIsLoading(false);
  }, []);


  return (
    <div className="flex h-screen font-sans text-gray-800 bg-gray-100">
      <aside className="w-1/3 max-w-sm h-full bg-white shadow-lg p-6 overflow-y-auto flex flex-col space-y-6">
        <Header onClearSession={handleClearSession} />
        <PatientInfoForm profile={patientProfile} setProfile={setPatientProfile} />
        <FileUpload onFileUpload={handleFileUpload} uploadedFiles={uploadedFiles} removeFile={removeFile} />
        <Disclaimer />
      </aside>

      <main className="flex-1 flex flex-col h-screen">
        <ChatDisplay chatHistory={chatHistory} isLoading={isLoading} />
        {error && <div className="p-4 text-center text-red-600 bg-red-100">{error}</div>}
        <ChatInput onSend={handleSendQuery} isLoading={isLoading} />
      </main>
    </div>
  );
};

export default App;
