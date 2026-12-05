import { Observable, Subject } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { Component, HostListener, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule, UpperCasePipe } from '@angular/common';
import { Router } from '@angular/router';
import { OcrService } from '../../common/services/ocr.service';
import { PdfService } from '../../common/services/pdf.service';
import { VehicleDataService } from '../../common/services/vehicle-data.service';
import { SnackbarService } from '../../common/services/snackbar.service';
import { WebcamImage, WebcamInitError, WebcamModule } from 'ngx-webcam';
import { MATERIAL_MODULES } from '../../common/mat-shared/mat-shared.module';

@Component({
  selector: 'app-scanner-window',
  imports: [CommonModule, FormsModule, WebcamModule, ...MATERIAL_MODULES],
  templateUrl: './scanner-window.component.html',
  styleUrl: './scanner-window.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [UpperCasePipe]
})
export class ScannerWindowComponent {
  openCamera: boolean = false;
  vehicleNumber: string = '';
  mirrorImage: string = 'always';
  webcamImage: WebcamImage | null = null;
  trigger = new Subject<void>();
  webcamHeight: number = 0;
  webcamWidth: number = 0;
  isProcessing: boolean = false;

  constructor(
    private upperCasePipe: UpperCasePipe,
    private ocrService: OcrService,
    private pdfService: PdfService,
    private vehicleDataService: VehicleDataService,
    private snackbarService: SnackbarService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.adjustWebcamSize();
  }

  @HostListener('window:resize')
  adjustWebcamSize(): void {
    if (window.innerWidth <= 768) {
      this.webcamHeight = 250;
      this.webcamWidth = window.innerWidth - 50;
    } else {
      this.webcamHeight = 400;
      this.webcamWidth = 500;
    }
  }

  onOffCamera() {
    this.openCamera = !this.openCamera;
    this.webcamImage = null;
  }

  handleImage(webcamImage: WebcamImage): void {
    this.webcamImage = webcamImage;
  }

  get triggerObservable(): Observable<void> {
    return this.trigger.asObservable();
  }


  convertDataURLToBlob(dataUrl: string): Blob {
    const byteString = atob(dataUrl.split(',')[1]); // Decode base64 string
    const mimeString = dataUrl.split(',')[0].split(':')[1].split(';')[0]; // Extract MIME type
    const arrayBuffer = new ArrayBuffer(byteString.length);
    const uintArray = new Uint8Array(arrayBuffer);

    for (let i = 0; i < byteString.length; i++) {
      uintArray[i] = byteString.charCodeAt(i);
    }

    return new Blob([uintArray], { type: mimeString });
  }

  async submit() {
    if (this.isProcessing) {
      return;
    }

    if (!this.vehicleNumber) {
      if (this.openCamera && !this.webcamImage) {
        // Capture image
        this.trigger.next();
        this.openCamera = false;
      } else if (this.webcamImage) {
        // Process OCR
        this.isProcessing = true;
        const imageDataUrl = this.webcamImage.imageAsDataUrl;
        
        try {
          const imageBlob = this.convertDataURLToBlob(imageDataUrl);
          const text = await this.ocrService.performOCR(imageBlob);
          
          // Check if we got any text
          if (text && text.trim().length > 0) {
            this.vehicleNumber = this.upperCasePipe.transform(text.trim());
            
            // Show message based on text length
            if (text.length < 8) {
              this.snackbarService.openSnackBar(
                'Partial text extracted. Please verify and correct if needed.',
                5,
                'center',
                'top'
              );
            } else {
              this.snackbarService.openSnackBar(
                'Text extracted successfully! Please verify before saving.',
                3,
                'center',
                'top'
              );
            }
          } else {
            // No text extracted
            this.snackbarService.openSnackBar(
              'Could not extract text from image. Please enter manually.',
              5,
              'center',
              'top'
            );
            // Keep the image so user can see what was captured
          }
        } catch (error) {
          console.error('OCR failed', error);
          this.snackbarService.openSnackBar(
            'OCR processing failed. Please try again with better lighting or enter manually.',
            5,
            'center',
            'top'
          );
        } finally {
          this.isProcessing = false;
        }
      }
    } else {
      // Generate PDF and save
      await this.generateAndSavePdf();
    }
  }

  async generateAndSavePdf() {
    this.isProcessing = true;
    
    try {
      const vehicleNumberFormatted = this.upperCasePipe.transform(this.vehicleNumber);
      const imageDataUrl = this.webcamImage?.imageAsDataUrl;

      // Generate PDF
      const pdfBlob = await this.pdfService.generateVehiclePdf(vehicleNumberFormatted, imageDataUrl);

      // Download PDF
      this.pdfService.downloadPdf(pdfBlob, vehicleNumberFormatted);

      // Save to data service
      this.vehicleDataService.addEntry(vehicleNumberFormatted, imageDataUrl);

      // Show success message
      this.snackbarService.openSnackBar('PDF generated and entry saved successfully!', 3, 'center', 'top');

      // Reset form
      this.vehicleNumber = '';
      this.webcamImage = null;
      this.openCamera = false;

      // Optional: Navigate to scanned list after a short delay
      setTimeout(() => {
        this.router.navigate(['/scanned-list']);
      }, 2000);

    } catch (error) {
      console.error('PDF generation failed', error);
      this.snackbarService.openSnackBar('Failed to generate PDF. Please try again.', 5, 'center', 'top');
    } finally {
      this.isProcessing = false;
    }
  }

  handleInitError(error: WebcamInitError): void {
    if (error.mediaStreamError && error.mediaStreamError.name === "NotAllowedError") {
      console.warn("Camera access was not allowed by user!");
      this.snackbarService.openSnackBar('Camera access denied. Please grant permission.', 5, 'center', 'top');
    } else {
      console.warn("Camera initialization fails for some reason,");
      this.snackbarService.openSnackBar('Camera initialization failed. Please try again.', 5, 'center', 'top');
    }
    this.openCamera = false;
  }

  validateNumberPlate(text: string): boolean {
    const regex = /^[A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{4}$/;
    return regex.test(text);
  }

}