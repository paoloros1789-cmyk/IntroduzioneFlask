import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class FlaskService {
  constructor(private http: HttpClient) {}
getProfilo() {
  return this.http.get('https://fuzzy-parakeet-x5gj4p9j9459fvrvq-5000.app.github.dev/');
}
}
