fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
  .then(response => response.json())
  .then(data => {
    const newsContainer = document.getElementById('news');

    data.forEach(article => {
      const newsItem = document.createElement('div');
      newsItem.classList.add('news-item');
      newsItem.innerHTML = `
        <h2>${article.title}</h2>
        <p>${article.body}</p>
      `;
      newsContainer.appendChild(newsItem);
    });
  })
  .catch(error => {
    console.error('Error fetching news:', error);
    document.getElementById('news').innerHTML = '<p>Failed to load news. Please try again later.</p>';
  });
