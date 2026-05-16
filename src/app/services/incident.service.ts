import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class IncidentService {
  private apiUrl = 'http://localhost:3000/api/incidents';

  constructor(private http: HttpClient) { }

  createIncident(incidentData: any): Observable<any> {
    return this.http.post(this.apiUrl, incidentData);
  }

  getMyIncidents(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/me`);
  }

  getAllIncidents(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  updateIncidentStatus(id: string, estado: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/status`, { estado });
  }

  deleteIncident(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
