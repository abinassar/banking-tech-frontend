import { Injectable } from '@angular/core';
import { HttpService } from '@core/services';
import { map, Observable, tap } from 'rxjs';
import { CryptoCurrency } from '../models/crypto-currency';
import { environment } from '@environments/environment';
import { LoadingMessages } from '@core/models';

@Injectable({
  providedIn: 'root'
})
export class CurrencyService {

  constructor(private http: HttpService) { }

  getCryptoCurrencies(): Observable<CryptoCurrency[]> {

    return this.http
               .get("",
                    environment.cryptoCurrencyUrl,
                    null,
                    true,
                    true,
                    LoadingMessages.GETTING_CRYPTO_CURRENCIES)
               .pipe(map((response) => response),
                     tap(response => 
                        !environment.production 
                        && console.log('getCryptoCurrencies: ', response))
                     );

  }

}
