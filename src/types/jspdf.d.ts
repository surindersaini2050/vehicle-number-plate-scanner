// Temporary type declaration for jsPDF until npm install is run
// This file can be deleted after running: npm install

declare module 'jspdf' {
  export interface jsPDFOptions {
    orientation?: 'portrait' | 'landscape';
    unit?: 'pt' | 'px' | 'in' | 'mm' | 'cm' | 'ex' | 'em' | 'pc';
    format?: string | number[];
    compress?: boolean;
    precision?: number;
    userUnit?: number;
  }

  export class jsPDF {
    constructor(options?: jsPDFOptions);
    
    text(text: string, x: number, y: number, options?: any): jsPDF;
    setFontSize(size: number): jsPDF;
    setFont(fontName: string, fontStyle: string): jsPDF;
    setTextColor(r: number, g: number, b: number): jsPDF;
    setTextColor(gray: number): jsPDF;
    setLineWidth(width: number): jsPDF;
    line(x1: number, y1: number, x2: number, y2: number): jsPDF;
    addImage(
      imageData: string | HTMLImageElement | HTMLCanvasElement | Uint8Array,
      format: string,
      x: number,
      y: number,
      width: number,
      height: number,
      alias?: string,
      compression?: string,
      rotation?: number
    ): jsPDF;
    output(type: 'blob'): Blob;
    output(type: 'datauristring'): string;
    output(type: 'arraybuffer'): ArrayBuffer;
    
    internal: {
      pageSize: {
        getWidth(): number;
        getHeight(): number;
      };
    };
  }

  export default jsPDF;
}
