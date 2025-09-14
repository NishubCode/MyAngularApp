import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { MyService } from './my';

describe('MyService', () => {
  let service: MyService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [MyService]
    });
    service = TestBed.inject(MyService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch data from API and verify request details', () => {
    const mockResponse = { id: 1, name: 'Nishu' };

    service.getData().subscribe(data => {
      expect(data).toEqual(mockResponse);
      expect(data.id).toBe(1);
      expect(data.name).toBe('Nishu');
    });

    const req = httpMock.expectOne('/api/data');
    expect(req.request.method).toBe('GET');
    expect(req.request.url).toBe('/api/data');

    httpMock.expectNone('/api/other');

    req.flush(mockResponse);
  });
});   // 👈 ye closing curly describe() ke liye zaroori hai
