export type Profile = {
    id: string;
    name: string;
    designation: string;
    focus: string;
    bio: string;
    photo_url: string;
    type: 'faculty' | 'student';
    role?: string;
    roll_no?: string;
    branch?: string;
    year?: string;
    mobile?: string;
    email?: string;
    priority: number;
    created_at: string;
};

export type Event = {
    id: string;
    title: string;
    description: string;
    date: string;
    status: 'upcoming' | 'past';
    poster_url: string;
    gallery_urls: string[];
    speakers: string[];
    registration_link?: string;
    recap_blog?: string;
    created_at: string;
};

export type Application = {
    id: string;
    name: string;
    roll_no: string;
    branch: string;
    year: string;
    email: string;
    interest_area: 'Finance' | 'Marketing' | 'Strategy' | 'Entrepreneurship' | 'Operations';
    status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
    created_at: string;
};

export type Database = {
    public: {
        Tables: {
            profiles: {
                Row: Profile;
                Insert: Omit<Profile, 'id' | 'created_at'>;
                Update: Partial<Omit<Profile, 'id' | 'created_at'>>;
            };
            events: {
                Row: Event;
                Insert: Omit<Event, 'id' | 'created_at'>;
                Update: Partial<Omit<Event, 'id' | 'created_at'>>;
            };
            applications: {
                Row: Application;
                Insert: Omit<Application, 'id' | 'created_at'>;
                Update: Partial<Omit<Application, 'id' | 'created_at'>>;
            };
        };
    };
};
