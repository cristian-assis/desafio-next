"use server"
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function deletePost(id:number | undefined){
    if (id === undefined) {
        throw new Error("Post ID is required");
    }

    await db.orm.public.Post.where({ id }).deleteFirst();
    revalidatePath('/gerenciamento');
}
export async function createPost(formData: FormData) {
    const name = formData.get("name") as string;
    const price = formData.get("price") as string;
    const content = formData.get("content") as string;
    await db.orm.public.Post.create({
        name,
        price: Number(price),
        content,
    });
    revalidatePath('/gerenciamento/create');
}

export async function editPost(formData: FormData) {
    const name = formData.get("name") as string;
    const price = formData.get("price") as string;
    const content = formData.get("content") as string;
    const idstring = formData.get("id") as string;
    const id = Number(idstring);
    await db.orm.public.Post.where({ id }).updateFirst({
        name,
        price: Number(price),
        content,
    });

    revalidatePath('/gerenciamento');
}
