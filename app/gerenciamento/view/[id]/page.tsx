import Link from 'next/link'
import { notFound } from 'next/navigation';
import { fetchPostById } from '@/actions/posts/actions';
import { Livro } from "@/types/data";
import ViewAux from '@/components/Gerenciamento/ViewAux';

type Livros = {
    post: Livro
}
export default async function Page(props: {params: Promise<{ id: string}>}) {
    const params = await props.params;
    const id = parseInt(params.id, 10)
    const post = await fetchPostById(id);
    if (!post) notFound();

    return(
        <div>
            <Link href="../" className='z-0 absolute w-full h-full bg-[#46432f]'></Link>
            <ViewAux post={post}/>
        </div>
    );
}
