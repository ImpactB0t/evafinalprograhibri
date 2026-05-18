import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { RouterLink } from '@angular/router';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonList,
  IonItem,
  IonLabel,
  IonImg
} from '@ionic/angular/standalone';

import { AlertController } from '@ionic/angular';

import { AvisosService } from '../../services/avisos.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,

  imports: [
    CommonModule,
    RouterLink,

    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonList,
    IonItem,
    IonLabel,
    IonImg
  ]
})

export class HomePage {

  constructor(
    public avisosService: AvisosService,
    private alertController: AlertController
  ) {}

  async eliminar(id: number) {

    const alert = await this.alertController.create({

      header: 'Confirmar',

      message: '¿Desea eliminar la publicación?',

      buttons: [

        'Cancelar',

        {
          text: 'Eliminar',

          handler: async () => {
            await this.avisosService.eliminarAviso(id);
          }

        }

      ]

    });

    await alert.present();

  }

}