import { Injectable } from '@angular/core';
import { HttpService } from './http.service';
import { environment } from '@environments/environment';
import { Observable, tap } from 'rxjs';
import { BodyUser, LoadingMessages, User, UserSession } from '@core/models';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  
  private userUri = '/user';
  private sessionsUri = '/sessions';

  constructor(private http: HttpService
  ) {}

  registerUser(user: BodyUser) {

    return this.http
      .post(this.userUri, 
            environment.apiUrl,
            user, 
            null,
            true,
            true,).pipe(tap(response => !environment.production
                                        && console.log('register user: ', response)));
  }

}
