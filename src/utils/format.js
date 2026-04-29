export const currency = (value) => `$${Number(value).toFixed(2)}`;

export const dateLabel = (value) =>
  new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value));
