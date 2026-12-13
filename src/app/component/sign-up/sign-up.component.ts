import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CustomRegex } from 'src/app/const/validators.patter';
import { EmpIdValidators } from '../validators/empId-Validators';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss']
})
export class SignUpComponent implements OnInit {
submittedData: any = null;
  signUpForm !: FormGroup
  constructor() { }

  ngOnInit(): void {
    this.createSignUpForm()
  }

    createSignUpForm(){
      this.signUpForm = new FormGroup({
        username: new FormControl(null,
          [Validators.required,Validators.minLength(5),Validators.maxLength(12),Validators.pattern(CustomRegex.username)]
        ),
        email: new FormControl(null, [Validators.required, Validators.pattern(CustomRegex.email)]),
        empId: new FormControl(null, [Validators.required, EmpIdValidators.isEmpIdValid])
      })
    }

    get f(){
      return this.signUpForm.controls
    }

    onSignUp(){
      if (this.signUpForm.invalid) {
    this.signUpForm.markAllAsTouched();
    return;
    }
    this.submittedData = this.signUpForm.value;

    this.signUpForm.reset(); 
}

}