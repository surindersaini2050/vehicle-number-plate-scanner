import { CommonModule } from '@angular/common';
import { MATERIAL_MODULES } from '../../mat-shared/mat-shared.module';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  imports: [CommonModule, ...MATERIAL_MODULES],
})
export class HeaderComponent implements OnInit {
  @Input() parentRef: any;
  @Output() toggleClick = new EventEmitter<any>();

  ngOnInit(): void { }

}
