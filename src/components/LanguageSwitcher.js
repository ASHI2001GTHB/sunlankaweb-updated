// src/components/LanguageSwitcher.js
import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };

<<<<<<< HEAD
  return (
    <div>
      <button onClick={() => toggleLanguage('en')}>English</button>
      <button onClick={() => toggleLanguage('ja')}>Japanese</button>
    </div>
  );
=======

>>>>>>> dew
};

export default LanguageSwitcher;
