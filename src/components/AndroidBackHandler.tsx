import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { App as CapacitorApp } from '@capacitor/app';

export const AndroidBackHandler: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let handler: any;

    const setupListener = async () => {
      handler = await CapacitorApp.addListener('backButton', () => {
        if (location.pathname === '/') {
          CapacitorApp.minimizeApp();
        } else {
          navigate(-1);
        }
      });
    };

    setupListener().catch(err => {
      // Capacitor App plugin listener is active on native devices
    });

    return () => {
      if (handler && typeof handler.remove === 'function') {
        handler.remove();
      }
    };
  }, [location.pathname, navigate]);

  return null;
};
