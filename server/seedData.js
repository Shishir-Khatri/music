import { SiteContent, Music, Event, Gallery } from './models.js';

export const SEED_DATA = {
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
            title: 'Yo Hawalai (Feat. Upasana Singh Thakuri)',
            album: 'Official Music Video',
            year: '2025',
            cover: 'https://i.ytimg.com/vi/bituOYCU3vA/maxresdefault.jpg',
            link: 'https://www.youtube.com/watch?v=bituOYCU3vA',
            duration: '4:48'
        },
        {
            title: 'Dar Lagcha',
            album: 'Official Music Video',
            year: '2024',
            cover: 'https://i.ytimg.com/vi/rmM9XP9j2ms/maxresdefault.jpg',
            link: 'https://www.youtube.com/watch?v=rmM9XP9j2ms',
            duration: '4:12'
        },
        {
            title: 'Mari Jau 2',
            album: 'Official Music Video',
            year: '2023',
            cover: 'https://i.ytimg.com/vi/s2_vYYa9mcc/maxresdefault.jpg',
            link: 'https://www.youtube.com/watch?v=s2_vYYa9mcc',
            duration: '4:35'
        },
        {
            title: 'Bholi',
            album: 'Single',
            year: '2023',
            cover: 'https://i.ytimg.com/vi/bEDH4jzcuyg/maxresdefault.jpg',
            link: 'https://www.youtube.com/watch?v=bEDH4jzcuyg',
            duration: '3:54'
        },
        {
            title: 'Mari Jau',
            album: 'Classic Hit',
            year: '2018',
            cover: 'https://i.ytimg.com/vi/ix1Yg_MsmE0/hqdefault.jpg',
            link: 'https://www.youtube.com/watch?v=ix1Yg_MsmE0',
            duration: '4:20'
        },
        {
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
            image: 'https://i.ytimg.com/vi/29-7J4rVuNI/hqdefault.jpg',
            caption: 'Dar Lagcha Hai — Live Acoustic Session',
            category: 'performance'
        },
        {
            image: 'https://i.ytimg.com/vi/bituOYCU3vA/maxresdefault.jpg',
            caption: 'Yo Hawalai — Official Music Video',
            category: 'performance'
        },
        {
            image: 'https://i.ytimg.com/vi/rmM9XP9j2ms/maxresdefault.jpg',
            caption: 'Dar Lagcha — Visuals & Recording',
            category: 'studio'
        },
        {
            image: 'https://i.ytimg.com/vi/s2_vYYa9mcc/maxresdefault.jpg',
            caption: 'Mari Jau 2 — On Set',
            category: 'backstage'
        },
        {
            image: 'https://i.ytimg.com/vi/bEDH4jzcuyg/maxresdefault.jpg',
            caption: 'Bholi — Acoustic Showcase',
            category: 'studio'
        },
        {
            image: 'https://i.ytimg.com/vi/ix1Yg_MsmE0/hqdefault.jpg',
            caption: 'Mari Jau — Fan Favorite Classics',
            category: 'performance'
        }
    ]
};

export async function ensureSeeded() {
    const existingContent = await SiteContent.countDocuments();
    if (existingContent === 0) {
        for (const key of ['hero', 'about', 'contact', 'settings']) {
            await SiteContent.create({ key, data: SEED_DATA[key] });
        }
        console.log('Seeded site_content into MongoDB.');
    }

    if ((await Music.countDocuments()) === 0) {
        await Music.insertMany(SEED_DATA.music);
        console.log('Seeded music into MongoDB.');
    }

    if ((await Event.countDocuments()) === 0) {
        await Event.insertMany(SEED_DATA.events);
        console.log('Seeded events into MongoDB.');
    }

    if ((await Gallery.countDocuments()) === 0) {
        await Gallery.insertMany(SEED_DATA.gallery);
        console.log('Seeded gallery into MongoDB.');
    }
}
