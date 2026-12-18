import { describe, expect, it } from 'vitest';
import { capitalizeWords, formatCNPJ, getInitials } from '.';
import { extractCNPJs } from './csv';

describe('formatCNPJ', () => {
  it('formats a 14-digit CNPJ', () => {
    expect(formatCNPJ('12345678000190')).toBe('12.345.678/0001-90');
  });

  it('strips characters before formatting', () => {
    expect(formatCNPJ('12.345.678/0001-90')).toBe('12.345.678/0001-90');
  });

  it('returns the digits unchanged when the length is wrong', () => {
    expect(formatCNPJ('123')).toBe('123');
    expect(formatCNPJ('')).toBe('');
  });
});

describe('text helpers', () => {
  it('capitalizes each word', () => {
    expect(capitalizeWords('SAO JOSE DOS CAMPOS')).toBe('Sao Jose Dos Campos');
  });

  it('builds initials from a full name', () => {
    expect(getInitials('ana maria souza')).toBe('AMS');
  });
});

describe('extractCNPJs', () => {
  it('reads the first column and skips the header', () => {
    const csv = 'cnpj,nome\n12.345.678/0001-90,Aurora\n98765432000110,Atlas\n';
    expect(extractCNPJs(csv)).toEqual(['12345678000190', '98765432000110']);
  });

  it('handles Windows line endings, semicolons and blank lines', () => {
    const csv = 'cnpj;nome\r\n12345678000190;Aurora\r\n\r\n';
    expect(extractCNPJs(csv)).toEqual(['12345678000190']);
  });
});
