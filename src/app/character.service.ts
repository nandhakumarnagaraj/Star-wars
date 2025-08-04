import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })

export class CharacterService {

  private baseUrl = 'https://swapi.dev/api';

  constructor(private http: HttpClient) {}

  getAllCharacters(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/people/`).pipe(
      switchMap((res) => {
        console.log(res);
        const people = res.results;
        const enriched = people.map((person:any) => this.enrichCharacter(person));
        return forkJoin(enriched);
      })
    );
  }

  getCharacterById(id: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/people/${id}/`).pipe(
      switchMap((person) => this.enrichCharacter(person))
    );
  }

  private enrichCharacter(person: any): Observable<any> {
    const species$ = person.species.length ? this.http.get(person.species[0]) : 'Human';
    const films$ = forkJoin(person.films.map((url: string) => this.http.get(url)));
    const starships$ = forkJoin(person.starships.map((url: string) => this.http.get(url)));

    return forkJoin([species$, films$, starships$]).pipe(
      map(([species, films, starships]) => {
        const filmsList= films as any[];
        const starships$List= films as any[];
        return {
          ...person,
          species: typeof species === 'string' ? species : (species as any).name,
          movies: filmsList.map((f: any) => f.title),
          spaceships: starships$List.map((s: any) => s.name),
        };
      })
    );
  }
}