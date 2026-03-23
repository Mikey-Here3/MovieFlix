import * as z from "zod";

export const categorySchema = z.object({
  name: z.string().min(2, "Category name must be at least 2 characters."),
  slug: z.string().min(2, "Slug must be at least 2 characters."),
});

export const movieSchema = z.object({
  title: z.string().min(1, "Title is required."),
  description: z.string().min(10, "Description must be at least 10 characters."),
  posterUrl: z.string().url("Must be a valid URL."),
  downloadLink: z.string().url("Must be a valid URL."),
  releaseDate: z.string().optional().nullable(), // expecting an ISO date string
  categoryId: z.string().min(1, "Category is required."),
});
