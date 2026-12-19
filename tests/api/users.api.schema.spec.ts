//schema : type of response data
//ajv - node lib for validation schema

import { test, expect} from '../../src/fixtures/apifixtures'
import Ajv from 'ajv'

let TOKEN = process.env.API_TOKEN
let AUTH_HEADER = {Authorization: `Bearer ${TOKEN}`}

//setup the AJV:
let ajv = new Ajv();

//define JSON schema:
let userSchema = {
"type": "object",
"properties": {
    "id": {
    "type": "integer"
    },
    "name": {
    "type": "string"
    },
    "email": {
    "type": "string"
    },
    "gender": {
    "type": "string"
    },
    "status": {
    "type": "string"
    }
},
"required": [
    "id",
    "name",
    "email",
    "gender",
    "status"
]
}

let userArraysSchema = 
{
"type": "array",
"items": userSchema
}
test('GET -- get a user', async ({ apiHelper })=>{
    let userData = {
        name: 'Schema Testing',
        email: `Automation_${Date.now()}@test.com`,
        gender: 'male',
        statuses: 'active'
    }
    //POST - create a user
    let createResponse = await apiHelper.post("/public/v3/users",userData,AUTH_HEADER)
    let userId = createResponse.body.id

    //GET - get a user
    let getUserResponse = await apiHelper.get(`public/v3/users/${userId}`,AUTH_HEADER)
    expect(getUserResponse.status).toBe(200)

    //schema validation code:
    let validate = ajv.compile(userSchema)
    let isSchemaValid = validate(getUserResponse.body)
    
    if(!isSchemaValid){
        console.log('Schema Error!', validate.errors)
    }

    expect(isSchemaValid).toBeTruthy();


})
test('GET -- get ALL users', async ({ apiHelper })=>{

    //GET - get a user
    let getUsersResponse = await apiHelper.get(`public/v3/users`,AUTH_HEADER)
    expect(getUsersResponse.status).toBe(200)

    //schema validation code:
    let validate = ajv.compile(userArraysSchema)
    let isSchemaValid = validate(getUsersResponse.body)
    
    if(!isSchemaValid){
        console.log('Schema Error!', validate.errors)
    }

    expect(isSchemaValid).toBeTruthy();


})