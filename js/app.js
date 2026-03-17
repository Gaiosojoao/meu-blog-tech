function getPosts() {
  return JSON.parse(localStorage.getItem('blogPosts') || '[]');
}

function renderPosts(posts) {
  const container = document.getElementById('postsContainer');
  const sorted = posts.sort((a, b) => new Date(b.date) - new Date(a.date));

  if (!sorted.length) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>Nenhum post ainda</h3>
        <p>Clique em "Novo Post" para publicar seu primeiro artigo.</p>
      </div>`;
    return;
  }

  container.innerHTML = sorted.map(post => {
    const excerpt = post.content.replace(/[#*`>]/g, '').slice(0, 120).trim() + '...';
    const readTime = Math.ceil(post.content.split(' ').length / 200);
    const date = new Date(post.date).toLocaleDateString('pt-BR');
    const tags = post.tags.map(t => `<span class="tag">${t}</span>`).join('');

    return `
      <div class="post-card">
        <div class="post-tags">${tags}</div>
        <h3><a href="post.html?id=${post.id}">${post.title}</a></h3>
        <p>${excerpt}</p>
        <div class="post-meta">
          <span>${date}</span>
          <span>•</span>
          <span>${readTime} min de leitura</span>
        </div>
        <div class="card-actions">
          <a href="post.html?id=${post.id}" class="btn-primary">Ler</a>
        </div>
      </div>`;
  }).join('');
}

// Tenta localStorage primeiro, senão carrega posts.json
const local = getPosts();
if (local.length) {
  renderPosts(local);
} else {
  fetch('posts.json')
    .then(r => r.json())
    .then(posts => renderPosts(posts))
    .catch(() => renderPosts([]));
}
