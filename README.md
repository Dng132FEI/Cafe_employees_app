# Cafe Employees App

## Cafe Employees App Backend (/cafe_employees_backend)

### Backend technical specification

The backend runs on NodeJS v22.14.0 and uses jest 30.0.0 for testing. The database used is postgreSQL v16 on Docker.

### Backend setup

1. The `.env.example` file is provided int he /cafe_employees_backend file. Please set up env.ts based on `.env.example` (it is possible to run the application just by renaming the file to `.env`).

2. Navigate to /cafe_employees_backend, and execute the following to install all the necessary packages.

```console
npm run install
```

3. Execute the following to set up the database. Ensure that Docker is installed and running on your device. By default, backend should connect to port 5432, but you can change it under the ports configuration in docker-compose.yml, and change the DB_PORT variable from .env to the same value as well.

```console
docker compose up -d
```

4. To initialize the database table and execute database seeding, execute

```console
npm run init-db
```

5. After that is done, execute the following to run the backend

```console
npm run start
```

Backend will run on the port number specified in BACKEND_PORT variale of .env (set to 9443 in .env.example).

### Backend endpoints

#### Cafes

| API Endpoint URL           | Method | Description                                                                                                                                                                            |
| -------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| /cafes?location=<location> | GET    | Returns complete list of cafes for table display if location query paramter is not provided. If location query parameter is provided, returns the list of cafes at the given location. |
| /cafe                      | POST   | Inserts a new cafe instance into the database.                                                                                                                                         |
| /cafe/:cafeId              | PUT    | Updates cafe instance data for the given `cafeId` path parameter.                                                                                                                      |
| /cafe/:cafeId              | DELETE | Deletes cafe instance for the given `cafeId` path parameter                                                                                                                            |

`GET /cafes?location=<location>` Sample response

```json
{
  "status": 200,
  "message": "SUCCESS",
  "data": [
    {
      "cafeId": "6a595149-1f79-4596-8492-121805078d87",
      "name": "Buckstar",
      "description": "Come here for some gold star roast!",
      "location": "City Hall",
      "logoFileName": "Buckstar.png",
      "logo": "data:image/png;base64,xxx"
    }
  ]
}
```

`POST /cafe` Sample request

```json
{
  "name": "Buckstar",
  "description": "Come here for some gold star roast!",
  "location": "City Hall",
  "logoFileName": "Buckstar.png",
  "logo": "data:image/png;base64,xxx"
}
```

`POST /cafe` Sample response

```json
{
  "status": 200,
  "message": "SUCCESS",
  "data": {
    "cafeId": "6a595149-1f79-4596-8492-121805078d87",
    "name": "Buckstar",
    "description": "Come here for some gold star roast!",
    "location": "City Hall",
    "logoFileName": "Buckstar.png",
    "logo": "data:image/png;base64,xxx"
  }
}
```

`PUT /cafe/:cafeId` Sample request

```json
{
  "name": "Buckstar",
  "description": "Come here for some gold star roast!",
  "location": "City Hall",
  "logoFileName": "Buckstar.png",
  "logo": "data:image/png;base64,xxx"
}
```

`PUT /cafe/:cafeId` Sample response

```json
{
  "status": 200,
  "message": "SUCCESS",
  "data": {
    "cafeId": "6a595149-1f79-4596-8492-121805078d87",
    "name": "Buckstar",
    "description": "Come here for some gold star roast!",
    "location": "City Hall",
    "logoFileName": "Buckstar.png",
    "logo": "data:image/png;base64,xxx"
  }
}
```

`DELETE /cafe/:cafeId` Sample response

```json
{
  "status": 200,
  "message": "SUCCESS",
  "data": {
    "cafeId": "6a595149-1f79-4596-8492-121805078d87",
    "name": "Buckstar",
    "description": "Come here for some gold star roast!",
    "location": "City Hall",
    "logoFileName": "Buckstar.png",
    "logo": "data:image/png;base64,xxx"
  }
}
```

#### Employees

