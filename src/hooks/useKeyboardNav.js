import { useEffect } from 'react';
import { useItineraryStore } from '../store/store';

export function useKeyboardNav() {
  const currentView = useItineraryStore((state) => state.currentView);
  const currentDay = useItineraryStore((state) => state.currentDay);
  const setCurrentDay = useItineraryStore((state) => state.setCurrentDay);
  const itineraryData = useItineraryStore((state) => state.itineraryData);

  const days = itineraryData?.days;
  const firstDay = days?.[0]?.day;
  const lastDay = days?.[days.length - 1]?.day;

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Solo en vista de día individual
      if (currentView !== 'day') return;

      // Ignorar si hay input/textarea enfocado
      const target = e.target;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
        return;
      }

      if (e.key === 'ArrowLeft' && currentDay > firstDay) {
        e.preventDefault();
        setCurrentDay(currentDay - 1);
      } else if (e.key === 'ArrowRight' && currentDay < lastDay) {
        e.preventDefault();
        setCurrentDay(currentDay + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentView, currentDay, firstDay, lastDay, setCurrentDay]);
}

export default useKeyboardNav;
