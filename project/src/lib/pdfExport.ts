import html2pdf from 'html2pdf.js';

export async function exportToPDF(): Promise<void> {
  const element = document.getElementById('resume-preview');
  if (!element) throw new Error('Resume preview element not found');

  const options = {
    margin: 0, filename: 'resume.pdf',
    image: { type: 'jpeg' as const, quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, letterRendering: true },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' as const },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] as string[] },
  };

  await html2pdf().set(options).from(element).save();
}
