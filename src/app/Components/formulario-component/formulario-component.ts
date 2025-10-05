import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-formulario-component',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulario-component.html',
  styleUrl: './formulario-component.css'
})
export class FormularioComponent {
  formulario!: FormGroup;
  datosUsuario: any = null;
  @ViewChild('nombreInput') nombreInput!: ElementRef;

  constructor(private fb:FormBuilder){
    this.formulario = this.fb.group({
    nombre:['', Validators.required],
    apellido:['', Validators.required],
    edad: ['', [Validators.required, Validators.min(1)]],
  });
  }
  


  

  onSubmit(){
    if(this.formulario.valid){
      this.datosUsuario = {...this.formulario.value};
      this.formulario.reset();

      setTimeout(() => {
        this.nombreInput.nativeElement.focus();
      });
    }else{
      alert("Completa los campos")
    }
  }

  cerrarDatos(){
    this.datosUsuario = null;
    this.formulario.reset();

    setTimeout(() => {
      this.nombreInput.nativeElement.focus();
    });
  }  

}
