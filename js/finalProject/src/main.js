import './style.css';
let blogs = [];
const dropdown = document.getElementById('blogDropdown');
let postsContainer;
const restartLink = document.getElementById('restart');

async function fetchBlogs() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) {
      throw new Error(`${response.status} - ${response.statusText}`);
    }
    blogs = await response.json();
  } catch (error) {
    console.error(error);
  }

  // console.log(blogs);
  dropdown.innerHTML = 
  '';
  const hiddenOption = document.createElement('option');
  hiddenOption.textContent = 'Select a blog/user';
  hiddenOption.hidden = true;
  dropdown.appendChild(hiddenOption);
  blogs.forEach(b => {
    const option = document.createElement('option');
    option.textContent = `Name:  ${b.name} Website:  ${b.website} Company:  ${b.company.name}`;
    option.value = b.id;
    dropdown.appendChild(option);
  });
  dropdown.addEventListener('change', e => {
    e.preventDefault();
    fetchPosts(e.target.value);
  });
}

fetchBlogs();

async function fetchPosts(blogId) {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${blogId}`);
    if (!response.ok) {
      throw new Error(`${response.status} - ${response.statusText}`);
    }
    const posts = await response.json();
    displayPosts(posts);
  } catch (error) { 
    console.error(error);
  }
}

function displayPosts(posts) { 
  if (!postsContainer) {
    postsContainer = document.createElement('div');
    postsContainer.id = 'postsContainer';
    document.querySelector('#app').appendChild(postsContainer);
  } else {
    postsContainer.innerHTML = '';
    postsContainer.style.display = 'block';
  }
  posts.forEach(post => {
    const postElement = document.createElement('div');
    postElement.classList.add('post');
    const titleElement = document.createElement('h2');
    titleElement.textContent = post.title;
    const bodyElement = document.createElement('p');
    bodyElement.textContent = post.body;
    const commentsButton = document.createElement('button');
    commentsButton.textContent = 'Show Comments';
    commentsButton.addEventListener('click', () => {
      if (commentsButton.textContent === 'Show Comments') {
        commentsButton.textContent = 'Hide Comments';
        displayComments(post.id, postElement, commentsButton);
      } else {
        commentsButton.textContent = 'Show Comments';
        hideComments(postElement);
      }
    });
    postElement.append(titleElement, bodyElement, commentsButton);
    postsContainer.appendChild(postElement);
  });
}

async function displayComments(postId, postElement, commentsButton) { 
  commentsButton.disabled = true;

  const commentContainer = document.createElement('div');
  commentContainer.classList.add('comments');
  let comments;
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`);
    if (!response.ok) {
      throw new Error(`${response.status} - ${response.statusText}`);
    }
    comments = await response.json();
  } catch(e) {
    console.error(e);
    commentsButton.textContent = 'Show Comments';
    return;
  } finally {
    commentsButton.disabled = false;
  }
  comments.forEach(comment => {
    const commentElement = document.createElement('div');
    const titleElement = document.createElement('h3');
    titleElement.textContent = comment.name;
    titleElement.classList.add('comment-title');
    const bodyElement = document.createElement('p');
    bodyElement.textContent = comment.body;
    const hr = document.createElement('hr');
    commentElement.append(titleElement, bodyElement, hr);
    commentContainer.appendChild(commentElement);
  });
  postElement.appendChild(commentContainer);
}

function hideComments(postElement) {
  postElement.querySelector('.comments')?.remove();
}

restartLink.addEventListener('click', () => {
  if (postsContainer) {
    postsContainer.innerHTML = '';
    postsContainer.style.display = 'none';
  }
  dropdown.selectedIndex = 0;
});
