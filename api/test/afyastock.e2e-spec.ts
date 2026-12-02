import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';

const e2e = process.env.RUN_E2E === '1' && process.env.DATABASE_URL ? describe : describe.skip;

e2e('AfyaStock critical HTTP flows', () => {
  let app: INestApplication;
  beforeAll(async () => {
    const { AppModule } = await import('../src/app.module');
    const module = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = module.createNestApplication();
    await app.init();
  });
  afterAll(() => app?.close());
  it('serves public medicine availability search', () => request(app.getHttpServer()).get('/medicines/availability').expect(200));
  it('rejects inventory changes without authentication', () => request(app.getHttpServer()).post('/inventory/movements').send({}).expect(401));
});
