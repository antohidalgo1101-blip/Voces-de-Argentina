export interface Artist {
  id: string;
  name: string;
  genre: string;
  imageUrl: string; // Using picsum for demo purposes as requested
  color: string;
  seed: number; // For consistent picsum images
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
