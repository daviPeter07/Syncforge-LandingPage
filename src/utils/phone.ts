/** Mantém só os dígitos de um telefone digitado. */
export function getPhoneDigits(value: string): string {
  return value.replace(/\D/g, "");
}

/**
 * Normaliza um celular ou fixo brasileiro com DDD para só dígitos, sem o 55.
 * Devolve `null` quando o número não tem 10 ou 11 dígitos.
 */
export function normalizeBrazilianPhone(value: string): string | null {
  let digits = getPhoneDigits(value);

  if (digits.length > 11 && digits.startsWith("55")) {
    digits = digits.slice(2);
  }

  return digits.length === 10 || digits.length === 11 ? digits : null;
}

/** Formata enquanto a pessoa digita: (92) 99999-9999. */
export function formatBrazilianPhone(value: string): string {
  const digits = getPhoneDigits(value).slice(0, 11);

  if (digits.length <= 2) {
    return digits.length ? `(${digits}` : "";
  }

  const ddd = digits.slice(0, 2);
  const rest = digits.slice(2);

  if (rest.length <= 4) {
    return `(${ddd}) ${rest}`;
  }

  const splitAt = rest.length === 9 ? 5 : 4;
  return `(${ddd}) ${rest.slice(0, splitAt)}-${rest.slice(splitAt)}`;
}
