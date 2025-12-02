import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {

  name  = new FormControl();
  password = new FormControl();
  email = new FormControl();

  showCredentials(){
    console.log(this.name.value, this.email.value);
  }

}
