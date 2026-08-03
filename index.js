const express = require('express');
const axios = require('axios');
require('dotenv').config();
const app = express();

app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// * Token is read from .env and is never committed. See .gitignore.
const PRIVATE_APP_ACCESS = process.env.PRIVATE_APP_ACCESS;

const SHIPMENTS = 'https://api.hubapi.com/crm/v3/objects/2-66901963';
const headers = {
    Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
    'Content-Type': 'application/json'
};

// ROUTE 1 - Homepage: list the custom object records in a table
app.get('/', async (req, res) => {
    try {

        const resp = await axios.get(`${SHIPMENTS}?limit=100&properties=name,order_status,shipment_id_number`, { headers });
        const data = resp.data.results;

        res.render('homepage', { title: 'Homepage | Shipments', data });
    } catch (error) {
        console.error(error);
    }
});

// ROUTE 2 - Show the form for adding a new record
app.get('/update-cobj', (req, res) => {

    res.render('updates', { title: 'Update Custom Object Form | Integrating With HubSpot I Practicum' });

});

// ROUTE 3 - Create a new record from the form, then go back to the homepage
app.post('/update-cobj', async (req, res) => {

    const newShipment = {
    properties: {
        name: req.body.name,
        order_status: req.body.order_status,
        shipment_id_number: req.body.shipment_id_number
    }
};

    try {

        await axios.post(SHIPMENTS, newShipment, { headers });

        res.redirect('/');
    } catch (err) {
        console.error(err);
    }
});

// * Localhost
app.listen(3000, () => console.log('Listening on http://localhost:3000'));
