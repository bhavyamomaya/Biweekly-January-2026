import fs from 'fs/promises';
import path from 'path';
import { Member, Project } from '@/types';

const dbPath = path.join(process.cwd(), 'src/data/db.json');

export interface DB {
    members: Member[];
    projects: Project[];
}

export async function readDb(): Promise<DB> {
    try {
        const data = await fs.readFile(dbPath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading DB:', error);
        return { members: [], projects: [] };
    }
}

export async function writeDb(data: DB): Promise<boolean> {
    try {
        await fs.writeFile(dbPath, JSON.stringify(data, null, 2), 'utf8');
        return true;
    } catch (error) {
        console.error('Error writing DB:', error);
        return false;
    }
}

export async function getMembers(): Promise<Member[]> {
    const db = await readDb();
    return db.members;
}

export async function updateMembers(members: Member[]): Promise<boolean> {
    const db = await readDb();
    db.members = members;
    return writeDb(db);
}

export async function getProjects(): Promise<Project[]> {
    const db = await readDb();
    return db.projects;
}

export async function updateProjects(projects: Project[]): Promise<boolean> {
    const db = await readDb();
    db.projects = projects;
    return writeDb(db);
}
