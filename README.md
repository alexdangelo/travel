# Travels

Alex D'Angelo's travel blog: <https://alexdangelo.com/travel/>

Built with [Jekyll](https://jekyllrb.com). GitHub Pages publishes every push to `master`.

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
- Blog
---
```

In the post body, include the `/travel` prefix: `![Alt text](/travel/assets/uploads/photo.jpg)`

## Credits

Based on [Adam Blog](https://github.com/artemsheludko/adam-blog) by Artem Sheludko. Icons by [Font Awesome](https://fontawesome.com/license). Fonts: Lato and Montserrat ([OFL](assets/fonts/)). Licensed under [GPL v3](LICENSE).
