import { Injectable } from '@angular/core';
import Tesseract from 'tesseract.js';

@Injectable({
  providedIn: 'root',
})
export class OcrService {
  
  /**
   * Preprocess image to improve OCR accuracy
   * Converts to grayscale, increases contrast, and applies thresholding
   */
  private preprocessImage(imageBlob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        reject(new Error('Could not get canvas context'));
        return;
      }

      img.onload = () => {
        // Set canvas size
        canvas.width = img.width;
        canvas.height = img.height;

        // Draw original image
        ctx.drawImage(img, 0, 0);

        // Get image data
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        // Convert to grayscale and apply adaptive thresholding
        for (let i = 0; i < data.length; i += 4) {
          // Convert to grayscale using luminosity method
          const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
          
          // Apply moderate contrast enhancement (less aggressive)
          const contrast = 1.3; // Reduced from 1.5
          const factor = (259 * (contrast + 255)) / (255 * (259 - contrast));
          const enhanced = factor * (gray - 128) + 128;
          
          // Clamp values
          const clamped = Math.max(0, Math.min(255, enhanced));
          
          // Apply adaptive thresholding (less aggressive)
          const threshold = 140; // Adjusted threshold
          const bw = clamped > threshold ? 255 : 0;
          
          data[i] = bw;     // Red
          data[i + 1] = bw; // Green
          data[i + 2] = bw; // Blue
          // Alpha stays the same
        }

        // Put processed image back
        ctx.putImageData(imageData, 0, 0);

        // Convert canvas to data URL
        resolve(canvas.toDataURL('image/png'));
      };

      img.onerror = () => {
        reject(new Error('Failed to load image'));
      };

      // Load image from blob
      img.src = URL.createObjectURL(imageBlob);
    });
  }

  /**
   * Clean and format extracted text for vehicle number plates
   */
  private cleanText(text: string): string {
    // Remove extra whitespace
    let cleaned = text.trim();
    
    // Remove newlines and tabs
    cleaned = cleaned.replace(/[\n\r\t]/g, ' ');
    
    // Remove special characters except spaces and hyphens
    cleaned = cleaned.replace(/[^A-Z0-9\s-]/gi, '');
    
    // Collapse multiple spaces into one
    cleaned = cleaned.replace(/\s+/g, ' ');
    
    // Common OCR corrections for vehicle plates
    // Only replace if it makes sense in context
    cleaned = cleaned.replace(/[^A-Z0-9]/g, ''); // Remove remaining special chars
    
    return cleaned.toUpperCase();
  }

  /**
   * Format text to match common vehicle plate patterns
   * Examples: DL01XX0001, MH12AB1234
   */
  private formatVehiclePlate(text: string): string {
    // Remove all spaces
    text = text.replace(/\s/g, '');
    
    // Try to match common Indian vehicle number plate patterns
    // Pattern: 2 letters + 2 digits + 1-2 letters + 4 digits
    const patterns = [
      /^([A-Z]{2})(\d{2})([A-Z]{1,2})(\d{4})$/,  // Standard: DL01XX0001
      /^([A-Z]{2})(\d{2})([A-Z]{1,2})(\d{3})$/,   // 3 digits: DL01XX001
      /^([A-Z]{2})(\d{2})([A-Z]{1,3})(\d{4})$/,   // 3 letters: DL01XXX0001
    ];

    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match) {
        // Format with spaces for readability
        return `${match[1]} ${match[2]} ${match[3]} ${match[4]}`;
      }
    }

    // If no pattern matches, return cleaned text
    return text;
  }

  /**
   * Perform OCR on image with enhanced accuracy
   */
  performOCR(image: File | Blob): Promise<string> {
    return new Promise(async (resolve, reject) => {
      let worker: Tesseract.Worker | null = null;
      
      try {
        // Preprocess image for better OCR
        const preprocessedImage = await this.preprocessImage(image);

        // Configure Tesseract for better accuracy
        worker = await Tesseract.createWorker('eng', 1, {
          logger: (m) => {
            // Optional: log progress
            if (m.status === 'recognizing text') {
              console.log(`OCR Progress: ${Math.round(m.progress * 100)}%`);
            }
          },
        });

        // Try with AUTO mode first (better for real-world images)
        console.log('Trying AUTO page segmentation mode...');
        await worker.setParameters({
          tessedit_char_whitelist: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ',
          tessedit_pageseg_mode: Tesseract.PSM.AUTO,
        });

        let result = await worker.recognize(preprocessedImage);
        let extractedText = (result.data.text || '').trim();
        let confidence = result.data.confidence;
        
        console.log('AUTO mode output:', extractedText);
        console.log('AUTO mode confidence:', confidence);

        // If no text or low confidence, try SINGLE_BLOCK mode
        if (!extractedText || extractedText.length < 3 || confidence < 40) {
          console.log('Trying SINGLE_BLOCK mode...');
          
          await worker.setParameters({
            tessedit_char_whitelist: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ',
            tessedit_pageseg_mode: Tesseract.PSM.SINGLE_BLOCK,
          });

          result = await worker.recognize(preprocessedImage);
          const blockText = (result.data.text || '').trim();
          console.log('SINGLE_BLOCK output:', blockText);
          console.log('SINGLE_BLOCK confidence:', result.data.confidence);
          
          if (blockText.length > extractedText.length) {
            extractedText = blockText;
            confidence = result.data.confidence;
          }
        }

        // If still no luck, try with the original image (no preprocessing)
        if (!extractedText || extractedText.length < 3) {
          console.log('Trying with original image...');
          
          await worker.setParameters({
            tessedit_char_whitelist: '',
            tessedit_pageseg_mode: Tesseract.PSM.AUTO,
          });

          result = await worker.recognize(image);
          const originalText = (result.data.text || '').trim();
          console.log('Original image output:', originalText);
          
          if (originalText.length > extractedText.length) {
            extractedText = originalText;
            confidence = result.data.confidence;
          }
        }
        
        // Terminate worker
        await worker.terminate();

        console.log('Final raw OCR:', extractedText);
        console.log('Final confidence:', confidence);
        
        // Clean the text
        const cleanedText = this.cleanText(extractedText);
        console.log('Cleaned text:', cleanedText);
        
        // Format as vehicle plate
        const formattedText = this.formatVehiclePlate(cleanedText);
        console.log('Formatted text:', formattedText);

        // Return the best result we have
        const finalText = formattedText || cleanedText || extractedText;
        
        if (finalText && finalText.length > 0) {
          resolve(finalText);
        } else {
          // Return empty string instead of rejecting
          console.warn('No text extracted');
          resolve('');
        }

      } catch (error) {
        console.error('OCR Error:', error);
        // Clean up worker if it exists
        if (worker) {
          try {
            await worker.terminate();
          } catch (e) {
            console.error('Error terminating worker:', e);
          }
        }
        reject(error);
      }
    });
  }
}
