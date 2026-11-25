type PendingValueProps = {
  /** null = informação divergente, aguardando validação da SESAU (docs/pendencias-sesau.md) */
  value: string | null;
  /** Nome do campo, ex.: "Endereço" */
  label: string;
};

/** Mostra o dado ou avisa que ele está em validação */
export function PendingValue({ value, label }: PendingValueProps) {
  return value ?? <span className="text-status-warning font-semibold">{label} em validação pela SESAU</span>;
}
