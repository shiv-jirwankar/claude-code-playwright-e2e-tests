import { test, expect } from '@playwright/test';

test.use({ baseURL: 'https://reqres.in' });

test.describe('Public REST API - ReqRes', () => {
  test('GET /api/users?page=2 should return 200 with paginated users', async ({ request }) => {
    const response = await request.get('/api/users?page=2');

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toMatchObject({ page: 2 });
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.data.length).toBeGreaterThan(0);
    body.data.forEach((user: unknown) => {
      expect(user).toMatchObject({
        id: expect.any(Number),
        email: expect.any(String),
        first_name: expect.any(String),
      });
    });
  });

  test('GET /api/users/1 should return single user details', async ({ request }) => {
    const response = await request.get('/api/users/1');

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.data.id).toBe(1);
    expect(body.data).toMatchObject({
      id: 1,
      email: expect.any(String),
      first_name: expect.any(String),
      last_name: expect.any(String),
    });
  });

  test('GET /api/users/999 should return 404 for non-existent user', async ({ request }) => {
    const response = await request.get('/api/users/999');

    expect(response.status()).toBe(404);
  });

  test('POST /api/users should create a user and return 201', async ({ request }) => {
    const response = await request.post('/api/users', {
      data: { name: 'Test Automation', job: 'QA Engineer' },
    });

    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body).toMatchObject({
      name: 'Test Automation',
      job: 'QA Engineer',
      id: expect.any(String),
      createdAt: expect.any(String),
    });
  });

  test('PUT /api/users/2 should update user and return 200', async ({ request }) => {
    const response = await request.put('/api/users/2', {
      data: { name: 'Updated Name', job: 'Senior QA' },
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toMatchObject({
      name: 'Updated Name',
      job: 'Senior QA',
      updatedAt: expect.any(String),
    });
  });

  test('DELETE /api/users/2 should return 204', async ({ request }) => {
    const response = await request.delete('/api/users/2');

    expect(response.status()).toBe(204);
  });
});
