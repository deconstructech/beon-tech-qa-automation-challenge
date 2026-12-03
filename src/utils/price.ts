export const parsePrice = (text: string | null): number =>
  Number((text ?? '').replace(/[^0-9.]/g, ''))
