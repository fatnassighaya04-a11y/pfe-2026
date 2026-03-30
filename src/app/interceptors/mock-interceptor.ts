import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpResponse, HttpEventType } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable()
export class MockInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (req.url.includes('/documents/upload') && req.method === 'POST') {
      // Simule une réponse d'upload
      const formData = req.body as FormData;
      const file = formData.get('file') as File;

      return of(
        new HttpResponse({
          status: 200,
          body: { id: Date.now(), fileName: file.name, status: 'uploaded' }
        })
      ).pipe(delay(1500)); // délai simulé
    }
    // Pour les autres requêtes, passe au vrai backend (ou autre mock)
    return next.handle(req);
  }
}
