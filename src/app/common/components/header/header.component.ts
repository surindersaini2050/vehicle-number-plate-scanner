import { CommonModule } from '@angular/common';
import { MATERIAL_MODULES } from '../../mat-shared/mat-shared.module';
import { Component, EventEmitter, Input, OnInit, Output, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [CommonModule, ...MATERIAL_MODULES],
})
export class HeaderComponent implements OnInit {
  @Input() parentRef: any;
  @Output() toggleClick = new EventEmitter<any>();

  ngOnInit(): void { }

}
