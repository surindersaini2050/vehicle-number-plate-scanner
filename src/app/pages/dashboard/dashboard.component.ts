import { CommonModule } from "@angular/common";
import { Component, OnInit, signal, ChangeDetectionStrategy } from "@angular/core";
import { RouterLink } from "@angular/router";
import { MATERIAL_MODULES } from "../../common/mat-shared/mat-shared.module";
import { VehicleDataService, VehicleEntry } from "../../common/services/vehicle-data.service";
import { PdfService } from "../../common/services/pdf.service";
import { SnackbarService } from "../../common/services/snackbar.service";

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink, ...MATERIAL_MODULES],
  templateUrl: './dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  entries = signal<VehicleEntry[]>([]);
  
  constructor(
    private vehicleDataService: VehicleDataService,
    private pdfService: PdfService,
    private snackbarService: SnackbarService
  ) { }
  
  ngOnInit(): void {
    this.loadEntries();
  }

  loadEntries(): void {
    this.entries.set(this.vehicleDataService.getEntries());
  }

  async downloadPdf(entry: VehicleEntry): Promise<void> {
    try {
      const pdfBlob = await this.pdfService.generateVehiclePdf(entry.vehicleNumber, entry.imageDataUrl);
      this.pdfService.downloadPdf(pdfBlob, entry.vehicleNumber);
      this.snackbarService.openSnackBar('PDF downloaded successfully!', 3, 'center', 'top');
    } catch (error) {
      console.error('Failed to download PDF:', error);
      this.snackbarService.openSnackBar('Failed to download PDF', 5, 'center', 'top');
    }
  }

  deleteEntry(entry: VehicleEntry): void {
    if (confirm(`Are you sure you want to delete the entry for ${entry.vehicleNumber}?`)) {
      this.vehicleDataService.deleteEntry(entry.id);
      this.loadEntries();
      this.snackbarService.openSnackBar('Entry deleted successfully', 3, 'center', 'top');
    }
  }

  clearAll(): void {
    if (confirm('Are you sure you want to delete all entries? This cannot be undone.')) {
      this.vehicleDataService.clearAll();
      this.loadEntries();
      this.snackbarService.openSnackBar('All entries cleared', 3, 'center', 'top');
    }
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleString();
  }

}
