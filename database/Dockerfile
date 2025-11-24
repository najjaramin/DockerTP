# Étape 1 : Choisir l'image officielle MySQL
FROM mysql:8.0

# Étape 2 : Configurer les variables d'environnement
ENV MYSQL_ROOT_PASSWORD=root
ENV MYSQL_DATABASE=contactsDB

# Étape 3 : Copier le script SQL pour initialiser la base de données
COPY init.sql /docker-entrypoint-initdb.d/

# Exposer le port MySQL
EXPOSE 3306
