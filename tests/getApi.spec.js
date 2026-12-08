import {test , expect} from '@playwright/test'

test('getApi' , async({request})=>{
    const response = await request.get("https://jsonplaceholder.typicode.com/posts/1")

    //check the HTTPS status code 
    expect(response.status()).toBe(200)
    console.log("Status Code : ",response.status())
    console.log("Status Message : ",response.statusText())
    expect(response.statusText()).toBe("OK")

    //Convert response to json 
    const responseBody = await response.json()
    console.log(responseBody)

    //Validate response data 
    expect(responseBody.title).toBeTruthy()
})

test('postApi' , async({request})=>{
    const response = await request.post("https://reqres.in/api/users" , {
        data : {
            name: "Karan",
            job : "QA Engineer"
        }
    })

    //print response status 
    console.log("Status Code : ",response.status());

    //convert the response to JSON 
   const responseBody = await response.json()
   console.log("Response Body : ",responseBody);

   //validations 
   expect(response.status()).toBe(201) //created
   expect(responseBody.name).toBe("Karan")
})

test('PutAPI' , async({request})=>{
   const response = await request.put("https://jsonplaceholder.typicode.com/posts/1" , {
    data : {
        id: 1,
        title: "Playwright API Testing",
        body: "Learning PUT Method",
        userId : 1
    }
   })

   //get status code 
   console.log("Status Code : ",response.status());

   //get response body 
   const responseBody = await response.json()
   console.log("Response Body : ",responseBody);

   //validate response 
   expect(response.status()).toBe(200)
   expect(responseBody.title).toBe("Playwright API Testing")
})

test('deleteAPI' , async({request})=>{
   const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1')

   //get status code 
   console.log("Status Code : ",response.status());

   //get Response body 
   const responseBody = await response.json()
   console.log(responseBody);
})