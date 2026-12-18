/**
 * Reads the CNPJs from the first column of a CSV file (header row skipped).
 * Accepts formatted (12.345.678/0001-90) or plain values and CRLF line ends.
 */
export function extractCNPJs(csvText: string): string[] {
  return csvText
    .split(/\r?\n/)
    .slice(1)
    .map((line) => line.split(/[,;]/)[0].replace(/\D/g, ''))
    .filter((cnpj) => cnpj.length > 0);
}
