export function getRotationDegrees() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  const hourRotation = (hours % 12) * 30 + (minutes / 60) * 30;
  const minuteRotation = (minutes / 60) * 360 + (seconds / 60) * 6;
  const secondRotation = (seconds / 60) * 360;

  return {
    hourRotation,
    minuteRotation,
    secondRotation,
  };
}
