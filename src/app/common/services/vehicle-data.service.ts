import { Injectable, signal } from '@angular/core';

export interface VehicleEntry {
  id: string;
  vehicleNumber: string;
  timestamp: Date;
  imageDataUrl?: string;
  pdfGenerated: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class VehicleDataService {
  private entries = signal<VehicleEntry[]>([]);
  
  // Readonly signal for consumers
  readonly entries$ = this.entries.asReadonly();

  constructor() {
    // Load from localStorage on initialization
    this.loadFromStorage();
  }

  addEntry(vehicleNumber: string, imageDataUrl?: string): VehicleEntry {
    const newEntry: VehicleEntry = {
      id: this.generateId(),
      vehicleNumber,
      timestamp: new Date(),
      imageDataUrl,
      pdfGenerated: true
    };

    const currentEntries = this.entries();
    this.entries.set([newEntry, ...currentEntries]);
    this.saveToStorage();
    
    return newEntry;
  }

  getEntries(): VehicleEntry[] {
    return this.entries();
  }

  getEntryById(id: string): VehicleEntry | undefined {
    return this.entries().find(entry => entry.id === id);
  }

  deleteEntry(id: string): void {
    const filtered = this.entries().filter(entry => entry.id !== id);
    this.entries.set(filtered);
    this.saveToStorage();
  }

  clearAll(): void {
    this.entries.set([]);
    this.saveToStorage();
  }

  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  private saveToStorage(): void {
    try {
      const data = this.entries().map(entry => ({
        ...entry,
        timestamp: entry.timestamp.toISOString()
      }));
      localStorage.setItem('vehicleEntries', JSON.stringify(data));
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
    }
  }

  private loadFromStorage(): void {
    try {
      const stored = localStorage.getItem('vehicleEntries');
      if (stored) {
        const data = JSON.parse(stored);
        const entries = data.map((entry: any) => ({
          ...entry,
          timestamp: new Date(entry.timestamp)
        }));
        this.entries.set(entries);
      }
    } catch (error) {
      console.error('Failed to load from localStorage:', error);
    }
  }
}
