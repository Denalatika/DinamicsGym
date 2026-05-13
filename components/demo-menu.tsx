import React from 'react';
import { InteractiveMenu, InteractiveMenuItem } from "@/components/ui/modern-mobile-menu";
import { Home, Briefcase, Calendar, Shield, Settings } from 'lucide-react';

  const lucideDemoMenuItems: InteractiveMenuItem[] = [
      { label: 'home', icon: Home },
      { label: 'strategy', icon: Briefcase },
      { label: 'period', icon: Calendar },
      { label: 'security', icon: Shield },
      { label: 'settings', icon: Settings },
  ];

   const customAccentColor = '#e50914'; // Using Dinamics Gym Red

export const DefaultMenu = () => {
  return  <InteractiveMenu />;
};

export const CustomizedMenu = () => {
  return  <InteractiveMenu items={lucideDemoMenuItems} accentColor={customAccentColor} />;
};
