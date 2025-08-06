import { Component, inject } from '@angular/core';
import { ScreenService } from '../../Services/screen-service';

@Component({
  selector: 'app-bottom-content',
  imports: [],
  templateUrl: './bottom-content.html',
  styleUrl: './bottom-content.scss'
})
export class BottomContent {
  screen = inject(ScreenService)
}

