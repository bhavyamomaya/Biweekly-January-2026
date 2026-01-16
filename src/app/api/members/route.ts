import { getMembers, updateMembers, writeDb, readDb } from '@/lib/db';
import { NextResponse, NextRequest } from 'next/server';
import { Member } from '@/types';

export async function GET() {
    const members = await getMembers();
    return NextResponse.json(members);
}

export async function PUT(request: NextRequest) {
    try {
        const updates: Member[] = await request.json();
        const db = await readDb();

        // Create a map of updates for faster lookup
        const updatesMap = new Map(updates.map(u => [u.id, u]));

        // Update existing members or add new ones if they don't exist (optional, but safer to stick to update logic)
        db.members = db.members.map(member => {
            if (updatesMap.has(member.id)) {
                return updatesMap.get(member.id)!;
            }
            return member;
        });

        await writeDb(db);
        return NextResponse.json({ success: true, message: 'Members updated successfully' });
    } catch (error) {
        return NextResponse.json({ success: false, message: 'Failed to update members' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const newMember: Member = await request.json();
        const db = await readDb();

        // Generate new ID
        const maxId = db.members.reduce((max, m) => Math.max(max, m.id), 0);
        newMember.id = maxId + 1;

        db.members.push(newMember);
        await writeDb(db);

        return NextResponse.json({ success: true, message: 'Member created successfully', member: newMember });
    } catch (error) {
        return NextResponse.json({ success: false, message: 'Failed to create member' }, { status: 500 });
    }
}
