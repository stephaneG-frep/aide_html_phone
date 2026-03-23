export type HtmlTemplate = {
  name: string;
  description: string;
  code: string;
};

export const htmlTemplates: HtmlTemplate[] = [
  {
    name: 'Page de base',
    description: 'Structure HTML5 minimale',
    code: `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ma Page</title>
</head>
<body>
    <h1>Bienvenue</h1>
    <p>Contenu de la page</p>
</body>
</html>`,
  },
  {
    name: 'Page avec navigation',
    description: 'En-tete, navigation et contenu',
    code: `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mon Site</title>
</head>
<body>
    <header>
        <h1>Mon Site Web</h1>
        <nav>
            <ul>
                <li><a href="#accueil">Accueil</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </nav>
    </header>
    <main>
        <section id="accueil">
            <h2>Accueil</h2>
            <p>Bienvenue sur mon site</p>
        </section>
    </main>
    <footer>
        <p>&copy; 2026 Mon Site</p>
    </footer>
</body>
</html>`,
  },
  {
    name: 'Formulaire de contact',
    description: 'Formulaire complet',
    code: `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Formulaire de Contact</title>
</head>
<body>
    <h1>Contactez-nous</h1>
    <form action="/submit" method="post">
        <label for="nom">Nom :</label>
        <input type="text" id="nom" name="nom" required>
        <br><br>
        <label for="email">Email :</label>
        <input type="email" id="email" name="email" required>
        <br><br>
        <label for="message">Message :</label>
        <textarea id="message" name="message" rows="5" required></textarea>
        <br><br>
        <button type="submit">Envoyer</button>
    </form>
</body>
</html>`,
  },
  {
    name: 'Galerie d images',
    description: 'Grille d images simples',
    code: `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Galerie</title>
    <style>
        .gallery {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 10px;
        }
        .gallery img {
            width: 100%;
            height: 200px;
            object-fit: cover;
        }
    </style>
</head>
<body>
    <h1>Ma Galerie</h1>
    <div class="gallery">
        <img src="image1.jpg" alt="Image 1">
        <img src="image2.jpg" alt="Image 2">
        <img src="image3.jpg" alt="Image 3">
        <img src="image4.jpg" alt="Image 4">
        <img src="image5.jpg" alt="Image 5">
        <img src="image6.jpg" alt="Image 6">
    </div>
</body>
</html>`,
  },
  {
    name: 'Tableau de donnees',
    description: 'Tableau HTML structure',
    code: `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Tableau</title>
    <style>
        table {
            border-collapse: collapse;
            width: 100%;
        }
        th, td {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: left;
        }
        th {
            background-color: #4CAF50;
            color: white;
        }
    </style>
</head>
<body>
    <h1>Donnees</h1>
    <table>
        <thead>
            <tr>
                <th>Nom</th>
                <th>Email</th>
                <th>Ville</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Jean Dupont</td>
                <td>jean@example.com</td>
                <td>Paris</td>
            </tr>
            <tr>
                <td>Marie Martin</td>
                <td>marie@example.com</td>
                <td>Lyon</td>
            </tr>
        </tbody>
    </table>
</body>
</html>`,
  },
  {
    name: 'Landing page',
    description: 'Page d accueil simple',
    code: `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Landing Page</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
        }
        .hero {
            background: linear-gradient(135deg, #ffd66b 0%, #f1b248 100%);
            color: #3c2500;
            padding: 100px 20px;
            text-align: center;
        }
        .features {
            display: flex;
            justify-content: space-around;
            padding: 50px 20px;
        }
        .feature {
            text-align: center;
            max-width: 300px;
        }
    </style>
</head>
<body>
    <div class="hero">
        <h1>Votre Produit</h1>
        <p>La solution parfaite pour vos besoins</p>
        <button>Commencer</button>
    </div>
    <div class="features">
        <div class="feature">
            <h3>Rapide</h3>
            <p>Performance optimale</p>
        </div>
        <div class="feature">
            <h3>Securise</h3>
            <p>Protection de vos donnees</p>
        </div>
        <div class="feature">
            <h3>Simple</h3>
            <p>Interface intuitive</p>
        </div>
    </div>
</body>
</html>`,
  },
];
