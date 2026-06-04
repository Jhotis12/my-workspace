import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { ApiService } from './api';

describe('ApiService', () => {
  let service: ApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    service = TestBed.inject(ApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
    const req = httpMock.expectOne('https://rickandmortyapi.com/api/character');
    expect(req.request.method).toBe('GET');
    req.flush({ results: [] });
  });

  it('should fetch characters on resource change', () => {
    const req = httpMock.expectOne('https://rickandmortyapi.com/api/character');
    req.flush({ results: [{ id: 1, name: 'Rick', species: 'Human', status: 'Alive' }] });
    expect(service.records().length).toBe(1);
    expect(service.loading()).toBe(false);
  });

  it('should set errorMessage on HTTP error', () => {
    const req = httpMock.expectOne('https://rickandmortyapi.com/api/character');
    req.error(new ProgressEvent('Network error'));
    expect(service.loading()).toBe(false);
    expect(service.errorMessage()).toBe('Error de conexión con el multiverso.');
  });
});
