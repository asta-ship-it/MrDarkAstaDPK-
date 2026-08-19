# MrDarkAstaMikaelson-DPK

Bot de modération pour groupes Signal, basé sur **signal-cli-rest-api**
(Signal n'ayant pas d'API bot officielle, ce projet passe par ce pont REST
open-source auto-hébergé).

## Fonctionnalités

- `!tag [message]` — mentionne tous les membres du groupe
- `!kick +numéro` — retire un membre précis (admin uniquement)
- `!kickall` — retire tous les membres sauf les admins (admin uniquement)
- `!ping` — test de disponibilité
- `!help` — liste des commandes

## Prérequis

1. **signal-cli-rest-api** doit tourner (via Docker) et être lié à un numéro
   de téléphone enregistré comme bot :

   ```bash
   docker run -d --name signal-api \
     -p 8080:8080 \
     -v $(pwd)/signal-cli-config:/home/.local/share/signal-cli \
     -e MODE=native \
     bbernhard/signal-cli-rest-api
   ```

2. Enregistrez/liez le numéro du bot via l'API (`/v1/register` ou
   `/v1/qrcodelink` pour lier comme appareil secondaire à un compte existant).
   Voir la doc : https://github.com/bbernhard/signal-cli-rest-api

3. Node.js 18+ installé sur la machine qui fera tourner ce bot.

## Installation

```bash
npm install
cp config.example.json config.json
```

Éditez `config.json` :

```json
{
  "botName": "MrDarkAstaMikaelson-DPK",
  "signalApiUrl": "http://localhost:8080",
  "botNumber": "+509XXXXXXXX",
  "prefix": "!",
  "admins": ["+509XXXXXXXX"],
  "pollIntervalMs": 2000
}
```

- `botNumber` : le numéro Signal utilisé par le bot
- `admins` : liste des numéros autorisés à utiliser `!kick` et `!kickall`
- `prefix` : préfixe des commandes (par défaut `!`)

## Lancement

```bash
npm start
```

Le bot se met en écoute des messages et répond dans les groupes où il est
membre.

## Important — permissions Signal

Pour que `!kick` / `!kickall` fonctionnent réellement, **le numéro du bot
doit être administrateur du groupe Signal**. Sans ce rôle, Signal refusera
la modification de la liste des membres.

## Ajouter une commande

Créez un fichier dans `commands/` (ex. `commands/mycommand.js`) qui exporte
une fonction `async (ctx) => {...}`. Il sera chargé automatiquement au
démarrage. `ctx` contient : `signal`, `config`, `groupId`, `sender`, `args`,
`replyTo`.

## Sécurité

- Ne partagez jamais votre `config.json` rempli (il contient des numéros
  réels et l'accès admin du bot).
- Limitez `admins` aux personnes de confiance : elles peuvent vider un groupe
  entier avec `!kickall`.
