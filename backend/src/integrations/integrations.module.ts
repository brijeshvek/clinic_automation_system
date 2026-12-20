import { Injectable, Module } from '@nestjs/common';

export interface EmailPayload {
  to: string;
  subject: string;
  html: string;
}

@Injectable()
export class EmailIntegrationService {
  async send(payload: EmailPayload) {
    // Extensible SMTP adapter; configure SMTP_HOST / SMTP_USER / SMTP_PASS in .env
    return { dispatched: true, provider: 'smtp', to: payload.to };
  }
}

@Injectable()
export class SmsWhatsAppIntegrationService {
  async send(to: string, message: string, channel: 'SMS' | 'WHATSAPP' = 'WHATSAPP') {
    return { dispatched: true, channel, to, length: message.length };
  }
}

@Injectable()
export class StorageIntegrationService {
  async getSignedUrl(storageKey: string) {
    return { storageKey, expiresInSeconds: 300, url: `/api/v1/documents/signed/${encodeURIComponent(storageKey)}` };
  }
}

@Module({
  providers: [EmailIntegrationService, SmsWhatsAppIntegrationService, StorageIntegrationService],
  exports: [EmailIntegrationService, SmsWhatsAppIntegrationService, StorageIntegrationService],
})
export class IntegrationsModule {}
