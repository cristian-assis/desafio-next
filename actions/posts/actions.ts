"use server";

import { db } from "@/lib/db";

const itemsPerPage = 6;
export async function fetchPosts(currentPage: number){
    const offset = (currentPage - 1) * itemsPerPage

    const posts = await db.orm.public.Post
        .orderBy((post) => post.name.asc())
        .limit(itemsPerPage)
        .offset(offset)
        .all();
    const { total: count } = await db.orm.public.Post.aggregate((aggregate) => ({
        total: aggregate.count(),
    }));

    const totalPages = Math.ceil(count / itemsPerPage)

    return {posts, totalPages}
}
export async function fetchPostById(id:number | undefined) {
    if (id === undefined) {
        throw new Error("Post ID is required");
    }

    return db.orm.public.Post.whereUnique({ id }).first();
}
const itemsAdminPerPage = 4;
export async function fetchAdminPosts(currentPage: number){
    const offset = (currentPage - 1) * itemsAdminPerPage

    const posts = await db.orm.public.Post
        .orderBy((post) => post.id.asc())
        .limit(itemsAdminPerPage)
        .offset(offset)
        .all();
    const { total: count } = await db.orm.public.Post.aggregate((aggregate) => ({
        total: aggregate.count(),
    }));

    const totalPages = Math.ceil(count / itemsAdminPerPage)

    return {posts, totalPages}
}

export async function getBestProducts(){
    return db.orm.public.Post
        .select("id", "name", "price", "content")
        .limit(6)
        .all();
}