import { getProjects, updateProjects } from '@/lib/db';
import { NextResponse, NextRequest } from 'next/server';

export async function GET() {
    try {
        const projects = await getProjects();
        return NextResponse.json(projects || []);
    } catch (error) {
        console.error('Error fetching projects:', error);
        return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 });
    }
}

export async function PUT(request: NextRequest) {
    try {
        const data = await request.json();
        await updateProjects(data);
        return NextResponse.json({ success: true, message: 'Projects updated successfully' });
    } catch (error) {
        return NextResponse.json({ success: false, message: 'Failed to update projects' }, { status: 500 });
    }
}
