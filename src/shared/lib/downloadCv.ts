/**
 * Baixa o currículo em PDF. O arquivo vai embutido em base64 em
 * src/data/cvDocument.ts e só é carregado (import dinâmico) no clique,
 * para não pesar no carregamento inicial da página.
 */
export async function downloadCv(): Promise<void> {
  const { cvPdfBase64 } = await import('../../data/cvDocument');

  const binary = atob(cvPdfBase64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }

  const blob = new Blob([bytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'curriculo-lucas-bezerra.pdf';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
