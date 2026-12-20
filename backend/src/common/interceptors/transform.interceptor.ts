import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<T, unknown> {
  intercept(_context: ExecutionContext, next: CallHandler): Observable<unknown> {
    return next.handle().pipe(
      map((payload: unknown) => {
        if (
          payload &&
          typeof payload === 'object' &&
          'success' in (payload as Record<string, unknown>)
        ) {
          return payload;
        }
        if (
          payload &&
          typeof payload === 'object' &&
          'data' in (payload as Record<string, unknown>) &&
          'meta' in (payload as Record<string, unknown>)
        ) {
          const p = payload as { data: unknown; meta: unknown; message?: string };
          return {
            success: true,
            message: p.message || 'Operation completed successfully',
            data: p.data,
            meta: p.meta,
          };
        }
        return {
          success: true,
          message: 'Operation completed successfully',
          data: payload ?? {},
          meta: {},
        };
      }),
    );
  }
}
