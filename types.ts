
export interface PatientProfile {
  age: string;
  gender: string;
  symptoms: string;
  history: string;
}

export interface UploadedFile {
  name: string;
  type: string;
  size: number;
  base64: string;
  file: File;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  files: string[];
}

export interface FileInput {
    mimeType: string;
    data: string;
}
