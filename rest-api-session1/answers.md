# REST API Session 1 Activity

**Branch:** `rest-api/session1-activity`  
**Base URL:** `https://jsonplaceholder.typicode.com`

## Section 1 — Reading Existing APIs

### Task 1.1
- Status Code: 200 OK
Content-Type: application/json; charset=utf-8
- Users Returned: 10
- URL Structure: Collection resource because `/users` returns a list of users.

### Task 1.2

- Status Code: 404 Not Found
- Response Body: {}
- The API handles a missing resource by returning HTTP 404 (Not Found) along with an empty JSON object, indicating that the requested resource does not exist.

### Task 1.3

- How many posts were returned?
  - 10 posts.

- Which part of the URL is the path? Which part is the query string?
  - Path: `/posts`
  - Query String: `?userId=1`

- Could you use a path parameter instead (`/users/1/posts`)? Try it.
  - Yes. The URL `https://jsonplaceholder.typicode.com/users/1/posts` can also be used.

- Do both return the same results?
  - Yes. Both URLs return the same 10 posts created by user ID 1.

- Which URL style do you prefer and why?
  - I prefer `/users/1/posts` because it clearly represents the relationship between a user and their posts, making the API more readable and RESTful. The query parameter style (`/posts?userId=1`) is useful when filtering resources using one or more conditions.

  ## Section 2 — HTTP Methods

### Task 2.1 — POST: Create a resource

- Status Code: `201 Created`
- The response body contains the newly created post details:
  - `title`
  - `body`
  - `userId`
  - Assigned `id`: `101`
- The `Location` header does not appear in the response. In a real-world API, the `Location` header should usually contain the URL of the newly created resource.

**Comment:**  
Sending the same POST request a second time would normally attempt to create another resource with the same data. JSONPlaceholder may return another successful `201 Created` response because it only simulates resource creation. In a well-designed API, if duplicate data is not allowed, it should return `409 Conflict`.

### Task 2.2 — PUT and PATCH

- The PUT response contains all fields:
  - `id`
  - `title`
  - `body`
  - `userId`

- The PATCH request only sends the `title` field because PATCH updates only the fields that need to be changed. The other fields remain unchanged.

- Although the PATCH request contains only one field, JSONPlaceholder may return the complete updated resource in the response.

- I would choose PUT when replacing the complete details of an intern or score record. For example, PUT could be used when replacing an intern's name, role, email, and other information together.

- I would choose PATCH when updating only one or a few fields. For example, PATCH could be used to change only an intern's role or score without sending the entire record.

### Task 2.3 — DELETE: Remove a resource

- Status Code: `200 OK`
- Response Body: `{}`

- `204 No Content` is generally more appropriate when a resource is deleted successfully and the server does not return any response body.

- `200 OK` is appropriate when the API returns information in the response body, such as a confirmation message or the deleted resource.

## Section 3 — Status Codes

### Task 3.1 — Map the codes

| Scenario | Status code | Reason |
|----------|-------------|--------|
| GET `/interns` — 15 interns found | `200 OK` | The request was successful and the server returned the list of interns. |
| POST `/interns` — intern created successfully | `201 Created` | A new intern resource was created successfully. |
| DELETE `/interns/42` — deleted, no body needed | `204 No Content` | The intern was deleted successfully and no response body is required. |
| GET `/interns/9999` — this intern does not exist | `404 Not Found` | The requested intern resource could not be found. |
| POST `/interns` — request body is missing `name` field | `400 Bad Request` | The request is invalid because a required field is missing. |
| GET `/interns` — user is not logged in | `401 Unauthorized` | Authentication is required, but the user has not logged in or provided valid credentials. |
| GET `/interns/42` — user is logged in but only admins can see this | `403 Forbidden` | The user is authenticated but does not have permission to access the resource. |
| POST `/interns` — database crashed | `500 Internal Server Error` | An unexpected server-side failure prevented the request from being completed. |

### Task 3.2 — Spot the wrong status codes

#### Bug A

