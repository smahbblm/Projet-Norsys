
import { Injectable } from '@angular/core';
/*  svp  ça signfier que  cette classe peux etre injecter dans d'autre class pour  realiser  un tell service*/
import { HttpClient }  from '@angular/common/http';
import {Observable}  from 'rxjs';

//import des modèles depuis le dossier models
import {
  LoginData,
  RegisterData,
  AuthResponse,
  } from '../../models/auth.model';
import{User} from '../../models/user.model';

@Injectable({
  providedIn: 'root' /* signifier que l'app utilise une seule instance*/
})

export class AuthService {
    private apiUrl = 'http://localhost:3000/api';//URL de votre API

//Httpclient : est une service frontend  qui permet a mon application  frontend  d'envoié des requette vers  le backend


  constructor(private http: HttpClient) { }

  //methode pour  la connexion
  //HttpHeaders  :  est une class angular qui permet de construire les entets  des requettes https qu'on voi

  login(logindata: LoginData) {
        //logindata  c'est l'objet de type LoginData quand on doit envoiyé  au serveur

        //l'envoie  de la requtte post
        return this.http.post(this.apiUrl+'/login',logindata);
        }
        //méthode pour sauvegarder les informations utilisateur
        saveUser(user:any,token:string){
          //Sauvegarder dans le localStorage du navigateur
          localStorage.setItem('user',JSON.stringify(user));
          localStorage.setItem('token',token);
          console.log('utilisateur  sauvegadé:',user);
          }
        //méthode pour récupérer l'utilisateur connecté
        getCurrentUser(){
          const user = localStorage.getItem('user');
          if(user){
            return JSON.parse(user);
          }
          return null;
        }

        //méthode  pour vérifier si l'utilisateur  est connecté il va basé sur la méthode qui nous informe
         isloggedIn():boolean{
           const user = this.getCurrentUser();//user doit contenir soit null soit l'utilisateur  connecter
           return (user !== null);//true si connecté , false sinon
         }

          //Méthode pour se déconnecter

          logout(){
            //cette méthode  est fait pour se déconnecter l'utilisateur
            localStorage.removeItem('user');
            localStorage.removeItem('token');
            console.log('Utilisateur déconnecté');
          }

  }



