// Dynamic follower counter utility
export const getDynamicFollowerCount = (baseCount = 45600, dailyIncrement = 100) => {
  // Set a base date (when the counter started)
  const baseDate = new Date('2024-01-01');
  const currentDate = new Date();
  
  // Calculate days elapsed since base date
  const timeDiff = currentDate?.getTime() - baseDate?.getTime();
  const daysElapsed = Math.floor(timeDiff / (1000 * 3600 * 24));
  
  // Calculate current follower count
  const currentFollowerCount = baseCount + (daysElapsed * dailyIncrement);
  
  return currentFollowerCount;
};

export const formatFollowerCount = (count) => {
  if (count >= 1000000) {
    return `${(count / 1000000)?.toFixed(1)}M`;
  } else if (count >= 1000) {
    return `${(count / 1000)?.toFixed(1)}K`;
  }
  return count?.toString();
};