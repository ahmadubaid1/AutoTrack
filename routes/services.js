const express = require('express');
const router = express.Router();
const Service = require('../models/service');

// Display all service records
router.get('/', async (req, res, next) => {
    try {
        const services = await Service.find();
        res.render('services/index', { services });
    } catch (err) {
        next(err);
    }
});

// Display the add service form
router.get('/add', (req, res) => {
    res.render('services/add');
});

// Create a new service record
router.post('/add', async (req, res, next) => {
    try {
        await Service.create(req.body);
        res.redirect('/services');
    } catch (err) {
        next(err);
    }
});

// Display the edit form
router.get('/edit/:id', async (req, res, next) => {
    try {
        const service = await Service.findById(req.params.id);
        if (!service) return res.sendStatus(404);
        res.render('services/edit', { service });
    } catch (err) {
        next(err);
    }
});

// Update a service record
router.post('/edit/:id', async (req, res, next) => {
    try {
        await Service.findByIdAndUpdate(
            req.params.id,
            req.body,
            { runValidators: true }
        );
        res.redirect('/services');
    } catch (err) {
        next(err);
    }
});

// Delete a service record
router.post('/delete/:id', async (req, res, next) => {
    try {
        await Service.findByIdAndDelete(req.params.id);
        res.redirect('/services');
    } catch (err) {
        next(err);
    }
});

module.exports = router;