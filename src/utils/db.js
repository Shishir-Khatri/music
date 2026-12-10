// ============================================
// DATABASE LAYER - Node.js + Express + MongoDB
// ============================================
const API_BASE = '/api';

const DB = {
    defaults: {
        hero: {
            badgeText: 'Nepali Indie-Pop Artist',
            firstName: 'BIKKI',
            lastName: 'GURUNG',
            description: 'Captivating audiences with soulful vocals, acoustic warmth, and heartfelt Nepali melodies that stay with you long after the last chord.',
            image: 'https://yt3.googleusercontent.com/8y_KaRCdrckV5FNXcnNnJk4J57k7aVwaJxDy0BjI07lE2HmHRgI03ReB38Iovim73iWsqaA8=s900-c-k-c0x00ffffff-no-rj',
            statSongs: '30+',
            statShows: '200+',
            statFans: '500K+',
            ytSubscribers: '350K+',
            spotifyListeners: '150K+'
        },
        about: {
            image: 'https://i.ytimg.com/vi/29-7J4rVuNI/hqdefault.jpg',
            expYears: '10+',
            subtitle: 'A Voice That Echoes Through Every Chord',
            text1: 'Born and raised in Kathmandu, Nepal, Bikki Gurung is a self-taught singer, songwriter, and composer whose warm acoustic sound and soulful vocals have won hearts across Nepal and the global diaspora.',
            text2: 'Since debuting with Kewal in 2015 and breaking through with Mari Jau, he has delivered beloved hits including Yo Hawalai, Dar Lagcha, and Khali while headlining unforgettable live shows with Bikki Gurung & The Band.',
            feat1: 'Vocalist',
            feat2: 'Acoustic Guitarist',
            feat3: 'Songwriter',
            feat4: 'Composer'
        },
        contact: {
            email: 'bikkimgtm@gmail.com',
            phone: '+977 9841234567',
            location: 'Kathmandu, Nepal / New York, USA',
            socialYoutube: 'https://www.youtube.com/@bikkigurung',
            socialInstagram: 'https://www.instagram.com/bikkigurungofficial/',
            socialFacebook: 'https://www.facebook.com/Bikkigurungofficial',
            socialTiktok: 'https://www.tiktok.com/@bikkigurungofficial',
            socialSpotify: 'https://open.spotify.com/artist/4Np2Az7mDMNpHNywtL2jQA'
        },
        settings: {
            username: 'admin',
            password: 'admin123',
            footerDesc: 'Nepali indie-pop singer, songwriter, and composer crafting soulful melodies that resonate across borders.'
        },
        music: [
            {
                id: 'bikki-song-1',
                title: 'Yo Hawalai (Feat. Upasana Singh Thakuri)',
                album: 'Official Music Video',
                year: '2025',
                cover: 'https://i.ytimg.com/vi/bituOYCU3vA/maxresdefault.jpg',
                link: 'https://www.youtube.com/watch?v=bituOYCU3vA',
                duration: '4:48'
            },
            {
                id: 'bikki-song-2',
                title: 'Dar Lagcha',
                album: 'Official Music Video',
                year: '2024',
                cover: 'https://i.ytimg.com/vi/rmM9XP9j2ms/maxresdefault.jpg',
                link: 'https://www.youtube.com/watch?v=rmM9XP9j2ms',
                duration: '4:12'
            },
            {
                id: 'bikki-song-3',
                title: 'Mari Jau 2',
                album: 'Official Music Video',
                year: '2023',
                cover: 'https://i.ytimg.com/vi/s2_vYYa9mcc/maxresdefault.jpg',
                link: 'https://www.youtube.com/watch?v=s2_vYYa9mcc',
                duration: '4:35'
            },
            {
                id: 'bikki-song-4',
                title: 'Bholi',
                album: 'Single',
                year: '2023',
                cover: 'https://i.ytimg.com/vi/bEDH4jzcuyg/maxresdefault.jpg',
                link: 'https://www.youtube.com/watch?v=bEDH4jzcuyg',
                duration: '3:54'
            },
            {
                id: 'bikki-song-5',
                title: 'Mari Jau',
                album: 'Classic Hit',
                year: '2018',
                cover: 'https://i.ytimg.com/vi/ix1Yg_MsmE0/hqdefault.jpg',
                link: 'https://www.youtube.com/watch?v=ix1Yg_MsmE0',
                duration: '4:20'
            },
            {
                id: 'bikki-song-6',
                title: 'Dar Lagcha Hai (Artist Version)',
                album: 'Acoustic Session',
                year: '2024',
                cover: 'https://i.ytimg.com/vi/29-7J4rVuNI/hqdefault.jpg',
                link: 'https://www.youtube.com/watch?v=29-7J4rVuNI',
                duration: '3:46'
            }
        ],
        events: [
            {
                id: 'bikki-event-1',
                title: 'Bikki Gurung & The Band — Kathmandu Live',
                date: '2026-12-26',
                time: '7:00 PM',
                venue: 'LOD (Lord of the Drinks)',
                location: 'Thamel, Kathmandu',
                description: 'Full-band headline performance featuring Mari Jau, Yo Hawalai, and Dar Lagcha.',
                ticketLink: 'https://www.instagram.com/bikkigurungofficial/',
                status: 'upcoming'
            },
            {
                id: 'bikki-event-2',
                title: 'Lakeside Acoustic Night — Pokhara',
                date: '2027-01-09',
                time: '7:30 PM',
                venue: 'Club Catwalk',
                location: 'Pokhara, Nepal',
                description: 'An intimate lakeside evening of acoustic favorites and live storytelling.',
                ticketLink: 'https://www.instagram.com/bikkigurungofficial/',
                status: 'upcoming'
            },
            {
                id: 'bikki-event-3',
                title: 'New York Winter Unplugged',
                date: '2027-02-14',
                time: '8:00 PM',
                venue: 'Melrose Ballroom',
                location: 'Queens, New York',
                description: 'Special Valentine’s night acoustic & band showcase.',
                ticketLink: '',
                status: 'soldout'
            }
        ],
        gallery: [
            {
                id: 'bikki-gallery-1',
                image: 'https://i.ytimg.com/vi/29-7J4rVuNI/hqdefault.jpg',
                caption: 'Dar Lagcha Hai — Live Acoustic Session',
                category: 'performance'
            },
            {
                id: 'bikki-gallery-2',
                image: 'https://i.ytimg.com/vi/bituOYCU3vA/maxresdefault.jpg',
                caption: 'Yo Hawalai — Official Music Video',
                category: 'performance'
            },
            {
                id: 'bikki-gallery-3',
                image: 'https://i.ytimg.com/vi/rmM9XP9j2ms/maxresdefault.jpg',
                caption: 'Dar Lagcha — Visuals & Recording',
                category: 'studio'
            },
            {
                id: 'bikki-gallery-4',
                image: 'https://i.ytimg.com/vi/s2_vYYa9mcc/maxresdefault.jpg',
                caption: 'Mari Jau 2 — On Set',
                category: 'backstage'
            },
            {
                id: 'bikki-gallery-5',
                image: 'https://i.ytimg.com/vi/bEDH4jzcuyg/maxresdefault.jpg',
                caption: 'Bholi — Acoustic Showcase',
                category: 'studio'
            },
            {
                id: 'bikki-gallery-6',
                image: 'https://i.ytimg.com/vi/ix1Yg_MsmE0/hqdefault.jpg',
                caption: 'Mari Jau — Fan Favorite Classics',
                category: 'performance'
            }
        ],
        messages: [],
        subscribers: []
    },

    // Check if we have a table for the key or if it's in site_content
    isCollection(key) {
        return ['music', 'events', 'gallery', 'messages', 'subscribers'].includes(key);
    },

    async get(key) {
        try {
            const url = this.isCollection(key) ? `${API_BASE}/${key}` : `${API_BASE}/content/${key}`;
            const res = await fetch(url);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return await res.json();
        } catch (err) {
            console.error(`Error fetching ${key}:`, err);
            return this.defaults[key];
        }
    },

    async getAll(key) {
        return await this.get(key);
    },

    async getById(key, id) {
        try {
            const res = await fetch(`${API_BASE}/${key}/${id}`);
            if (!res.ok) return null;
            return await res.json();
        } catch (err) {
            console.error(`Error fetching ${key} by id:`, err);
            return null;
        }
    },

    async set(key, value) {
        if (this.isCollection(key)) {
            console.warn('Set called on a collection. Use add/update/delete instead.');
            return;
        }
        try {
            const res = await fetch(`${API_BASE}/content/${key}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(value)
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return await res.json();
        } catch (err) {
            console.error(`Error setting ${key}:`, err);
        }
    },

    async add(key, item) {
        try {
            const res = await fetch(`${API_BASE}/${key}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(item)
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return await res.json();
        } catch (err) {
            console.error(`Error adding to ${key}:`, err);
            return null;
        }
    },

    async update(key, id, updatedItem) {
        try {
            const res = await fetch(`${API_BASE}/${key}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedItem)
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return await res.json();
        } catch (err) {
            console.error(`Error updating ${key}:`, err);
            return null;
        }
    },

    async delete(key, id) {
        try {
            const res = await fetch(`${API_BASE}/${key}/${id}`, { method: 'DELETE' });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return true;
        } catch (err) {
            console.error(`Error deleting from ${key}:`, err);
            return false;
        }
    },

    async resetAll() {
        try {
            await fetch(`${API_BASE}/admin/reset`, { method: 'POST' });
        } catch (err) {
            console.error('Error resetting data:', err);
        }
    },

    async exportAll() {
        try {
            const res = await fetch(`${API_BASE}/admin/export`);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return await res.json();
        } catch (err) {
            console.error('Error exporting data:', err);
            return {};
        }
    },

    async importAll(data) {
        try {
            await fetch(`${API_BASE}/admin/import`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
        } catch (err) {
            console.error('Error importing data:', err);
        }
    },

    async migrateFromLocalStorage() {
        const legacyData = {};
        const keys = ['bg_hero', 'bg_about', 'bg_contact', 'bg_settings', 'bg_music', 'bg_events', 'bg_gallery', 'bg_messages', 'bg_subscribers'];

        let hasData = false;
        keys.forEach(k => {
            const val = localStorage.getItem(k);
            if (val) {
                const standardKey = k.replace('bg_', '');
                legacyData[standardKey] = JSON.parse(val);
                hasData = true;
            }
        });

        if (hasData) {
            console.log('Detected legacy localStorage data. Migrating to Supabase...');
            await this.importAll(legacyData);
            // Optionally clear localStorage after migration
            // keys.forEach(k => localStorage.removeItem(k));
            return true;
        }
        return false;
    }
};

export default DB;
