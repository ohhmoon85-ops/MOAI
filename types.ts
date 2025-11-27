import React from 'react';

export interface NavItem {
  label: string;
  path: string;
}

export interface RoadmapItem {
  year: string;
  title: string;
  description: string;
  phase: string;
}

export interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export enum ChatSender {
  USER = 'user',
  BOT = 'bot'
}

export interface ChatMessage {
  id: string;
  sender: ChatSender;
  text: string;
}