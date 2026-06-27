import { useState, useRef, useEffect, useCallback } from 'react';
import { personalInfo } from '../data/portfolioData';

export function useProfilePhoto() {
  const [photo, setPhoto] = useState(null);
  const [showUpload, setShowUpload] = useState(false);
  const fileRef = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem('portfolio_profile_photo');
    if (saved) setPhoto(saved);

    const handler = () => {
      const updated = localStorage.getItem('portfolio_profile_photo');
      if (updated) setPhoto(updated);
    };
    window.addEventListener('profile_photo_updated', handler);
    return () => window.removeEventListener('profile_photo_updated', handler);
  }, []);

  const handlePhotoChange = useCallback((e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target.result;
      setPhoto(dataUrl);
      localStorage.setItem('portfolio_profile_photo', dataUrl);
      window.dispatchEvent(new CustomEvent('profile_photo_updated'));
    };
    reader.readAsDataURL(file);
  }, []);

  const triggerUpload = useCallback(() => {
    fileRef.current?.click();
  }, []);

  const displaySrc = photo || personalInfo.avatar;

  return { photo, displaySrc, fileRef, showUpload, setShowUpload, handlePhotoChange, triggerUpload };
}
