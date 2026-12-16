export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("fr-MA").format(price).replace(/\u202f|\u00a0/g, " ");
}

export function compactDigits(value: string) {
  return value.replace(/[^0-9]/g, "");
}
