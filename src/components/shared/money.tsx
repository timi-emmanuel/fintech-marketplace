import { formatNairaFromKobo } from "@/lib/format";

export function Money({ amountKobo }: { amountKobo: number }) {
  return <span className="tabular-nums">{formatNairaFromKobo(amountKobo)}</span>;
}
