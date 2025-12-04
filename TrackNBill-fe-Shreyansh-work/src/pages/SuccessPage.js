import React, { useEffect } from 'react';
import { LoaderIcon } from '../components/Icons';

export default function SuccessPage({ navigate, onCheckAuth }) {
  useEffect(() => {
    const handleAuthCheck = async () => {
      
    
      if (onCheckAuth) {
        await onCheckAuth();
      }
    };

    
    setTimeout(handleAuthCheck, 500);
  }, [onCheckAuth]);

  return (
    <div className="flex h-screen flex-col items-center justify-center bg-gray-50 text-gray-800">
      <LoaderIcon className="h-8 w-8" />
      <p className="mt-4 text-lg">Authenticating, please wait...</p>
    </div>
  );
}