| API Endpoint URL         | Method | Description                                                                                                                                                                                                          |
| ------------------------ | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| /employees?cafe=<cafeId> | GET    | Returns complete list of employees for table display if cafe query paramter is not provided. If cafe query parameter is provided, returns the list of employees working for the given cafe with the provided cafeId. |
| /employee                | POST   | Inserts a new employee instance into the database.                                                                                                                                                                   |
| /employee/:employeeId    | PUT    | Updates employee instance data for the given `employeeId` path parameter.                                                                                                                                            |
| /employee/:employeeId    | DELETE | Deletes employee instance for the given `employeeId` path parameter                                                                                                                                                  |

`GET /employees?cafe=<cafeId>` Sample response

```json
{
  "status": 200,
  "message": "SUCCESS",
  "data": [
    {
      "employeeId": "UI0000006",
      "name": "Fab Chong",
      "email": "fabianchong@yahoo.com",
      "phoneNumber": "98092123",
      "gender": "M",
      "cafe": "TripleShot",
      "cafeId": "c03cbf55-1499-46ba-9ba1-c603f030fb6e"
    }
  ]
}
```

`POST /employees` Sample request

```json
{
  "name": "Fab Chong",
  "email": "fabianchong@yahoo.com",
  "phoneNumber": "98092123",
  "gender": "M",
  "cafe": "TripleShot",
  "cafeId": "c03cbf55-1499-46ba-9ba1-c603f030fb6e"
}
```

`POST /employee` Sample response

```json
{
  "status": 200,
  "message": "SUCCESS",
  "data": {
    "employeeId": "UI0000006",
    "name": "Fab Chong",
    "email": "fabianchong@yahoo.com",
    "phoneNumber": "98092123",
    "gender": "M",
    "cafe": "TripleShot",
    "cafeId": "c03cbf55-1499-46ba-9ba1-c603f030fb6e"
  }
}
```

`PUT /employee/:employeeId` Sample request

```json
{
  "name": "Fab Chong",
  "email": "fabianchong@yahoo.com",
  "phoneNumber": "98092123",
  "gender": "M",
  "cafe": "TripleShot",
  "cafeId": "c03cbf55-1499-46ba-9ba1-c603f030fb6e"
}
```

`PUT /employee/:employeeId` Sample response

```json
{
    status: 200,
    message: "SUCCESS",
    data: {
        cafeId: "6a595149-1f79-4596-8492-121805078d87",
        name: "Fab Chong",
        email: "fabianchong@yahoo.com",
        phoneNumber: "98092123",
        gender: "M",
        cafe: "TripleShot",
        cafeId: "c03cbf55-1499-46ba-9ba1-c603f030fb6e"
    ]
}
```

`DELETE /employee` Sample response

```json
{
    status: 200,
    message: "SUCCESS",
    data: {
        cafeId: "6a595149-1f79-4596-8492-121805078d87",
        name: "Fab Chong",
        email: "fabianchong@yahoo.com",
        phoneNumber: "98092123",
        gender: "M",
        cafe: "TripleShot",
        cafeId: "c03cbf55-1499-46ba-9ba1-c603f030fb6e"
    ]
}
```

### Database schema

`cafe` table

```text
CREATE TABLE IF NOT EXISTS cafe (
    id UUID PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    description VARCHAR(320) NOT NULL,
    location VARCHAR(50) NOT NULL,
    logo TEXT,
    logo_file_name VARCHAR(80)
);
```

`employees` table

```text
CREATE TABLE IF NOT EXISTS employees (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    email_address VARCHAR(50) NOT NULL,
    phone_number VARCHAR(10) NOT NULL,
    gender VARCHAR(1) NOT NULL,
    cafe_id UUID REFERENCES cafe(id) ON DELETE CASCADE,
    start_date DATE NOT NULL DEFAULT CURRENT_DATE
);
```

| API Endpoint URL           | Method | Description                                                                                                                                                                            |
| -------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| /cafes?location=<location> | GET    | Returns complete list of cafes for table display if location query paramter is not provided. If location query parameter is provided, returns the list of cafes at the given location. |
| /cafe                      | POST   | Inserts a new cafe instance into the database.                                                                                                                                         |
| /cafe/:cafeId              | PUT    | Updates cafe instance data for the given `cafeId` path parameter.                                                                                                                      |
| /cafe/:cafeId              | DELETE | Deletes cafe instance for the given `cafeId` path parameter                                                                                                                            |

