import useCurrency from '../../hooks/useCurrency';
import { useTripMoney } from '../../hooks/useTripMoney';
// Componente DayCardCompact - Tarjeta compacta de un día
import { useState } from 'react';
import { useItineraryStore } from '../../store/store';
import useCalendar from '../../hooks/useCalendar';
import { getCountryFlag, getActivityIcon } from '../../utils/icons';
import { isTransportActivity, getTransportType } from '../../utils/transport';

// Componente para imagen de actividad con fallback
function ActivityImage({ activity, icon }) {
  const [error, setError] = useState(false);

  if (!activity.imageUrl || error) {
    return (
      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center flex-shrink-0">
        <span className="text-sm">{icon}</span>
      </div>
    );
  }

  return (
    <img
      src={activity.imageUrl}
      alt={activity.name}
      className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
      loading="lazy"
      onError={() => setError(true)}
    />
  );
}

export function DayCardCompact({ day }) {
  const { formatMoney, isChile } = useTripMoney();
  const { formatCost } = useCurrency();
  const realistic = useItineraryStore((s) => s.useRealisticCosts);
  const [imageError, setImageError] = useState(false);
  const setCurrentDay = useItineraryStore((state) => state.setCurrentDay);
  const setCurrentView = useItineraryStore((state) => state.setCurrentView);
  const { getShortDate, getFormattedDate } = useCalendar();

  if (!day) return null;

  const flag = getCountryFlag(day.country);
  const shortDate = getShortDate(day.day);
  const dailyBudget = day.dailyBudget?.totals;
  const estimatedCost = realistic ? day.totals?.totalReal : day.totals?.totalBase;
  const fallbackCost = !isChile && estimatedCost != null ? formatCost(estimatedCost) : 'Por estimar';

  // Fallback: usar primera actividad con imagen si no hay heroImageUrl
  const firstActivityWithImage = day.mainActivities?.find(a => a.imageUrl);
  const imageUrl = day.heroImageUrl || firstActivityWithImage?.imageUrl;
  const hasImage = imageUrl && !imageError;

  const isDiscarded = !!day.discarded;

  const handleClick = () => {
    if (isDiscarded) return;
    setCurrentDay(day.day);
    setCurrentView('day');
  };

  // Colores por país para dar variedad
  const countryColors = {
    'España': 'from-red-500 to-yellow-500',
    'Francia': 'from-blue-500 to-red-500',
    'Países Bajos': 'from-orange-500 to-blue-600',
    'Suiza': 'from-red-600 to-white',
    'Italia': 'from-green-500 to-red-500',
  };
  const gradientColor = countryColors[day.country] || 'from-blue-500 to-indigo-600';

  // Contar transportes
  const transportCount = day.mainActivities?.filter(a => isTransportActivity(a.name)).length || 0;

  return (
    <div
      className={`group rounded-xl shadow-card overflow-hidden transition-all duration-300 border ${
        isDiscarded
          ? 'bg-gray-100 border-gray-300 opacity-60 cursor-default grayscale'
          : 'bg-white hover:shadow-elevated hover:-translate-y-1 cursor-pointer border-light-border'
      }`}
      onClick={handleClick}
    >
      {/* Header con imagen pequeña */}
      <div className="relative h-28 overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
        {hasImage ? (
          <>
            <img
              src={imageUrl}
              alt={day.city}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              loading="lazy"
              onError={() => setImageError(true)}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          </>
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${gradientColor} opacity-90`}>
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
        )}

        {/* Info sobre imagen */}
        <div className="absolute inset-0 p-3 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="bg-white/95 text-slate-800 px-2 py-1 rounded-md text-xs font-bold shadow">
              Día {day.day}
            </span>
            {isDiscarded ? (
              <span className="bg-gray-600 text-white px-2 py-1 rounded-md text-xs font-bold shadow">
                Descartado
              </span>
            ) : (
              <div className="text-right">
                <span className="inline-block bg-emerald-600 text-white px-2 py-1 rounded-md text-xs font-bold shadow">
                  {dailyBudget ? `${formatMoney(dailyBudget.perPersonCop)} pp` : fallbackCost}
                </span>
                {dailyBudget && (
                  <p className="mt-1 text-[10px] font-semibold text-white drop-shadow">
                    Grupo: {formatMoney(dailyBudget.cop)}
                  </p>
                )}
              </div>
            )}
          </div>
          <div>
            <h3 className="text-lg font-bold text-white drop-shadow-lg leading-tight">
              {day.city}
            </h3>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-sm">{flag}</span>
              <span className="text-white/90 text-xs">{getFormattedDate(day.day)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Actividades con imágenes */}
      <div className="p-3">
        <div className="space-y-2">
          {day.mainActivities && day.mainActivities.map((activity, index) => {
            const isTransport = isTransportActivity(activity.name);

            if (isTransport) {
              const transportInfo = getTransportType(activity.name, activity.notes);
              return (
                <div key={index} className="flex items-center gap-2 p-1.5 rounded-lg bg-emerald-50">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-lg">{transportInfo.emoji}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-slate-700 truncate">{activity.name}</p>
                    <p className="text-xs text-emerald-600">{activity.start} • {transportInfo.label}</p>
                  </div>
                </div>
              );
            }

            const icon = getActivityIcon(activity.name);
            return (
              <div key={index} className="flex items-center gap-2">
                <ActivityImage activity={activity} icon={icon} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-slate-700 truncate">{activity.name}</p>
                  <p className="text-xs text-slate-400">{activity.start}</p>
                </div>
              </div>
            );
          })}
        </div>

        {day.nightStay && (
          <div className="mt-3 flex items-center justify-between gap-2 rounded-lg bg-indigo-50 px-3 py-2">
            <span className="min-w-0 truncate text-xs font-semibold text-indigo-900">🏠 Noche: {day.nightStay.city}</span>
            <span className="shrink-0 text-[11px] font-medium text-indigo-700">{day.nightStay.noNight ? 'En tránsito' : (day.nightStay.status === 'confirmado' ? 'Reservado' : 'Por reservar')}</span>
          </div>
        )}
        {day.transportLegs?.length > 0 && (
          <p className="mt-2 text-xs font-semibold text-sky-800">🧭 {day.transportLegs.length} tramos/opciones con mapa y tiempos</p>
        )}
        {dailyBudget && (
          <div className="mt-2 rounded-lg border border-emerald-100 bg-emerald-50 px-3 py-2">
            <p className="text-[11px] font-bold text-emerald-800">💰 Estimado completo del día</p>
            <p className="mt-0.5 text-[10px] text-emerald-700">Incluye tours/actividades, comidas, viajes y hospedaje cuando aplica.</p>
          </div>
        )}

        {/* Footer con temperatura */}
        <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>📍 {day.mainActivities?.length || 0} actividades</span>
            {transportCount > 0 && <span>• 🚌 {transportCount}</span>}
          </div>
          {day.weather && (
            <span className="text-xs font-semibold text-sky-600 bg-sky-50 px-2 py-0.5 rounded-full">
              🌡 {day.weather.tempHighC}° / {day.weather.tempLowC}°C
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default DayCardCompact;
