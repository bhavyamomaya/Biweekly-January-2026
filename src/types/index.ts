export interface Activity {
    type: string;
    icon?: string;
    title: string;
}

export interface KPIs {
    bugScore: number;
    bugCount: number;
    courses: number;
    courseDetails?: string;
    activities: Activity[];
    history: number[];
}

export interface Member {
    id: number;
    name: string;
    role: string;
    avatar: string;
    kpis: KPIs;
}

export interface Project {
    id: number;
    name: string;
    status: 'Active' | 'Testing' | 'Done';
    members: number[];
    description: string;
}

export interface User {
    username: string;
    role: 'admin' | 'user';
}
