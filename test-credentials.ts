import * as dotenv from 'dotenv';
dotenv.config();

export const testCredentials = {
    validLogin: {
        username: process.env.VALID_USER1 as string,
        password: process.env.VALID_PW1 as string,
    },
    invalidLogin: {
        username: process.env.INVALID_USER1 as string,
        password: process.env.INVALID_PW1 as string,
    }
}