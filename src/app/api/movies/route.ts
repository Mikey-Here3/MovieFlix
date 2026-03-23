import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { movieSchema } from "@/lib/validations";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const movies = await prisma.movie.findMany({
      orderBy: { createdAt: "desc" },
      include: { category: true },
    });
    return NextResponse.json(movies);
  } catch (error) {
    console.error("[MOVIES_GET]", error);
    return new NextResponse("Internal server error", { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user.role !== "ADMIN") {
      return new NextResponse("Unauthorized", { status: 403 });
    }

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

    const movie = await prisma.movie.create({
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
    console.error("[MOVIES_POST]", error);
    return new NextResponse("Internal server error", { status: 500 });
  }
}
