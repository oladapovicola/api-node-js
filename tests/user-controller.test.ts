// tests/api.spec.ts
import { test, expect } from '@playwright/test';
let baseURL: string = 'http://localhost:3000/users';

test.describe('User management API for empty users', () => {

    test('GET/ - should return empty array when no users', async ({ request }) => {
        const response = await request.get(`${baseURL}`);
        expect(response.status()).toBe(200);
        const responseBody = await response.text()
        expect(responseBody).toBe('[]');
    });
});


    test.describe('User management API for existing users', () => {

    test.skip('GET /:id -  should return a user by ID', async ({ request }) => {
        const response = await request.get(`${baseURL}`+'/82');
        expect(response.status()).toBe(200);
        const responseBody = await response.json()
        expect(responseBody.id).toBe(82);
    });

    test.skip('GET /:id - should return 404 if user not found', async ({ request }) => {
        const response = await request.get(`${baseURL}`+'/87');
        expect(response.status()).toBe(404);

    });

    test('POST / - should add a new user', async ({ request }) => {
       //creation
        const responseUserCreation = await request.post(`${baseURL}`);
        expect(responseUserCreation.status()).toBe(201);
        const responseBodyUserCreation = await responseUserCreation.json()
        expect(responseBodyUserCreation.id).toBeDefined();


    });

    test('DELETE /:ID - should delete a user by ID', async ({ request }) => {
        const responseUserCreation = await request.post(`${baseURL}`);
        expect(responseUserCreation.status()).toBe(201);
        const responseBodyUserCreation = await responseUserCreation.json()
        expect(responseBodyUserCreation.id).toBeDefined();
        const userId = responseBodyUserCreation.id
        // deleting
        const response = await request.delete(`${baseURL}`+ '/' + userId);
        expect(response.status()).toBe(200);
    });

    test('DELETE /:id - should return 404 if user not found', async ({ request }) => {
        // create id
        const responseUserCreation = await request.post(`${baseURL}`);
        expect(responseUserCreation.status()).toBe(201);
        const responseBodyUserCreation = await responseUserCreation.json()
        expect(responseBodyUserCreation.id).toBeDefined();
        const userId = responseBodyUserCreation.id
        //

        // delete id
        const responseDeletionOne = await request.delete(`${baseURL}`+ '/' + userId);
        expect(responseDeletionOne.status()).toBe(200);

        // delete id
        const responseDelectionTwo = await request.delete(`${baseURL}`+ '/' + userId);
        expect(responseDelectionTwo.status()).toBe(404);
    });


});
