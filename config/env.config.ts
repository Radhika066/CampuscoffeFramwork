
import dotenv from 'dotenv';
import path from 'path';

const environment = process.env.ENV || 'SIT';

const envFile = path.resolve(
    process.cwd(),
    `config/.env.${environment}`
);

dotenv.config({
    path: envFile
});

export const config = {
    baseURL: process.env.BASE_URL,
    environment: process.env.ENV
};

if (!config.baseURL) {
    throw new Error(
        `BASE_URL is missing in ${envFile}`
    );
}

console.log('Environment:', config.environment);
console.log('Base URL:', config.baseURL);
