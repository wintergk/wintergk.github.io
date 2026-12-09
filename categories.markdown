---
layout: page
title: 카테고리
permalink: /categories/
---

{% assign category_groups = site.categories | sort %}
{% for category in category_groups %}

<section id="{{ category[0] | slugify }}">
  <h2>{{ category[0] }}</h2>
  <ul>{% for post in category[1] %}<li><a href="{{ post.url | relative_url }}">{{ post.title }}</a></li>{% endfor %}</ul>
</section>
{% endfor %}
