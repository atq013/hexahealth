# HexaHealth Assignment

This project completes the HexaHealth coding assessment with:

- a responsive React product landing page for **HexaHealth Verify**
- a simple in-memory Notes REST API
- a browser demo for create, read, update, and delete operations

Based on the starter project from [HexaHealth-ORG/assignment](https://github.com/HexaHealth-ORG/assignment).

## Requirements

- Node.js v18 or later

## Setup

```bash
npm install
```

## Run

```bash
npm start
```

This starts both:

- React frontend at `http://localhost:3000`
- Express API at `http://localhost:5025`

## Frontend

The landing page includes:

- header with product name
- product image and description
- key product features
- footer with contact information
- responsive layout for desktop, tablet, and mobile

## Notes API

In-memory storage is used. Notes reset when the server restarts.

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/notes` | Create a new note |
| GET | `/notes` | Retrieve all notes |
| GET | `/notes/:id` | Retrieve a specific note |
| PUT | `/notes/:id` | Update a note |
| DELETE | `/notes/:id` | Delete a note |

Example request body:

```json
{
  "title": "Follow-up review",
  "content": "Verify uploaded patient records before sharing."
}
```

## Demo Checklist

Record a short video showing:

1. the landing page on desktop
2. responsive behavior while resizing the browser
3. creating a note
4. listing notes
5. updating a note
6. deleting a note

## Project Structure

```text
src/
  App.tsx              Landing page
  App.css              Responsive styles
  components/
    NotesDemo.tsx      Browser CRUD demo
server.js              Express API with in-memory notes
```
