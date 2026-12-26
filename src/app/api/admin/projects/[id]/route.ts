import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { handleApiError } from '@/lib/api-error';
import { projectInputSchema } from '@/lib/project-schema';
import { getProjectSlug, keepOldSlug } from '@/lib/content';
import { slugify } from '@/lib/slug';

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requireAdmin();
    const { id } = await params;
    const project = await db.project.findUnique({ where: { id } });
    if (!project) return NextResponse.json({ error: 'Proyek tidak ditemukan.' }, { status: 404 });
    return NextResponse.json(project);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await requireAdmin();
    const { id } = await params;
    // Partial: the status button in the project list sends only `published`.
    const data = projectInputSchema.partial().parse(await request.json());
    const before = await db.project.findUnique({ where: { id }, select: { title: true } });
    const oldSlug = before && ((await getProjectSlug(id)) ?? slugify(before.title));

    const project = await db.project.update({ where: { id }, data: { ...data, updatedBy: session.name } });
    if (before && oldSlug && slugify(before.title) !== slugify(project.title)) await keepOldSlug(oldSlug, id);

    revalidatePath('/', 'layout');
    return NextResponse.json(project);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requireAdmin();
    const { id } = await params;
    await db.project.delete({ where: { id } });

    revalidatePath('/', 'layout');
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleApiError(error);
  }
}
