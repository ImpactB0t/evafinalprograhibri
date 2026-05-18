import { Component } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonInput,
  IonTextarea,
  IonButton,
  IonImg
} from '@ionic/angular/standalone';

import { CommonModule } from '@angular/common';

import { Camera, CameraResultType } from '@capacitor/camera';

import { AvisosService } from '../../services/avisos.service';

import { Router } from '@angular/router';

@Component({
  selector: 'app-crear-aviso',
  templateUrl: './crear-aviso.page.html',
  styleUrls: ['./crear-aviso.page.scss'],
  standalone: true,

  imports: [
    CommonModule,
    ReactiveFormsModule,

    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonInput,
    IonTextarea,
    IonButton,
    IonImg
  ]
})
export class CrearAvisoPage {

  imagen = '';

  formulario = this.fb.group({
    titulo: ['', [Validators.required, Validators.minLength(5)]],
    descripcion: ['', [Validators.required, Validators.minLength(20)]]
  });

  constructor(
    private fb: FormBuilder,
    private avisosService: AvisosService,
    private router: Router
  ) {}

  async tomarFoto() {

    const image = await Camera.getPhoto({
      quality: 90,
      resultType: CameraResultType.DataUrl
    });

    this.imagen = image.dataUrl || '';
  }

  async guardar() {

    if (this.formulario.invalid || !this.imagen) {
      this.formulario.markAllAsTouched();
      return;
    }

    const aviso = {
      id: Date.now(),
      titulo: this.formulario.value.titulo || '',
      descripcion: this.formulario.value.descripcion || '',
      fecha: new Date().toISOString(),
      imagen: this.imagen
    };

    await this.avisosService.guardarAviso(aviso);

    this.router.navigate(['/home']);
  }

}