import { Component, OnInit } from '@angular/core';
import { IdleTimeoutService } from '../../services/idle-timeout.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit{

  constructor(private idleService:IdleTimeoutService){}


  ngOnInit(): void {
      this.idleService.stopWatching(); // Stop old timer
  this.idleService.resetTimer();   // Reset counter
  this.idleService.startWatching(); // Start fresh
    
  }

  logout(){
this.idleService.logoutUser();
  }
}
