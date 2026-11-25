// ============================================
// DATABASE LAYER - Supabase Shared Database
// ============================================
import { supabase } from './supabaseClient';

const DB = {
    defaults: {
        hero: {
            badgeText: 'Indie Music Artist',
            firstName: 'ALEX',
            lastName: 'REED',
            description: 'Captivating audiences with soulful melodies and powerful vocals. Experience contemporary acoustic and indie soundscapes crafted for the stage.',
            image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=800&fit=crop',
            statSongs: '40+',
            statShows: '150+',
            statFans: '500K+',
            ytSubscribers: '250K+',
            spotifyListeners: '120K+'
        },
        about: {
            image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&h=600&fit=crop',
            expYears: '10+',
            subtitle: 'A Voice That Resonates Beyond Borders',
            text1: 'Alex Reed is an independent singer, musician, and songwriter whose expressive sound blends warm acoustic arrangements with modern atmospheric production. Driven by a lifelong passion for storytelling through melody, Alex crafts songs built for both intimate rooms and festival stages.',
            text2: 'Over the past decade, Alex has released multiple studio EPs, headlined regional tours, and collaborated with session players and producers across the independent music scene.',
            feat1: 'Vocalist',
            feat2: 'Musician',
            feat3: 'Songwriter',
            feat4: 'Composer'
        },
        contact: {
            email: 'contact@example.com',
            phone: '+1 (555) 010-2030',
            location: 'Austin, TX',
            socialYoutube: 'https://youtube.com/@example',
            socialInstagram: 'https://instagram.com/example',
            socialFacebook: 'https://facebook.com/example',
            socialTiktok: 'https://tiktok.com/@example',
            socialSpotify: 'https://open.spotify.com'
        },
        settings: {
            username: 'admin',
            password: 'admin123',
            footerDesc: 'Independent singer, musician, and songwriter creating soulful melodies for listeners worldwide.'
        },
        music: [
            {
                id: 'demo-song-1',
                title: 'Midnight Echoes',
                album: 'Horizon Sessions',
                year: '2026',
                cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=400&fit=crop',
                link: 'https://open.spotify.com',
                duration: '3:42'
            },
            {
                id: 'demo-song-2',
                title: 'Golden Hour Drift',
                album: 'Acoustic Tales',
                year: '2025',
                cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=400&fit=crop',
                link: 'https://open.spotify.com',
                duration: '4:05'
            },
            {
                id: 'demo-song-3',
                title: 'City Lights',
                album: 'Single',
                year: '2025',
                cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
                link: 'https://open.spotify.com',
                duration: '3:18'
            },
            {
                id: 'demo-song-4',
                title: 'Paper Planes',
                album: 'Horizon Sessions',
                year: '2024',
                cover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop',
                link: 'https://open.spotify.com',
                duration: '3:55'
            }
        ],
        events: [
            {
                id: 'demo-event-1',
                title: 'Autumn Acoustic Tour',
                date: '2026-12-12',
                time: '8:00 PM',
                venue: 'The Velvet Hall',
                location: 'Austin, TX',
                description: 'An intimate evening of live acoustic performances.',
                ticketLink: 'https://example.com/tickets',
                status: 'upcoming'
            },
            {
                id: 'demo-event-2',
                title: 'Winter Soundscape Festival',
                date: '2027-01-18',
                time: '7:30 PM',
                venue: 'Skyline Amphitheater',
                location: 'Denver, CO',
                description: 'Full band live performance.',
                ticketLink: 'https://example.com/tickets',
                status: 'upcoming'
            },
            {
                id: 'demo-event-3',
                title: 'Studio Unplugged Night',
                date: '2027-02-05',
                time: '9:00 PM',
                venue: 'Echo Room',
                location: 'Seattle, WA',
                description: 'Special unplugged set.',
                ticketLink: '',
                status: 'soldout'
            }
        ],
        gallery: [
            {
                id: 'demo-gallery-1',
                image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600&h=400&fit=crop',
                caption: 'Live Festival Stage',
                category: 'performance'
            },
            {
                id: 'demo-gallery-2',
                image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600&h=400&fit=crop',
                caption: 'Late Night Studio Session',
                category: 'studio'
            },
            {
                id: 'demo-gallery-3',
                image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=600&h=400&fit=crop',
                caption: 'Acoustic Spotlight',
                category: 'performance'
            },
            {
                id: 'demo-gallery-4',
                image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&h=400&fit=crop',
                caption: 'Sold Out Arena Crowd',
                category: 'performance'
            },
            {
                id: 'demo-gallery-5',
                image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600&h=400&fit=crop',
                caption: 'Songwriting & Keys',
                category: 'studio'
            },
            {
                id: 'demo-gallery-6',
                image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=600&h=400&fit=crop',
                caption: 'Summer Tour Encore',
                category: 'backstage'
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
        if (!supabase) return this.defaults[key];

        if (this.isCollection(key)) {
            const { data, error } = await supabase.from(key).select('*').order('created_at', { ascending: false });
            if (error) { console.error(`Error fetching ${key}:`, error); return []; }
            return data;
        } else {
            const { data, error } = await supabase.from('site_content').select('data').eq('key', key).maybeSingle();
            if (error) { console.error(`Error fetching ${key}:`, error); return this.defaults[key]; }
            return data ? data.data : this.defaults[key];
        }
    },

    async getAll(key) {
        return await this.get(key);
    },

    async getById(key, id) {
        if (!supabase) return null;
        const { data, error } = await supabase.from(key).select('*').eq('id', id).single();
        if (error) { console.error(`Error fetching ${key} by id:`, error); return null; }
        return data;
    },

    async set(key, value) {
        if (!supabase) return;
        if (this.isCollection(key)) {
            // Usually we add/update/delete items individually for collections, 
            // but if we must set the whole array:
            console.warn('Set called on a collection. Use add/update/delete instead.');
        } else {
            const { error } = await supabase.from('site_content').upsert({ key, data: value, updated_at: new Date() });
            if (error) console.error(`Error setting ${key}:`, error);
        }
    },

    async add(key, item) {
        if (!supabase) return null;
        const { data, error } = await supabase.from(key).insert([item]).select();
        if (error) { console.error(`Error adding to ${key}:`, error); return null; }
        return data[0];
    },

    async update(key, id, updatedItem) {
        if (!supabase) return null;
        const { data, error } = await supabase.from(key).update(updatedItem).eq('id', id).select();
        if (error) { console.error(`Error updating ${key}:`, error); return null; }
        return data[0];
    },

    async delete(key, id) {
        if (!supabase) return;
        const { error } = await supabase.from(key).delete().eq('id', id);
        if (error) console.error(`Error deleting from ${key}:`, error);
    },

    async resetAll() {
        if (!supabase) return;
        for (const [key, value] of Object.entries(this.defaults)) {
            await this.set(key, value);
        }
    },

    async exportAll() {
        if (!supabase) return {};
        const keys = ['hero', 'about', 'contact', 'settings', 'music', 'events', 'gallery', 'messages', 'subscribers'];
        const results = await Promise.all(keys.map(k => this.get(k)));
        return keys.reduce((acc, key, i) => {
            acc[key] = results[i];
            return acc;
        }, {});
    },

    async importAll(data) {
        if (!supabase) return;
        for (const [key, value] of Object.entries(data)) {
            if (this.isCollection(key)) {
                // For collections, we clear and then insert
                await supabase.from(key).delete().neq('id', '00000000-0000-0000-0000-000000000000'); // Delete all
                if (Array.isArray(value) && value.length > 0) {
                    // Remove IDs from items to allow Supabase to generate new ones, or keep if wanting to preserve
                    const itemsToInsert = value.map(({ id, created_at, updated_at, ...rest }) => rest);
                    await supabase.from(key).insert(itemsToInsert);
                }
            } else {
                await this.set(key, value);
            }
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
