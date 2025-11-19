import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Clinica } from '../../modelos/clinica';
import { ClinicaService } from '../../servicios/clinica.service';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-formulario-clinica',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formulario-clinica.component.html',
  styleUrl: './formulario-clinica.component.css'
})
export class FormularioClinicaComponent {
}

export class FormularioClinicaComponent {

  clinica: Clinica = {
    nombre: '',
    direccion: '',
    telefono: '',
    ciudad: ''
  };

  constructor(
    private clinicaService: ClinicaService,
    private router: Router
  ) { }

  guardarClinica(): void {
    this.clinicaService.crearClinica(this.clinica)
      .then(() => {
        alert('Clínica creada correctamente');
        this.router.navigate(['/clinicas']);
      })
      .catch(error => {
        console.error('Error al crear clínica', error);
      });
  }
}
