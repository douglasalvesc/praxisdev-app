import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { compassOutline, addCircleOutline, folderOpenOutline } from 'ionicons/icons'; // Adicionado folderOpen

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class TabsPage {
  constructor() {
    addIcons({ compassOutline, addCircleOutline, folderOpenOutline });
  }
}