export const CATEGORIES = {
  MOVIE: 'Movie',
  TV_SHOW: 'TV Show',
  ANIME: 'Anime',
  MANGA: 'Manga',
  MANHWA: 'Manhwa',
};

export const getProgressLabel = (category) => {
  switch (category) {
    case CATEGORIES.TV_SHOW:
    case CATEGORIES.ANIME:
      return 'Season';
    case CATEGORIES.MANGA:
    case CATEGORIES.MANHWA:
      return 'Chapter';
    case CATEGORIES.MOVIE:
      return 'Times Watched';
    default:
      return 'Progress';
  }
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const year = date.getFullYear();
  return `${month}/${day}/${year}`;
};

export const getColorForLetter = (letter) => {
  const colors = [
    '#6B7280',
    '#EF4444',
    '#F59E0B',
    '#10B981',
    '#3B82F6',
    '#8B5CF6',
    '#EC4899',
    '#14B8A6',
  ];
  const charCode = letter.toUpperCase().charCodeAt(0);
  const index = charCode % colors.length;
  return colors[index];
};