## Cafe Employees App Frontend (/cafe_employees_frontend)

### Frontend technical specification

The frontend runs on React v19.1.1 with vite v7.1.6, and vitest for unit testing.

### Frontend setup

1. Navigate to /cafe_employees_frontend, and execute the following to install all the necessary packages.

`npm run install`

2. After that is done, execute the following to run the backend

`npm run start`

Go to http://localhost:4173 on a browser to view the application.

### Frontend testing

To run unit tests, execute `npm run test`

```console
npm run test
```

### Frontend routes

#### /cafes-listing (landing page)

Note: To navigate between the Employees listing page and Cafes listing page, users may use the sidebar.

Displays the list of cafes. Features include:

1. Upon clicking on "+ ADD NEW CAFE" button, the system will route to `/cafe-details` to allow the users to input details for the new cafe to be added to the system.
2. When the user selects a dropdown in the "Filter by Location" dropdown, the system will make an api call to `GET /cafes?location=<selectedLocation>`, thus allowing the user to filter the table by location.
3. The view employees button in each table row navigates to the `/employees-listing` page and will select the cafe filter for the chosen cafe by default, thus showing the list of employees working for that cafe.
4. The edit button in each table row navigates to the `/cafe-details` page, thus allowing the users to edit cafe details.
5. Clicking on the delete button in each table row will delete the record.

#### /cafes-details

Contains input fields and one logo (image) upload field. The submit button either adds a new cafe or edits cafe details depending on the mode (add new/edit). Form validation is implemented as follows:

| Field name  | type        | Validation(s)                           |
| ----------- | ----------- | --------------------------------------- |
| Name        | Input       | Between 6-10 characters, required       |
| Location    | Input       | Required                                |
| Description | Text Area   | Required, not more than 256 characters  |
| Cafe logo   | File Upload | Not more than 2 MB and must be an image |

#### /employees-listing

Note: To navigate between the Employees listing page and Cafes listing page, users may use the sidebar.

Displays the list of employees. Features include:

1. Upon clicking on "+ ADD NEW EMPLOYEES" button, the system will route to `/employee-details` to allow the users to input details for the new employee to be added to the system.
2. When the user selects a dropdown in the "Filter by Cafe" dropdown, the system will make an api call to `GET /employees?cafe=<cafeId>`, thus allowing the user to filter the table by cafe.
3. The edit button in each table row navigates to the `/employee-details` page, thus allowing the users to edit cafe details.
4. Clicking on the delete button in each table row will delete the record.

#### /employees-listing

Note: To navigate between the Employees listing page and Cafes listing page, users may use the sidebar.

Displays the list of employees. Features include:

1. Upon clicking on "+ ADD NEW EMPLOYEES" button, the system will route to `/employee-details` to allow the users to input details for the new cafe to be added to the system.
2. When the user selects a dropdown in the "Filter by Cafe" dropdown, the system will make an api call to `GET /employees?location=<cafeId>`, thus allowing the user to filter the table by cafe.
3. The view employees button in each table row navigates to the `/employees-listing` page and will select the cafe filter for the chosen cafe by default, thus showing the list of employees working for that cafe.
4. The edit button in each table row navigates to the `/employee-details` page, thus allowing the users to edit cafe details.
5. Clicking on the delete button in each table row will delete the record.

#### /employee-details

Contains input fields of various types. The submit button either adds a new cafe or edits cafe details depending on the mode (add new/edit). Form validation is implemented as follows:

| Field name    | type          | Validation(s)                                     |
| ------------- | ------------- | ------------------------------------------------- |
| Name          | Input         | Between 6-10 characters, required                 |
| Email         | Input         | Email format, required                            |
| Phone Number  | Input         | Numerical, 8 digits, starts with 8 or 9, required |
| Gender        | Radio buttons | Required                                          |
| Assigned Cafe | Dropdown      | Required                                          |
