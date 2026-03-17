const params = new URLSearchParams(window.location.search);
const editId = params.get('edit');

function getPosts() {
  return JSON.parse(localStorage.getItem('blogPosts') || '[]');
}

function savePosts(posts) {
  localStorage.setItem('blogPosts', JSON.stringify(posts));
}

// Preview em tempo real
document.getElementById('content').addEventListener('input', function () {
  const html = markdownToHtml(this.value);
  document.getElementById('preview').innerHTML = html || '<p class="preview-placeholder">Preview aparecerá aqui...</p>';
});

// Carregar post para edição
if (editId) {
  const post = getPosts().find(p => p.id === editId);
  if (post) {
    document.getElementById('editorTitle').textContent = 'Editar Post';
    document.getElementById('title').value = post.title;
    document.getElementById('tags').value = post.tags.join(', ');
    document.getElementById('content').value = post.content;
    document.getElementById('preview').innerHTML = markdownToHtml(post.content);
    document.getElementById('deleteBtn').style.display = 'inline-block';
  }
}

// Publicar / Atualizar
document.getElementById('postForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const posts = getPosts();
  const title = document.getElementById('title').value.trim();
  const tags = document.getElementById('tags').value.split(',').map(t => t.trim()).filter(Boolean);
  const content = document.getElementById('content').value.trim();

  if (editId) {
    const idx = posts.findIndex(p => p.id === editId);
    if (idx !== -1) posts[idx] = { ...posts[idx], title, tags, content };
  } else {
    posts.push({ id: Date.now().toString(), title, tags, content, date: new Date().toISOString() });
  }

  savePosts(posts);
  window.location.href = 'index.html';
});

// Excluir
document.getElementById('deleteBtn').addEventListener('click', function () {
  if (!confirm('Excluir este post?')) return;
  savePosts(getPosts().filter(p => p.id !== editId));
  window.location.href = 'index.html';
});
