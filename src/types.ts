export type Deity = 'Ganesha' | 'Shiva' | 'Krishna' | 'Hanuman' | 'Sai Baba' | 'Durga' | 'Ram' | 'Saraswati' | 'Lakshmi';
export type Language = 'English' | 'Hindi' | 'Gujarati';

export interface ChatMessage {
  id: string;
  role: 'user' | 'pujari';
  text: string;
}
