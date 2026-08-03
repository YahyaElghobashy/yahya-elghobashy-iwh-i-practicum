# Integrating With HubSpot I: Foundations — Practicum

A small Node/Express app that reads and writes a HubSpot custom object through the CRM API.

The custom object is **Shipment** (`2-66901963`), which tracks freight moving through GCC ports. The app lists every shipment in a table and provides a form for adding new ones.

**Custom object list view:**
https://app.hubspot.com/contacts/51824267/objects/2-66901963/views/all/list

## Custom object properties

| Property | Internal name | Type |
|---|---|---|
| Name | `name` | string |
| Order Status | `order_status` | string |
| Shipment ID Number | `shipment_id_number` | number |

## Routes

| Method | Route | What it does |
|---|---|---|
| GET | `/` | Fetches all Shipment records and renders them in a table (`homepage.pug`) |
| GET | `/update-cobj` | Renders the form for creating a new Shipment (`updates.pug`) |
| POST | `/update-cobj` | Creates a Shipment from the submitted form data, then redirects to `/` |

## Running locally

1. Clone the repo and install dependencies: npm install

2. Create a `.env` file in the project root with a HubSpot private app token: PRIVATE_APP_ACCESS=your-private-app-token-here

The private app needs read and write scopes for custom objects and custom object schemas. `.env` is gitignored so the token is never committed.

3. Start the server: node index.js


4. Open http://localhost:3000

## Built with

Node.js · Express · Axios · Pug · HubSpot CRM API v3