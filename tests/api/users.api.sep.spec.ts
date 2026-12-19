import { test, expect } from '../../src/fixtures/apifixtures'

const TOKEN = process.env.API_TOKEN!;
const AUTH_HEADER = {Authorization: `Bearer ${TOKEN}`}

let userId: number;
test.describe.serial('running e2e go rest crud api tests', ()=>{
//GET test:
test('GET -- get all users', async ({apiHelper})=>{
    let response = await apiHelper.get('/public/v3/users', AUTH_HEADER)
    expect(response.status).toBe(200)
    expect(response.body.length).toBeGreaterThan(0)
})

test('POST -- create a user', async ({apiHelper})=>{
    let userData = {
        name: 'API auto',
        email: `automation_${Date.now()}@open.com`,
        gender: 'male',
        status: 'active'
    }
    let response = await apiHelper.post('/public/v3/users', userData, AUTH_HEADER)
    expect(response.status).toBe(201)
    expect(response.body.name).toBe(userData.name)
    userId = response.body.id;
    console.log(userId)
})

test('PUT -- update a user', async ({apiHelper})=>{
    let userUpdatedData = {
        name: 'Winseeyy PUT api',
        status: 'inactive'
    }
    let response = await apiHelper.put(`/public/v3/users/${userId}`, userUpdatedData, AUTH_HEADER)
    expect(response.status).toBe(200)
    expect(response.body.name).toBe(userUpdatedData.name)
    expect(response.body.status).toBe(userUpdatedData.status)
    })

test('DELETE -- delete a user', async ({apiHelper})=>{
    let response = await apiHelper.put(`/public/v3/users/${userId}`, AUTH_HEADER)
    expect(response.status).toBe(204)
    })    
    })