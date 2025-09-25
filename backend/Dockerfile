FROM node:18

# Créer un dossier de travail dans le conteneur
WORKDIR /app

# Copier package.json avant le code pour utiliser le cache Docker 
COPY package*.json ./

# Installer les dépendances
RUN npm install

# Copier le reste du code
COPY . .

# Exposer le port
EXPOSE 3000

# Lancer l'application
CMD ["npm", "start"]