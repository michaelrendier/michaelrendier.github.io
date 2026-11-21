# michaelrendier.github.io

The central page for the repositories of **Michael Rendier** (Cody Michael Allison): a repository index, a gallery page for every repository, and one searchable catalog of every generated image.

Contact: [the.wandering.god@gmail.com](mailto:the.wandering.god@gmail.com) · [Facebook](https://facebook.com/rendier) · [ORCID 0009-0007-7239-6760](https://orcid.org/0009-0007-7239-6760)

- `index.html`: the repository index and combined catalog (reads each repository's gallery page at run time).
- `gallery/<Repository>.html`: the gallery page of each repository (it forwards to the repository's own image gallery where one exists, otherwise it is a page that grows with the repository).
- `assets/headers/`: the repository header images (web-size copies of the images uploaded as each repository's social preview).
- Built by `ContextPlease/claude/galleries/build_site.py`.
