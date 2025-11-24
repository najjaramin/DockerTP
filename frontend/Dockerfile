# Étape 1 : Choisir l'image de base Node.js
FROM node:20

# Étape 2 : Définir le dossier de travail dans le conteneur
WORKDIR /app

# Étape 3 : Copier les fichiers package.json et package-lock.json pour installer les dépendances
COPY package*.json ./

# Installer les dépendances
RUN npm install

# Étape 4 : Copier tous les fichiers du frontend dans le conteneur
COPY . .

# Étape 5 : Exposer le port utilisé par l'application
EXPOSE 4000

# Étape 6 : Définir la commande pour démarrer le serveur
CMD ["node", "server.js"]
