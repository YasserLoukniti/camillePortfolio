// Espace insécable avant : ; ! ? pour qu'ils ne se retrouvent jamais seuls en début de ligne
export const frenchSpacing = (text: string) => text.replace(/ ([:;!?])/g, '\u00a0$1');
