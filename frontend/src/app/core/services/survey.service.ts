import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Survey {
  id: number;
  name: string;
  createdAt: string;
  responses: number;
  status: 'active' | 'closed';
  link: string;
}

@Injectable({ providedIn: 'root' })
export class SurveyService {
  private readonly api = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  getSurveys(): Observable<Survey[]> {
    return this.http.get<Survey[]>(`${this.api}/surveys`);
  }

  getSurvey(id: number): Observable<Survey> {
    return this.http.get<Survey>(`${this.api}/surveys/${id}`);
  }

  createSurvey(data: Partial<Survey>): Observable<Survey> {
    return this.http.post<Survey>(`${this.api}/surveys`, data);
  }

  updateSurvey(id: number, data: Partial<Survey>): Observable<Survey> {
    return this.http.put<Survey>(`${this.api}/surveys/${id}`, data);
  }

  deleteSurvey(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/surveys/${id}`);
  }
}