```text
GET /interns/99
→ 200 OK
→ { "error": "Intern not found" }

Returning 200 OK with an error object breaks API consumers because a frontend usually treats every 200 response as successful. The frontend may continue processing the response as valid data instead of entering its error-handling logic. Proper error status codes allow developers to use checks such as response.ok, status-code conditions, or exception handlers reliably.

## Section 4 — Parameters

### Task 4.1 — Path vs Query

#### Scenario A: Get a specific intern by ID

```text
GET /interns/42


```md
### Task 4.2 — Headers in curl

- The fake token did not cause a `401 Unauthorized` response because JSONPlaceholder does not perform real authentication. It accepts or ignores the Authorization header and still returns the users.

- In a real API, the server would extract the token from the Authorization header, verify that the token is valid, check whether it is expired, and identify the user associated with it.

- `401 Unauthorized` means the request does not contain valid authentication credentials. This can happen when the token is missing, invalid, or expired.

- `403 Forbidden` means the token is valid and the user is authenticated, but the user does not have permission to access the requested resource.

### Task 4.3 — Design the Intern Dashboard API

| Action | Method | URL | Request body | Expected status |
|--------|--------|-----|--------------|-----------------|
| List all interns | GET | `/interns` | None | `200 OK` |
| Get intern #7 | GET | `/interns/7` | None | `200 OK` |
| Create a new intern | POST | `/interns` | `{ "name": "Priya", "role": "Frontend", "score": 88, "isPresent": true }` | `201 Created` |
| Update intern #7's score only | PATCH | `/interns/7` | `{ "score": 92 }` | `200 OK` |
| Replace intern #7 entirely | PUT | `/interns/7` | `{ "name": "Priya", "role": "Backend", "score": 92, "isPresent": true }` | `200 OK` |
| Delete intern #7 | DELETE | `/interns/7` | None | `204 No Content` |
| List interns with role = Backend | GET | `/interns?role=Backend` | None | `200 OK` |
| Get all attendance for intern #7 | GET | `/interns/7/attendance` | None | `200 OK` |

**Comment:**  
I would nest attendance under `/interns/{id}/attendance` when the attendance records are mainly accessed through a specific intern. This URL clearly shows that the attendance belongs to that intern.

A separate `/attendance` resource is more useful when attendance records need to be searched across all interns, such as:

```text
GET /attendance?date=2026-07-28

## Section 5 — curl Mastery

### Task 5.1 — Verbose Debugging

Run:

```bash
curl -v https://jsonplaceholder.typicode.com/users/1


```md
### Task 5.2 — Chain Requests

#### Step 1: Create the resource

```bash
curl -s -X POST https://jsonplaceholder.typicode.com/posts \
  -H "Content-Type: application/json" \
  -d '{"title":"My intern","body":"score 92","userId":1}'

  
```md
### Task 5.3 — Error Handling

#### Request without Content-Type

```bash
curl -X POST https://jsonplaceholder.typicode.com/posts \
  -d '{"title":"missing header","body":"no content type","userId":1}'



## Section 6 — Design Challenge

### Task 6.1 — Spot the Design Mistakes

#### Mistake A

```text
GET /getAllInterns



  ### Task 6.2 — Design a New Resource

| Action | Method | URL | Expected status |
|--------|--------|-----|-----------------|
| List all projects | GET | `/projects` | `200 OK` |
| Get a specific project | GET | `/projects/{projectId}` | `200 OK` |
| Create a project | POST | `/projects` | `201 Created` |
| List all projects assigned to an intern | GET | `/interns/{internId}/projects` | `200 OK` |
| Assign an intern to a project | POST | `/projects/{projectId}/interns/{internId}` | `201 Created` |
| Remove an intern from a project | DELETE | `/projects/{projectId}/interns/{internId}` | `204 No Content` |

Example URLs:

```text
GET /projects
GET /projects/5
POST /projects
GET /interns/42/projects
POST /projects/5/interns/42
DELETE /projects/5/interns/42