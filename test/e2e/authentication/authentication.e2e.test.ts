import {afterAllE2e, beforeAllE2e, TEST_USERS} from "@test/e2e/lifecycle";
import request from "supertest";
import {app} from "@app";

describe('Authentication Test - POST /auth', () => {
    beforeAll(async () => {
        await beforeAllE2e();
    })

    afterAll(async () => {
        await afterAllE2e();
    });

    it('should authenticate user with valid credentials', async () => {
        const res = await request(app)
            .post('/api/v1/auth')
            .send({
                username: TEST_USERS.admin.username,
                password: TEST_USERS.admin.password
            });

        expect(res.status).toBe(200);
        expect(res.body.token).toBeDefined();
    });

    it('should return 401 for invalid credentials', async () => {
        const res = await request(app)
            .post('/api/v1/auth')
            .send({
                username: TEST_USERS.admin.username,
                password: 'wrongpassword'
            });

        expect(res.status).toBe(401);
        expect(res.body.token).toBeUndefined();
    });

    it('should return 400 for missing credentials', async () => {
        const res = await request(app)
            .post('/api/v1/auth')
            .send({});

        expect(res.status).toBe(400);
    });

    it('should return 400 for missing username', async () => {
        const res = await request(app)
            .post('/api/v1/auth')
            .send({ password: TEST_USERS.admin.password });

        expect(res.status).toBe(400);
    });

    it('should return 401 for missing password', async () => {
        const res = await request(app)
            .post('/api/v1/auth')
            .send({ username: TEST_USERS.admin.username });

        expect(res.status).toBe(401);
    });

    it('should return 404 for non-existent user', async () => {
        const res = await request(app)
            .post('/api/v1/auth')
            .send({
                username: 'nonexistentuser',
                password: 'somepassword'
            });

        expect(res.status).toBe(404);
    });
})