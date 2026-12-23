# Portfolio
All content is in `data/portfolio.json`: name, initials, role, intro, email, links, formspree (optional endpoint), photo, resume,
highlights[], about, projects[] {title, domain, problem, solution, stack[], evaluation, contribution, limitations, image, demo, repo},
skills {category: []}, capstone (null or {name, users, problem, architecture, deployment, evaluation, contribution, limitations, live, repo, video}),
training[[title,text]], education[[title,text]], certifications[[title,text]], blog[{title,url}]. Empty fields are hidden.
The page title and share tags are in `index.html`.

Run locally: `python -m http.server 8000`, then open http://localhost:8000
Deploy: push these files to a GitHub repo, then Settings > Pages > Deploy from a branch > main / root.
