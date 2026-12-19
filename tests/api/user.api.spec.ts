import {test , expect, request} from '@playwright/test'


test('get user test', async ({request}) =>{
    let response = await request.get('https://gorest.co.in/public/v3/users/8501869',{
        headers: AUTH_TOKEN
    });

    //console.log(response)
    let jsonBody = await response.json();
    console.log(jsonBody)

    console.log(response.status())
    console.log(response.statusText())

    expect(response.status()).toBe(200);
})


test('create user test', async ({request}) =>{
    //JS OBJECT
    let userData = {
        name: 'Win',
        age: 29,
        email: `automation_${Date.now()}@open.com`,
        gender: 'male',
        status: 'active'
    }

    //JS OBJECT to JSON: SERIALIZATION (ang tawag)
    //request.get, request.put,request.post,request.....
    let response = await request.post('https://gorest.co.in/public/v3/users',{
        headers: AUTH_TOKEN,
        data: userData
    });

    //console.log(response)
    let jsonBody = await response.json();
    console.log(jsonBody)

    console.log(response.status())
    console.log(response.statusText())
})

test('Update user test', async ({request}) =>{
    //JS OBJECT
    let userData = {
        name: 'Win',
        age: 29,
        email: `automation_${Date.now()}@open.com`,
        gender: 'male',
        status: 'active'
    }

    //JS OBJECT to JSON: SERIALIZATION (ang tawag)
    //request.get, request.put,request.post,request.....
    let response = await request.put('https://gorest.co.in/public/v3/users/8501869',{
        headers: AUTH_TOKEN,
        data: userData
    });

    //console.log(response)
    let jsonBody = await response.json();
    console.log(jsonBody)

    console.log(response.status())
    console.log(response.statusText())
})

test('Delete user test', async ({request}) =>{
    let response = await request.delete('https://gorest.co.in/public/v3/users/8501869',{
        headers: AUTH_TOKEN
    });

    //console.log(response)
    console.log(response.status())
    console.log(response.statusText())
})