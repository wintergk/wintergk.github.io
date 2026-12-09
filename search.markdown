---
layout: page
title: 블로그 검색
permalink: /search/
---

<label for="post-search">검색어</label>
<input id="post-search" type="search" placeholder="제목이나 내용을 입력하세요" autocomplete="off">
<ul id="search-results" class="post-list" aria-live="polite"></ul>
<script src="{{ '/assets/js/search.js' | relative_url }}" defer></script>
