 import Link from 'next/link';
 async function getPosts(){
    const res = await fetch('https://jsonplaceholder.typicode.com/posts',{
        cache: 'no-store'// SSR dynamique
    });
    if (!res.ok){
        throw new Error('Erreur lors du changement des posts');
    }
    return res.json();
 }
//  const posts=[
//     { id:1, title: 'Introduction à Next.js',slug: 'intro-nextjs' },
//     { id:2, title: 'React Server Components',slug: 'react-server-components' },
//     { id:3, title: 'Déploiement sur Vercel',slug: 'deploiement-vercel' },
//     ];
 export  default async function Blog(){
    const posts = await getPosts();
 return(
    <div className="p-8">
    <h1 className="text-3xl font-boldmb-6">Articles du Blog </h1>
    <div className="space-y-4">
        {posts.map((post)=>(
            <div key={post.id}className="borderp-4roundedhover:shadow-lg">
            <Link href={`/blog/${post.id}`}>
            <h2 className="text-xl font-semiboldtext-blue-600hover:underline">
                {post.title}
            </h2>
            </Link>
            </div>
        ))}
    </div>
    </div>
 );
}