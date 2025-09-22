import { Client } from 'pg';
import dotenv from "dotenv";
import fs from 'fs';
import path from "path";

dotenv.config();

async function initCafeEmployeesDB(sqlFilePath: string) {
    const client = new Client({
        user: process.env.DB_USERNAME,
        host: process.env.DB_HOST,
        database: process.env.DB_DATABASE,
        password: process.env.DB_PASSWORD,
        port: Number(process.env.DB_PORT),
    });

    try {
        // Attempt to connect to DB
        await client.connect();
        console.log("Connected to cafe_employees_feidong successfully");

        const sqlContent = fs.readFileSync(sqlFilePath, 'utf-8');

        // Split queries by ';;' delimiter (using double ";" because base64 strings uses ';')
        const queries = sqlContent.split(';;')
            .map(query => query.trim())
            .filter(query => query.length > 0);

        // Execute queries in .sql file one by one
        for (const query of queries) {
            console.log(`Executing ${query}`);
            await client.query(query);
            console.log(`Successfully executed ${query}`);
        }

        // console.log() to inform that database seeding is successful
        console.log("SQL file execution complete and successful");

    } catch (err) {
        console.error("Error executing SQL file: ", err);
    } finally {
        await client.end();
        console.log("Disconnected from cafe_employees_feidong");
    }

}

const sqlFilePath = path.join(__dirname, "init-db.sql");
initCafeEmployeesDB(sqlFilePath);