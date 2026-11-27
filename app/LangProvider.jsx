'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { content } from './content';

const LangContext = createContext(null);

export function useLang() {
  return useContext(LangContext);
}

export default function LangProvider({ children }) {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    const saved = typeof window !== 'undefined' && localStorage.getItem('lang');
    if (saved === 'ar' || saved === 'en') setLang(saved);
  }, []);

  useEffect(() => {
    const c = content[lang];
    document.documentElement.lang = c.lang;
    document.documentElement.dir = c.dir;
    localStorage.setItem('lang', lang);
  }, [lang]);

  const toggle = () => setLang((l) => (l === 'en' ? 'ar' : 'en'));

  return (
    <LangContext.Provider value={{ lang, t: content[lang], toggle }}>
      {children}
    </LangContext.Provider>
  );
}
