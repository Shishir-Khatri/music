import mongoose from 'mongoose';

const schemaOptions = {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    toJSON: {
        virtuals: true,
        versionKey: false,
        transform: (_, ret) => {
            ret.id = ret._id.toString();
            delete ret._id;
            return ret;
        }
    }
};

const siteContentSchema = new mongoose.Schema({
    key: { type: String, required: true, unique: true },
    data: { type: mongoose.Schema.Types.Mixed, required: true }
}, schemaOptions);

const musicSchema = new mongoose.Schema({
    title: { type: String, required: true },
    album: { type: String, default: null },
    year: { type: String, default: null },
    cover: { type: String, default: null },
    link: { type: String, default: null },
    duration: { type: String, default: null }
}, schemaOptions);

const eventSchema = new mongoose.Schema({
    title: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, default: null },
    venue: { type: String, required: true },
    location: { type: String, default: null },
    description: { type: String, default: null },
    ticketLink: { type: String, default: null },
    ticket_link: { type: String, default: null },
    image: { type: String, default: null },
    status: { type: String, default: 'upcoming' }
}, schemaOptions);

const gallerySchema = new mongoose.Schema({
    image: { type: String, required: true },
    caption: { type: String, default: null },
    category: { type: String, default: 'performance' }
}, schemaOptions);

const messageSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, default: null },
    message: { type: String, required: true },
    date: { type: Date, default: Date.now }
}, schemaOptions);

const subscriberSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true }
}, schemaOptions);

export const SiteContent = mongoose.model('SiteContent', siteContentSchema);
export const Music = mongoose.model('Music', musicSchema);
export const Event = mongoose.model('Event', eventSchema);
export const Gallery = mongoose.model('Gallery', gallerySchema);
export const Message = mongoose.model('Message', messageSchema);
export const Subscriber = mongoose.model('Subscriber', subscriberSchema);

export const COLLECTIONS = {
    music: Music,
    events: Event,
    gallery: Gallery,
    messages: Message,
    subscribers: Subscriber
};
