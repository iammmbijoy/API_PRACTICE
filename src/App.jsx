import React, { useState, useEffect } from 'react';

const App = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastDeletedId, setLastDeletedId] = useState(null);

  const API_URL = 'https://jsonplaceholder.typicode.com/posts';

  // 1. Fetch & Display (Read)
  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch posts');
        return res.json();
      })
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // 2. Update Record (Edit both Title and Body) using prompt() & PUT request
  const handleEdit = (post) => {
    const newTitle = window.prompt('Enter new title:', post.title);
    if (newTitle === null || newTitle.trim() === '') return;

    const newBody = window.prompt('Enter new body:', post.body);
    if (newBody === null || newBody.trim() === '') return;

    // Stop if nothing changed
    if (newTitle === post.title && newBody === post.body) return;

    fetch(`${API_URL}/${post.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: post.id,
        title: newTitle,
        body: newBody,
        userId: post.userId,
      }),
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to update post');
        return res.json();
      })
      .then(() => {
        // Update both title and body on the screen without reload
        setPosts(
          posts.map((item) =>
            item.id === post.id
              ? { ...item, title: newTitle, body: newBody }
              : item
          )
        );
      })
      .catch((err) => alert(err.message));
  };

  // 3. Remove Record (Delete), Show Remaining Count & Last Deleted Post ID
  const handleDelete = (id) => {
    fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to delete post');

        const remainingPosts = posts.filter((item) => item.id !== id);
        setPosts(remainingPosts);
        setLastDeletedId(id);

        alert(`Deleted Post ID: ${id} | Remaining posts: ${remainingPosts.length}`);
      })
      .catch((err) => alert(err.message));
  };

  if (loading) return <h3 style={{ textAlign: 'center', marginTop: '40px' }}>Loading posts...</h3>;
  if (error) return <h3 style={{ color: 'red', textAlign: 'center', marginTop: '40px' }}>{error}</h3>;

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Post Dashboard</h1>

      {/* Live Count & Last Deleted ID Info at the Top */}
      <div style={styles.statusBar}>
        <span style={styles.countBadge}>Total Posts Remaining: {posts.length}</span>
        {lastDeletedId !== null && (
          <span style={styles.deletedBadge}>Last Deleted Post ID: {lastDeletedId}</span>
        )}
      </div>

      {/* Responsive CSS Grid Layout */}
      <div style={styles.grid}>
        {posts.map((post) => (
          <div key={post.id} style={styles.card}>
            <div>
              {/* Title: Bolded at the top */}
              <h3 style={styles.title}>{post.title}</h3>
              {/* Body: Main text content */}
              <p style={styles.body}>{post.body}</p>
            </div>

            {/* Actions: Edit and Delete buttons at the bottom */}
            <div style={styles.actions}>
              <button onClick={() => handleEdit(post)} style={styles.editBtn}>
                Edit
              </button>
              <button onClick={() => handleDelete(post.id)} style={styles.deleteBtn}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 4. UI & Styling Requirements (CSS Grid & Card Styling)
const styles = {
  container: {
    padding: '24px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f4f6f9',
    minHeight: '100vh',
    color: '#222',
  },
  header: {
    textAlign: 'center',
    marginBottom: '12px',
    color: '#1a202c',
  },
  statusBar: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    marginBottom: '24px',
    flexWrap: 'wrap',
  },
  countBadge: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#2563eb',
    backgroundColor: '#dbeafe',
    padding: '6px 14px',
    borderRadius: '20px',
  },
  deletedBadge: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#dc2626',
    backgroundColor: '#fee2e2',
    padding: '6px 14px',
    borderRadius: '20px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '20px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  card: {
    border: '1px solid #cbd5e1',
    backgroundColor: '#ffffff',
    padding: '20px',
    borderRadius: '8px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)',
  },
  title: {
    fontWeight: 'bold',
    fontSize: '18px',
    marginTop: 0,
    marginBottom: '12px',
    color: '#1e293b',
    textTransform: 'capitalize',
  },
  body: {
    fontSize: '14px',
    lineHeight: '1.5',
    color: '#475569',
    marginBottom: '20px',
  },
  actions: {
    display: 'flex',
    gap: '10px',
  },
  editBtn: {
    padding: '8px 14px',
    backgroundColor: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  deleteBtn: {
    padding: '8px 14px',
    backgroundColor: '#dc2626',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
};

export default App;