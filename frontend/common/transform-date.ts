export function transformDate(dateString: string): { day: string; hour: string } {
  const dateObj = new Date(dateString);
  const day = dateObj.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  const hour = dateObj.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });
  return { day, hour };
}

export function getDateRangeText(startTime: string, endTime?: string) {
  const { day: dayInit, hour: hourInit } = transformDate(startTime);
  const { day: dayEnd, hour: hourEnd } = endTime ? transformDate(endTime) : { day: '', hour: '' };

  if (endTime && dayInit !== dayEnd) {
    return `${dayInit} às ${hourInit} - ${dayEnd} às ${hourEnd}`;
  } else if (endTime && dayInit === dayEnd) {
    return `${dayInit} das ${hourInit} às ${hourEnd}`;
  } else {
    return `${dayInit} às ${hourInit}`;
  }
}

export function getEventDuration(startTime: string, endTime?: string) {
  if (!endTime) return '';
  const start = new Date(startTime);
  const end = new Date(endTime);
  const diffMs = end.getTime() - start.getTime();
  if (diffMs > 0) {
    const diffMinutes = Math.floor(diffMs / 60000);
    const hours = Math.floor(diffMinutes / 60);
    const minutes = diffMinutes % 60;
    if (hours && minutes) {
      return `${hours}h ${minutes}min`;
    } else if (hours) {
      return `${hours}h`;
    } else {
      return `${minutes}min`;
    }
  }
  return '';
}
export function getDaysUntilEvent(startTime: string): { hasPassed: boolean; days: number } {
  const now = new Date();
  const start = new Date(startTime);
  const diffMs = start.getTime() - now.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffMs >= 0) {
    return { hasPassed: false, days: diffDays };
  } else {
    return { hasPassed: true, days: Math.abs(diffDays) };
  }
}
