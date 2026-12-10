import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { SiteContent, COLLECTIONS } from './models.js';
import { SEED_DATA, ensureSeeded } from './seedData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/bikki_gurung';

app.use(cors());
app.use(express.json({ limit: '15mb' }));

// Health check
app.get('/api/health', (_, res) => {
    res.json({ ok: true, dbState: mongoose.connection.readyState });
});

// Site content singletons (hero, about, contact, settings)
app.get('/api/content/:key', async (req, res) => {
    try {
        const doc = await SiteContent.findOne({ key: req.params.key });
        if (!doc) {
            return res.json(SEED_DATA[req.params.key] || {});
        }
        res.json(doc.data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/content/:key', async (req, res) => {
    try {
        const doc = await SiteContent.findOneAndUpdate(
            { key: req.params.key },
            { key: req.params.key, data: req.body },
            { upsert: true, new: true }
        );
        res.json(doc.data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Admin export / import / reset
app.get('/api/admin/export', async (_, res) => {
    try {
        const result = {};
        for (const key of ['hero', 'about', 'contact', 'settings']) {
            const doc = await SiteContent.findOne({ key });
            result[key] = doc ? doc.data : SEED_DATA[key];
        }
        for (const [col, Model] of Object.entries(COLLECTIONS)) {
            result[col] = await Model.find().sort({ created_at: -1 });
        }
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/admin/import', async (req, res) => {
    try {
        const data = req.body || {};
        for (const key of ['hero', 'about', 'contact', 'settings']) {
            if (data[key]) {
                await SiteContent.findOneAndUpdate(
                    { key },
                    { key, data: data[key] },
                    { upsert: true, new: true }
                );
            }
        }
        for (const [col, Model] of Object.entries(COLLECTIONS)) {
            if (Array.isArray(data[col])) {
                await Model.deleteMany({});
                if (data[col].length > 0) {
                    const cleaned = data[col].map(({ id, _id, created_at, updated_at, ...rest }) => rest);
                    await Model.insertMany(cleaned);
                }
            }
        }
        res.json({ ok: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/admin/reset', async (_, res) => {
    try {
        for (const key of ['hero', 'about', 'contact', 'settings']) {
            await SiteContent.findOneAndUpdate(
                { key },
                { key, data: SEED_DATA[key] },
                { upsert: true, new: true }
            );
        }
        for (const [col, Model] of Object.entries(COLLECTIONS)) {
            await Model.deleteMany({});
            if (Array.isArray(SEED_DATA[col]) && SEED_DATA[col].length > 0) {
                await Model.insertMany(SEED_DATA[col]);
            }
        }
        res.json({ ok: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Generic CRUD for collections: music, events, gallery, messages, subscribers
app.get('/api/:collection', async (req, res) => {
    const Model = COLLECTIONS[req.params.collection];
    if (!Model) return res.status(404).json({ error: 'Unknown collection' });
    try {
        const items = await Model.find().sort({ created_at: -1 });
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/:collection/:id', async (req, res) => {
    const Model = COLLECTIONS[req.params.collection];
    if (!Model) return res.status(404).json({ error: 'Unknown collection' });
    try {
        const item = await Model.findById(req.params.id);
        if (!item) return res.status(404).json({ error: 'Not found' });
        res.json(item);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/:collection', async (req, res) => {
    const Model = COLLECTIONS[req.params.collection];
    if (!Model) return res.status(404).json({ error: 'Unknown collection' });
    try {
        const { id, _id, ...payload } = req.body;
        const created = await Model.create(payload);
        res.status(201).json(created);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.put('/api/:collection/:id', async (req, res) => {
    const Model = COLLECTIONS[req.params.collection];
    if (!Model) return res.status(404).json({ error: 'Unknown collection' });
    try {
        const { id, _id, created_at, updated_at, ...payload } = req.body;
        const updated = await Model.findByIdAndUpdate(req.params.id, payload, { new: true, runValidators: true });
        if (!updated) return res.status(404).json({ error: 'Not found' });
        res.json(updated);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.delete('/api/:collection/:id', async (req, res) => {
    const Model = COLLECTIONS[req.params.collection];
    if (!Model) return res.status(404).json({ error: 'Unknown collection' });
    try {
        const deleted = await Model.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ error: 'Not found' });
        res.json({ ok: true, id: req.params.id });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Serve built React frontend in production (for Render single-service deployment)
const distPath = path.join(__dirname, '../dist');
app.use(express.static(distPath));
app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distPath, 'index.html'));
});

mongoose.connect(MONGODB_URI)
    .then(async () => {
        console.log('Connected to MongoDB:', MONGODB_URI);
        await ensureSeeded();
        app.listen(PORT, () => {
            console.log(`API server running at http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error('MongoDB connection error:', err);
        process.exit(1);
    });
