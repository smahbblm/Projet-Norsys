import { Component , OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import  {FormGroup,FormBuilder,Validators} from "@angular/forms"
import { AuthService}  from '../../services/authen/authservice.service';
import { LoginData} from '../../models/auth.model';
import {User}  from '../../models/user.model';
import{MatToolbarModule} from '@angular/material/toolbar';
import {ReactiveFormsModule} from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';

import {MatButtonModule} from "@angular/material/button";
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import{MatCardModule}  from  "@angular/material/card";
import{MatInputModule} from "@angular/material/input";
import { MatFormFieldModule } from '@angular/material/form-field';


import { RouterModule } from '@angular/router';
import { HttpClientModule, HttpClient } from '@angular/common/http';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [

      HttpClientModule,
      MatCheckboxModule,
      MatRadioModule,
      MatInputModule,
      ReactiveFormsModule,
      RouterModule,
      CommonModule,
      MatToolbarModule,
      MatButtonModule,
      MatIconModule,
      MatMenuModule,
      MatSidenavModule,
      MatListModule,
      MatCardModule,
      MatFormFieldModule

    ],

  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {

 connexionForm: FormGroup;
 private submitted = false;
 loginError: string ='';
 isLoading = false;

 constructor(
   private fb:FormBuilder,
   private authService: AuthService,

   ){
  console.log("le constructeur du componente");
   this.connexionForm=this.fb.group({
     email :['',[Validators.required,Validators.email]],
     password:['',[Validators.required,Validators.minLength(3)]],
     remember:[false]
     });
 }
 ngOnInit() {
   console.log("cette methode exécute automatiquement après le conscruteur de la class");
 }

 hasError( fieldName:string): boolean {
   const field=this.connexionForm.get(fieldName);
       return !!(field?.invalid && (field.dirty || field.touched || this.submitted ));
   }

 getErrorMessage(fieldName:string): String {
    const field = this.connexionForm.get(fieldName);
    if(fieldName==="email" ){
      if(field?.hasError('required')){
        return `le champ ${fieldName} est obligatoire  `;
      }else if(field?.hasError('email')) {
        return `format incorrect`;
      }
    }
    if(fieldName==="password"){
      if(field?.hasError('required') ){
        return `le champ ${fieldName}  est obligatoire `;
      }else if(field?.hasError('minlength')) {
        return  `le champ ${fieldName} doit contenire  3 caractèrs `;
      }
    }
    return "";
 }

onSubmit() {
  console.log("====Méthode applée====");
  this.submitted = true;
  console.log("le formulaire est envoyé");
  this.loginError = '';
   if(this.connexionForm.valid){
    this.isLoading=true;
    console.log("le formulaire est envoyé") ;

     const loginData: LoginData = this.connexionForm.value;
      console.log("Données de connexion:",loginData);

      this.authService.login(loginData).subscribe({
        next:(response: any)=>{
          console.log("connexion réussie:",response);
          if(response.user && response.token){
            this.authService.saveUser(response.user,response.token);

          }
          this.isLoading = false;
        },
        error:(error) =>{
          console.log("Error de connexion:",error);
          this.loginError= "Email ou mot de passe incorrect";
          this.isLoading=false;
          }
          });
        }else{
          console.log("Formulair invalide");
        }
      }

}
