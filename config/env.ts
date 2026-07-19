import * as dotenv from 'dotenv';
dotenv.config();
export const ENV = {

    USERNAME: process.env.USERNAME,
    PASSWORD: process.env.PASSWORD,
    INVALID_USERNAME: process.env.INVALID_USERNAME,
    INVALID_PASSWORD: process.env.INVALID_PASSWORD


};


