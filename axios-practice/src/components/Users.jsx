import { useState, useEffect } from 'react';
import axios from 'axios';
function Users() {
 const [users, setUsers] = useState([]);
 const [loading, setLoading] = useState(true);
 const [error, setError] = useState(null);
 const [selectedUser, setSelectedUser] = useState(null);
 const [userPosts, setUserPosts] = useState([]);
 const [showPosts, setShowPosts] = useState(false);
 // Fetch all users
 useEffect(() => {
 const fetchUsers = async () => {
 try {
 setLoading(true);
 const response = await axios.get('https://jsonplaceholder.typicode.com/users');
 setUsers(response.data);
 setError(null);
 } catch (err) {
 setError('Gagal mengambil data pengguna. Silakan coba lagi.');
 console.error(err);
 } finally {
 setLoading(false);
 }
 };
 fetchUsers();
 }, []);
 // Fetch posts by user ID
 const fetchUserPosts = async (userId) => {
 try {
 setLoading(true);
 const response = await
axios.get(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
 setUserPosts(response.data);
 setShowPosts(true);
 } catch (err) {
 setError('Gagal mengambil posts pengguna.');
 } finally {
 setLoading(false);
 }
 };
 const handleUserClick = (user) => {
 setSelectedUser(user);
 fetchUserPosts(user.id);
 };
 const closeModal = () => {
 setShowPosts(false);
 setSelectedUser(null);
 setUserPosts([]);
 };
 if (loading && users.length === 0) {
 return (
 <div style={styles.loadingContainer}>
 <div style={styles.spinner}></div>
 <p>Loading users...</p>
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
 <h1>👥 Daftar Pengguna</h1>
 <p>Total users: {users.length}</p>

 <div style={styles.usersGrid}>
 {users.map(user => (
 <div
 key={user.id}
 style={styles.userCard}
 onClick={() => handleUserClick(user)}
 >
 <div style={styles.userAvatar}>
 {user.name.charAt(0).toUpperCase()}
 </div>
 <h3 style={styles.userName}>{user.name}</h3>
 <p style={styles.userEmail}>📧 {user.email}</p>
 <p style={styles.userCompany}>🏢 {user.company.name}</p>
 <button style={styles.viewButton}>Lihat Posts →</button>
 </div>
 ))}
 </div>
 {/* Modal untuk menampilkan posts user */}
 {showPosts && selectedUser && (
 <div style={styles.modalOverlay} onClick={closeModal}>
 <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
 <div style={styles.modalHeader}>
 <h2>Posts oleh {selectedUser.name}</h2>
 <button style={styles.closeButton} onClick={closeModal}>×</button>
 </div>
 <div style={styles.modalBody}>
 {userPosts.length === 0 ? (
 <p>Belum ada posts.</p>
 ) : (
 userPosts.map(post => (
 <div key={post.id} style={styles.postItem}>
 <h4>{post.title}</h4>
 <p>{post.body}</p>
 </div>
 ))
 )}
 </div>
 </div>
 </div>
 )}
 </div>
 );
}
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
 usersGrid: {
 display: 'grid',
 gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
 gap: '20px',
 marginTop: '20px'
 },
 userCard: {
 backgroundColor: '#fff',
 borderRadius: '10px',
 padding: '20px',
 boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
 textAlign: 'center',
 cursor: 'pointer',
 transition: 'transform 0.2s, box-shadow 0.2s'
 },
 userAvatar: {
 width: '60px',
 height: '60px',
 borderRadius: '50%',
 backgroundColor: '#007bff',
 color: 'white',
 display: 'flex',
 alignItems: 'center',
 justifyContent: 'center',
 fontSize: '24px',
 fontWeight: 'bold',
 margin: '0 auto 15px'
 },
 userName: {
 margin: '0 0 5px 0',
 color: '#333'
 },
 userEmail: {
 color: '#666',
 fontSize: '14px',
 margin: '5px 0'
 },
 userCompany: {
 color: '#888',
 fontSize: '12px',
 margin: '5px 0 15px'
 },
 viewButton: {
 backgroundColor: '#28a745',
 color: 'white',
 border: 'none',
 padding: '8px 16px',
 borderRadius: '5px',
 cursor: 'pointer'
 },
 modalOverlay: {
 position: 'fixed',
 top: 0,
 left: 0,
 right: 0,
 bottom: 0,
 backgroundColor: 'rgba(0,0,0,0.5)',
 display: 'flex',
 alignItems: 'center',
 justifyContent: 'center',
 zIndex: 1000
 },
 modalContent: {
 backgroundColor: 'white',
 borderRadius: '10px',
 width: '90%',
 maxWidth: '600px',
 maxHeight: '80vh',
 overflow: 'hidden'
 },
 modalHeader: {
 display: 'flex',
 justifyContent: 'space-between',
 alignItems: 'center',
 padding: '15px 20px',
 borderBottom: '1px solid #eee'
 },
 closeButton: {
 backgroundColor: 'transparent',
 border: 'none',
 fontSize: '24px',
 cursor: 'pointer'
 },
 modalBody: {
 padding: '20px',
 overflowY: 'auto',
 maxHeight: 'calc(80vh - 60px)'
 },
 postItem: {
 padding: '10px',
 marginBottom: '10px',
 borderBottom: '1px solid #eee'
 }
};
// Add keyframes
const styleSheet = document.createElement("style");
styleSheet.textContent = `
 @keyframes spin {
 0% { transform: rotate(0deg); }
 100% { transform: rotate(360deg); }
 }
 .user-card:hover {
 transform: translateY(-5px);
 box-shadow: 0 4px 12px rgba(0,0,0,0.15);
 }
`;
document.head.appendChild(styleSheet);

export default Users;

import Users from './components/Users';
function App() {
 return (
 <div>
 <Users />
 </div>
 );
}
export default App;