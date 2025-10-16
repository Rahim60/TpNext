async function getPostsById(id){
    const res = await fetch('https://jsonplaceholder.typicode.com/posts/'+id,{
        cache: 'no-store'//SSR dynamique
    });
    if (!res.ok){
        throw new Error('Erreur lors du chargement du post'); 
    }
    return res.json();
} 
async function getCommentsByPost(id){
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`,{
        cache: 'no-store'
    });
    if (!res.ok){
        throw new Error('Erreur lors du chargement des commentaires');
    }
    return res.json();
}
 
 
 export default async function BlogPost({ params }) {
    const { slug } = await params;
    const post = await getPostsById(slug);
    const comments = await getCommentsByPost(slug);
    return (
        <>
            <article className="p-8 max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold mb-4">
                Article : {post.title}
            </h1>
            <p className="text-gray-600 mb-4">
                Publié le {new Date().toLocaleDateString()}
            </p>
            <div className="prose">
            <p>{post.body}</p>
            </div>
            </article>

            <article className="p-8 max-w-3xl mx-auto">
                <h2 className="text-4xl font-bold mb-4">Commentaires</h2>
                {comments.map((elmt, index) => (
                <div className = "prose" key={index}>
                    <h3><strong>{elmt.name} -- {elmt.email}</strong>:</h3>
                    <p className="text-gray-600 mb-4">{elmt.body}</p>
                    <div>--------------------------------------------------------------------------------------------------------------</div>
                </div>
                ))}
            </article>
        </>
    );
 }