 import Link from 'next/link';
 import './globals.css';
 export default function RootLayout({children}){
    return(
        <html lang="fr">
        <body>
        <nav className="bg-gray-800text-whitep-4">
        <div className="containermx-autoflexgap-6">
        <Link href="/"className="hover:underline">
              Accueil
        </Link>
        <Link href="/about"className="hover:underline">
              À propos
        </Link>
        <Link href="/blog"className="hover:underline">
            Blog
        </Link>
        </div>
        </nav>
        {children}
        </body>
        </html>
    )
}