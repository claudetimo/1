
export interface User {
  id: string;
  username: string;
  avatar: string;
  status: 'online' | 'idle' | 'dnd' | 'offline';
  role?: string;
  banner?: string; // For profile
  bio?: string;    // For profile
  avatarFrame?: string; // URL or ID for the frame
}

export interface Reaction {
  emoji: string;
  count: number;
  me: boolean; // Did current user react?
}

export interface Message {
  id: string;
  content: string;
  senderId: string;
  timestamp: Date;
  isAi?: boolean;
  imageUrl?: string; // For stickers/images
  replyToId?: string; // ID of the message being replied to
  reactions?: Reaction[];
  edited?: boolean;
}

export type ChannelType = 'text' | 'voice' | 'ai';

export interface Channel {
  id: string;
  name: string;
  type: ChannelType;
  categoryId?: string;
}

export interface Category {
  id: string;
  name: string;
  channels: Channel[];
}

export interface Server {
  id: string;
  name: string;
  icon: string;
  categories: Category[];
}

export interface ChatState {
  currentServerId: string;
  currentChannelId: string;
}

export type AppView = 'home' | 'discover' | 'shop' | 'me' | 'docs';