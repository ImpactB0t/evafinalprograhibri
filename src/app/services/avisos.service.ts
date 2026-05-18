import { Injectable } from '@angular/core';

import { Preferences } from '@capacitor/preferences';

import { Aviso } from '../interfaces/aviso.interface';

@Injectable({
  providedIn: 'root'
})

export class AvisosService {

  avisos: Aviso[] = [];

  constructor() {
    this.cargarAvisos();
  }

  async guardarAviso(aviso: Aviso) {

    this.avisos.unshift(aviso);

    await Preferences.set({
      key: 'avisos',
      value: JSON.stringify(this.avisos)
    });

  }

  async cargarAvisos() {

    const { value } = await Preferences.get({
      key: 'avisos'
    });

    if (value) {
      this.avisos = JSON.parse(value);
    }

  }

  async eliminarAviso(id: number) {

    this.avisos = this.avisos.filter(
      aviso => aviso.id !== id
    );

    await Preferences.set({
      key: 'avisos',
      value: JSON.stringify(this.avisos)
    });

  }

}