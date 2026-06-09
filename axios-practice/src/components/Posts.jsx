import { useState, useEffect } from 'react';
import axios from 'axios';
function Posts() {
 // State declarations
 const [posts, setPosts] = useState([]);
 const [loading, setLoading] = useState(true);
 const [error, setError] = useState(null);
 const [searchTerm, setSearchTerm] = useState('');
 // Fetch data dari API menggunakan useEffect
 useEffect(() => {
 const fetchPosts = async () => {
 try {
 setLoading(true);
 setError(null);

 // GET request ke JSONPlaceholder API
 const response = await axios.get('https://jsonplaceholder.typicode.com/posts');

 console.log('Data fetched:', response.data);
 setPosts(response.data);
 } catch (err) {
 console.error('Error fetching data:', err);
 setError(err.message || 'Terjadi kesalahan saat mengambil data');
 } finally {
 setLoading(false);
 }
 };
 fetchPosts();
 }, []); // Empty dependency array = run once when component mounts
 // Filter posts based on search term
 const filteredPosts = posts.filter(post =>
 post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
 post.body.toLowerCase().includes(searchTerm.toLowerCase())
 );
 // Conditional Rendering: Loading State
 if (loading) {
   return (
 <div style={styles.loadingContainer}>
 <div style={styles.spinner}></div>
 <p>Loading posts...</p>
 </div>
 );
 }
 // Conditional Rendering: Error State
 if (error) {
 return (
 <div style={styles.errorContainer}>
 <h2>⚠️ Error</h2>
 <p>{error}</p>
 <button onClick={() => window.location.reload()} style={styles.retryButton}>
 Coba Lagi
 </button>
 </div>
 );
 }
 // Conditional Rendering: Success State
 return (
 <div style={styles.container}>
 <h1>📝 Daftar Posts</h1>
 <p>Total posts: {posts.length}</p>

 {/* Search input */}
 <input
 type="text"
 placeholder="🔍 Cari post berdasarkan judul atau isi..."
 value={searchTerm}
 onChange={(e) => setSearchTerm(e.target.value)}
 style={styles.searchInput}
 />

 {/* Posts list */}
 <div style={styles.postsGrid}>
 {filteredPosts.map(post => (
 <div key={post.id} style={styles.postCard}>
 <h3 style={styles.postTitle}>{post.title}</h3>
 <p style={styles.postBody}>{post.body}</p>
 <div style={styles.postFooter}>
 <span>📌 Post ID: {post.id}</span>
 <span>👤 User ID: {post.userId}</span>
 </div>
 </div>
 ))}
 </div>
 {/* Message when no search results */}
 {filteredPosts.length === 0 && (
 <p style={styles.noResults}>Tidak ada post yang cocok dengan pencarian.</p>
 )}
 </div>
 );
}
// CSS Styles
const styles = {
 container: {
 maxWidth: '1200px',
 margin: '0 auto',
 padding: '20px',
  fontFamily: 'Arial, sans-serif'
 },
 loadingContainer: {
 display: 'flex',
 flexDirection: 'column',
 alignItems: 'center',
 justifyContent: 'center',
 height: '100vh',
 fontFamily: 'Arial, sans-serif'
 },
 spinner: {
 width: '40px',
 height: '40px',
 border: '4px solid #f3f3f3',
 borderTop: '4px solid #3498db',
 borderRadius: '50%',
 animation: 'spin 1s linear infinite'
 },
 errorContainer: {
 textAlign: 'center',
 padding: '40px',
 fontFamily: 'Arial, sans-serif'
 },
 retryButton: {
 padding: '10px 20px',
 backgroundColor: '#007bff',
 color: 'white',
 border: 'none',
 borderRadius: '5px',
 cursor: 'pointer',
 marginTop: '10px'
 },
 searchInput: {
 width: '100%',
 padding: '12px',
 marginBottom: '20px',
 border: '1px solid #ccc',
 borderRadius: '8px',
 fontSize: '16px'
 },
 postsGrid: {
 display: 'grid',
 gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
 gap: '20px'
 },
 postCard: {
 backgroundColor: '#f8f9fa',
 padding: '15px',
 borderRadius: '8px',
 borderLeft: '4px solid #007bff',
 boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
 },
 postTitle: {
 margin: '0 0 10px 0',
 color: '#333',
 fontSize: '18px'
 },
 postBody: {
 color: '#666',
 lineHeight: '1.5',
 marginBottom: '10px'
 },
 postFooter: {
 display: 'flex',
 justifyContent: 'space-between',
 fontSize: '12px',
 color: '#999',
 borderTop: '1px solid #eee',
 paddingTop: '10px'
 },
 noResults: {
 textAlign: 'center',
 padding: '40px',
 color: '#888'
 }
};
// Add keyframes animation to document
const styleSheet = document.createElement("style");
styleSheet.textContent = `
 @keyframes spin {
 0% { transform: rotate(0deg); }
 100% { transform: rotate(360deg); }
 }
`;
document.head.appendChild(styleSheet);
export default Posts;