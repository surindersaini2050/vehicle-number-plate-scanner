import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MATERIAL_MODULES } from '../../mat-shared/mat-shared.module';

@Component({
  selector: 'app-footer',
  imports: [CommonModule, ...MATERIAL_MODULES],
  templateUrl: './footer.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './footer.component.scss'
})
export class FooterComponent {

}
