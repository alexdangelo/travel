# Travels

Alex D'Angelo's travel blog: <https://alexdangelo.com/travel/>

Built with [Jekyll](https://jekyllrb.com). GitHub Pages publishes every push to `main`.

## Run locally

Requires Ruby 3.3.

```sh
bundle install
bundle exec jekyll serve
```

Open <http://localhost:4000/travel/>.

## Add a post

1. Put images in `assets/uploads/`.
2. Create `_posts/YYYY-MM-DD-title.md`:

```yaml
---
layout: post
title: My post
date: 2020-04-12 16:12:00 -0700
description: One line for previews.
image: /assets/uploads/photo.jpg
tags:
- Florida
---
```

3. Run `sh scripts/thumbs.sh` to make the cover image's thumbnail for the home page (needs `brew install webp`).

In the post body, include the `/travel` prefix and the image's pixel size, so the page doesn't jump as photos load: `![Alt text](/travel/assets/uploads/photo.jpg){:width="1600" height="1067"}`

## Credits

Based on [Adam Blog](https://github.com/artemsheludko/adam-blog) by Artem Sheludko. Icons by [Font Awesome](https://fontawesome.com/license). Fonts: Lato and Montserrat ([OFL](assets/fonts/)). Licensed under [GPL v3](LICENSE).
