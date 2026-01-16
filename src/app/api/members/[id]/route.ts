import { readDb, writeDb } from '@/lib/db';
import { NextResponse, NextRequest } from 'next/server';

export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: idString } = await params;
        const id = parseInt(idString);
        const db = await readDb();

        const initialLength = db.members.length;
        db.members = db.members.filter(m => m.id !== id);

        if (db.members.length === initialLength) {
            return NextResponse.json({ success: false, message: 'Member not found' }, { status: 404 });
        }

        await writeDb(db);
        return NextResponse.json({ success: true, message: 'Member deleted successfully' });
    } catch (error) {
        return NextResponse.json({ success: false, message: 'Failed to delete member' }, { status: 500 });
    }
}
