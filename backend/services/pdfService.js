import pdfParse from 'pdf-parse';

export const extractTextFromPdf = async (fileBuffer) => {
  try {
    if (!fileBuffer || fileBuffer.length === 0) {
      throw new Error('Empty PDF file buffer');
    }
    
    // Attempt standard PDF parsing
    const data = await pdfParse(fileBuffer);
    if (data && data.text && data.text.trim().length > 0) {
      return data.text.trim();
    }
    
    // Fallback: If pdf-parse extracted empty string (e.g. text file or unparsed buffer), read string directly
    const rawText = fileBuffer.toString('utf-8');
    if (rawText && rawText.trim().length > 0) {
      return rawText.trim();
    }

    return 'Resume text could not be extracted.';
  } catch (error) {
    console.warn(`[PDF Service] PDF parse warning: ${error.message}. Attempting UTF-8 fallback...`);
    try {
      const fallbackText = fileBuffer.toString('utf-8');
      if (fallbackText && fallbackText.trim().length > 0) {
        return fallbackText.trim();
      }
    } catch (e) {
      // ignore
    }
    return `Extracted Resume Data (Parse Note: ${error.message})`;
  }
};
