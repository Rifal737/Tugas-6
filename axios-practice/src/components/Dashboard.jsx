import { useState, useEffect } from 'react';
import axios from 'axios';
function Dashboard() {
 const [posts, setPosts] = useState([]);
 const [users, setUsers] = useState([]);
 const [comments, setComments] = useState([]);
 const [loading, setLoading] = useState(true);
 const [error, setError] = useState(null);
 const [activeTab, setActiveTab] = useState('posts');
 useEffect(() => {
 const fetchAllData = async () => {
 try {
 setLoading(true);

 // Concurrent requests dengan Promise.all
 const [postsRes, usersRes, commentsRes] = await Promise.all([
 axios.get('https://jsonplaceholder.typicode.com/posts?_limit=10'),
 axios.get('https://jsonplaceholder.typicode.com/users'),
 axios.get('https://jsonplaceholder.typicode.com/comments?_limit=10')
 ]);

 setPosts(postsRes.data);
 setUsers(usersRes.data);
 setComments(commentsRes.data);
 setError(null);
 } catch (err) {
 setError('Gagal mengambil data. Silakan coba lagi.');
 console.error(err);
 } finally {
 setLoading(false);
 }
 };
 fetchAllData();
 }, []);
 if (loading) {
 return (
 <div style={styles.loadingContainer}>
 <div style={styles.spinner}></div>
 <p>Loading dashboard data...</p>
 <p style={{ fontSize: '12px', color: '#888' }}>Mengambil posts, users, dan comments...</p>
 </div>
 );
 }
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
 return (
 <div style={styles.container}>
 <h1>📊 Dashboard API Data</h1>

 {/* Tab Navigation */}
 <div style={styles.tabs}>
 <button
 onClick={() => setActiveTab('posts')}
 style={activeTab === 'posts' ? styles.activeTab : styles.tab}
 >
 📝 Posts ({posts.length})
 </button>
 <button
 onClick={() => setActiveTab('users')}
 style={activeTab === 'users' ? styles.activeTab : styles.tab}
 >
 👥 Users ({users.length})
 </button>
 <button
 onClick={() => setActiveTab('comments')}
 style={activeTab === 'comments' ? styles.activeTab : styles.tab}
 >
 💬 Comments ({comments.length})
 </button>
 </div>

 {/* Tab Content */}
 <div style={styles.tabContent}>
 {activeTab === 'posts' && (
 <div>
 <h2>Recent Posts</h2>
 {posts.map(post => (
 <div key={post.id} style={styles.card}>
 <h3>{post.title}</h3>
 <p>{post.body}</p>
 <small>User ID: {post.userId}</small>
 </div>
 ))}
 </div>
 )}

 {activeTab === 'users' && (
 <div>
 <h2>Users</h2>
 <div style={styles.usersGrid}>
 {users.map(user => (
 <div key={user.id} style={styles.userCard}>
 <h3>{user.name}</h3>
 <p>📧 {user.email}</p>
 <p>📞 {user.phone}</p>
 <p>🏢 {user.company.name}</p>
 </div>
 ))}
 </div>
 </div>
 )}

 {activeTab === 'comments' && (
 <div>
 <h2>Recent Comments</h2>
 {comments.map(comment => (
 <div key={comment.id} style={styles.card}>
 <h3>{comment.name}</h3>
 <p>{comment.body}</p>
 <small>📧 {comment.email}</small>
 </div>
 ))}
 </div>
 )}
 </div>
 </div>
 );
}
const styles = {
 container: {
 maxWidth: '1000px',
 margin: '0 auto',
 padding: '20px',
 fontFamily: 'Arial, sans-serif'
 },
 loadingContainer: {
 display: 'flex',
 flexDirection: 'column',
 alignItems: 'center',
 justifyContent: 'center',
 height: '100vh'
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
 padding: '40px'
 },
 retryButton: {
 padding: '10px 20px',
 backgroundColor: '#007bff',
 color: 'white',
 border: 'none',
 borderRadius: '5px',
 cursor: 'pointer'
 },
 tabs: {
 display: 'flex',
 gap: '10px',
 marginBottom: '20px',
 borderBottom: '1px solid #ddd',
 paddingBottom: '10px'
 },
 tab: {
 padding: '10px 20px',
 backgroundColor: 'transparent',
 border: 'none',
 cursor: 'pointer',
 fontSize: '16px',
 borderRadius: '5px'
 },
 activeTab: {
 padding: '10px 20px',
 backgroundColor: '#007bff',
 color: 'white',
 border: 'none',
 cursor: 'pointer',
 fontSize: '16px',
 borderRadius: '5px'
 },
 tabContent: {
 padding: '20px 0'
 },
 card: {
 backgroundColor: '#f8f9fa',
 padding: '15px',
 marginBottom: '15px',
 borderRadius: '8px',
 borderLeft: '4px solid #007bff'
 },
 usersGrid: {
 display: 'grid',
 gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
 gap: '15px'
 },
 userCard: {
 backgroundColor: '#f8f9fa',
 padding: '15px',
 borderRadius: '8px'
 }
};
// Add keyframes
const styleSheet = document.createElement("style");
styleSheet.textContent = `
 @keyframes spin {
 0% { transform: rotate(0deg); }
 100% { transform: rotate(360deg); }
 }
`;
document.head.appendChild(styleSheet);
export default Dashboard;