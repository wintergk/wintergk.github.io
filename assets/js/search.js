fetch(
  `${document.querySelector('link[rel="stylesheet"]').href.replace(/assets\/css\/style\.css.*/, "")}search.json`,
)
  .then((response) => response.json())
  .then((posts) => {
    const input = document.querySelector("#post-search");
    const results = document.querySelector("#search-results");
    input.addEventListener("input", () => {
      const term = input.value.trim().toLocaleLowerCase();
      results.replaceChildren();
      if (!term) return;
      posts
        .filter((post) =>
          `${post.title} ${post.content}`.toLocaleLowerCase().includes(term),
        )
        .forEach((post) => {
          const item = document.createElement("li");
          const link = document.createElement("a");
          link.href = post.url;
          link.textContent = post.title;
          item.append(link);
          results.append(item);
        });
    });
  });
