import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IdleTimeoutService } from '../../services/idle-timeout.service';
import * as bootstrap from 'bootstrap';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
constructor(private router:Router,private idleService:IdleTimeoutService){}

login(){
  //(window as any).jQuery('#sessionExpiry').modal('hide');

  const modalEl = document.getElementById('sessionExpiry');
  if (modalEl) {
    const modalInstance = bootstrap.Modal.getInstance(modalEl) 
      || new bootstrap.Modal(modalEl);
    modalInstance.hide();
  }
   // Reset any previous timers
    this.idleService.stopWatching();
    this.idleService.resetTimer();
  this.router.navigate(['/home']);
}
}
