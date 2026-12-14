import {faker} from faker-js/faker

function user1(){

    const fname = faker.person.firstName();
    const lname = faker.person.lastName();
    const fullname = faker.person.fullname();
    const email = faker.internet.email();
    const city = faker.location.city();

    console.log(`user details : ${fname}, ${lname}, ${fullname}, ${email}, ${city}`)
}

user1();