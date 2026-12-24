import { db } from "@/lib/db";

const itemsPerPage = 6;

export async function fetchFilteredPosts(query: string, currentPage: number){
    const offset = (currentPage - 1) * itemsPerPage
    const pattern = `%${query.replace(/[\\%_]/g, "\\$&")}%`;
    const filteredPosts = db.orm.public.Post.with((posts) =>
        query !== "" && posts.where((post) => post.name.ilike(pattern))
    );
    const posts = await filteredPosts
        .orderBy((post) => post.name.asc())
        .limit(itemsPerPage)
        .offset(offset)
        .all();
    const { total: count } = await filteredPosts.aggregate((aggregate) => ({
        total: aggregate.count(),
    }));

    const totalPages =  Math.ceil(count / itemsPerPage)

    return {posts, count, totalPages};
}