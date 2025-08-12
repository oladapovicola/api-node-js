import { test, expect } from '@playwright/test';
let baseURL: string = 'http://localhost:3000/users';

test.describe('User management API with loop', () => {

    test.beforeEach(async ({ request }) => {
        // get all users
        const response = await request.get(`${baseURL}`);
        const responseBody = await response.json()
        // get the number of objects in the array returned
        const numberOfObjects = responseBody.length;
        console.log('numberOfObjects:', numberOfObjects);

        // create an empty array to store all user ID
        let userIDArray: number [] = [];


        // loop through all users and store their ID in an array
        for (let i = 0; i < numberOfObjects; i++) {
            // get user ID from the response
            let userID = responseBody[i].id;
            // push is used to add elements to the end of an array
            userIDArray.push(userID);
        }

        // delete all users in a loop using previously created array
        for (let i = 0; i < numberOfObjects; i++) {
            console.log(`Deleting user with ID: ${userIDArray[i]}`);
            // delete user by id
            let response = await request.delete(`${baseURL}/${userIDArray[i]}`);
            // validate the response status code
            expect.soft(response.status()).toBe(200);
        }

        // verify that all users are deleted
        const responseAfterDelete = await request.get(`${baseURL}`);
        expect(responseAfterDelete.status()).toBe(200);
        //onst responseBodyEmpty = await responseAfterDelete.text()
        // validate that the response is an empty array
        //expect(responseBodyEmpty).toBe('[]');
    })


    test('GET / - should return empty when no users', async ({ request }) => {
        const response = await request.get(`${baseURL}`);
        expect(response.status()).toBe(200);
        const responseBody = await response.text()
        expect(responseBody).toBe('[]');
    });

    test('Should create 3 user and return exactly 3 users when retrieving all users', async ({ request }) => {

        //create two users
        await request.post(`${baseURL}`);
        await request.post(`${baseURL}`);
        await request.post(`${baseURL}`);

        //verify that two user are created
        const responseAllUsers = await request.get(`${baseURL}`);
        // pass json response
        const responseBodyAllUsers = await responseAllUsers.json()
        console.log(responseBodyAllUsers);

        const userCount = responseBodyAllUsers.length;
        console.log(`Number of users: ${userCount}`);
        expect(userCount).toBe(3);
        const firstUser = responseBodyAllUsers[0];
        console.log('First user:', firstUser);
        const secondUser = responseBodyAllUsers[1];
        console.log('Second user:', secondUser);
    });

});