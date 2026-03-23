import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { movieSchema } from "@/lib/validations";

export const dynamic = "force-dynamic";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const movie = await prisma.movie.findUnique({
      where: { id },
      include: { category: true },
    });
    
    if (!movie) {
      return new NextResponse("Not found", { status: 404 });
    }

    return NextResponse.json(movie);
  } catch (error) {
    console.error("[MOVIE_GET]", error);
    return new NextResponse("Internal server error", { status: 500 });
  }
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "ADMIN") {
      return new NextResponse("Unauthorized", { status: 403 });
    }

    const { id } = await params;
    const body = await req.json();
    const validation = movieSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(validation.error.format(), { status: 400 });
    }

    const {
      title,
      description,
      posterUrl,
      downloadLink,
      releaseDate,
      categoryId,
    } = validation.data;

    const existingMovie = await prisma.movie.findUnique({
      where: { id },
    });

    if (!existingMovie) {
      return new NextResponse("Not found", { status: 404 });
    }

    const movie = await prisma.movie.update({
      where: { id },
      data: {
        title,
        description,
        posterUrl,
        downloadLink,
        releaseDate: releaseDate ? new Date(releaseDate) : null,
        categoryId,
      },
    });

    return NextResponse.json(movie);
  } catch (error) {
    console.error("[MOVIE_PUT]", error);
    return new NextResponse("Internal server error", { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "ADMIN") {
      return new NextResponse("Unauthorized", { status: 403 });
    }

    const { id } = await params;
    const existing = await prisma.movie.findUnique({ where: { id } });
    
    if (!existing) {
        return new NextResponse("Not found", { status: 404 });
    }

    const movie = await prisma.movie.delete({
      where: { id },
    });

    return NextResponse.json(movie);
  } catch (error) {
    console.error("[MOVIE_DELETE]", error);
    return new NextResponse("Internal server error", { status: 500 });
  }
}
