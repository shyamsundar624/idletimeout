import { Injectable, NgZone } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class IdleTimeoutService {

 private idleTime: number = 0;
  private readonly timeoutSeconds: number = 10; // 10 seconds for demo
  private interval: any;
  private listenersBound = false;

  constructor(private zone: NgZone, private router: Router) {}

  startWatching() {
    console.log("Timer Start")
    this.resetTimer();

    this.zone.runOutsideAngular(() => {
      this.interval = setInterval(() => {
        this.idleTime++;
        if (this.idleTime >= this.timeoutSeconds) {
          clearInterval(this.interval);
          this.zone.run(() => {
            const modal = document.getElementById('sessionExpiry');
            if (modal) {
              (window as any).jQuery(modal).modal('show');
            }
          });
        }
      }, 1000);
    });

    if (!this.listenersBound) {
      ['mousemove', 'keydown', 'scroll', 'click'].forEach(event =>
        document.addEventListener(event, () => this.resetTimer())
      );
      this.listenersBound = true;
    }

    }

  resetTimer() {
    this.idleTime = 0;
  }

  stopWatching() {
    console.log("Stopped timer")
    clearInterval(this.interval);
    ['mousemove', 'keydown', 'scroll', 'click'].forEach(event =>
      document.removeEventListener(event, () => this.resetTimer())
    );
    this.listenersBound = false;
  }

  logoutUser() {
    this.stopWatching();
    this.router.navigate(['/login']);
  }
}
