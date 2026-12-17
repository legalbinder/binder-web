import { useEffect, useState, type ReactNode } from 'react';
import { BackgroundContext, type BackgroundType } from './background-context';

export const BackgroundProvider = ({ children }: { children: ReactNode }) => {
  const [background, setBackground] = useState<BackgroundType>(() => {
    return localStorage.getItem('binder-background') === 'none' ? 'none' : 'video';
  });

  useEffect(() => {
    // Save current background to localStorage
    localStorage.setItem('binder-background', background);
    
    // Add/remove class to body based on background
    if (background !== 'none') {
      document.body.classList.add('has-animated-background');
    } else {
      document.body.classList.remove('has-animated-background');
    }
  }, [background]);

  return (
    <BackgroundContext.Provider value={{ background, setBackground }}>
      {children}
    </BackgroundContext.Provider>
  );
};
