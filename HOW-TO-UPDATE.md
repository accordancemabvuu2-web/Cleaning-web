# HOW TO UPDATE ID CLEANING WEBSITE

Setup:
- My repo (where I edit): accordancemabvuu2-web/Cleaning-web = origin
- Client repo (live site): idcleaningsolutionscanada/cleaning-web = mine
- Local folder: Documents\GitHub\Cleaning-web

Steps in VS Code terminal:
1. git pull origin main
2. Edit files
3. npm run build
4. git add .
5. git commit -m "describe change"
6. git push origin main
7. git push mine main --force

Live site updates in 1-2 min.
If login popup: sign in as idcleaningsolutionscanada / admin@idcleaningsolutions.ca, NOT personal account.

Check remotes if error:
git remote -v
origin = accordancemabvuu2-web
mine = idcleaningsolutionscanada

If mine missing, add once:
git remote add mine https://github.com/idcleaningsolutionscanada/cleaning-web.git

After push: open idcleaningsolutions.ca, Ctrl+F5
