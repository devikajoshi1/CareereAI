import * as pdfjsLib from 'pdfjs-dist';

import mammoth from 'mammoth';

// Configure the matching PDF worker
pdfjsLib.GlobalWorkerOptions.workerSrc =
  `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;



// Read PDF files
async function extractPdfText(file) {
  const arrayBuffer = await file.arrayBuffer();

  const pdf = await pdfjsLib.getDocument({
    data: arrayBuffer,
  }).promise;

  let extractedText = '';

  for (let pageNumber = 1;
       pageNumber <= pdf.numPages;
       pageNumber++) {

    const page = await pdf.getPage(pageNumber);

    const content = await page.getTextContent();

    const pageText = content.items
      .map((item) => item.str)
      .join(' ');

    extractedText += pageText + '\n';
  }

  return extractedText;
}

// Read DOCX files
async function extractDocxText(file) {
  const arrayBuffer = await file.arrayBuffer();

  const result = await mammoth.extractRawText({
    arrayBuffer,
  });

  return result.value;
}

// Main function
export async function extractResumeText(file) {
  if (file.type === 'application/pdf') {
    return await extractPdfText(file);
  }

  if (
    file.type ===
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ) {
    return await extractDocxText(file);
  }

  throw new Error('Unsupported file format.');
}