import { Routes } from '@angular/router';
import { FormularioComponent } from './Components/formulario-component/formulario-component';
import { Portada } from './Components/portada/portada';
//import { UserProfile } from './components/user-profile/user-profile'; 
//import { CompoPadreComponent } from './components/compo-padre-component/compo-padre-component'; 
//import { AcercaComponent } from './components/acerca-component/acerca-component'; 

export const routes: Routes = [
  { path: '', redirectTo: '/portada', pathMatch: 'full' }, // redirección inicial
  { path: 'portada', component: Portada},
  { path: 'home', component: FormularioComponent },
  { path: '**', redirectTo: '/portada' } // ruta por defecto si no existe
];