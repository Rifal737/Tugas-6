import { useState, useEffect } from 'react';
import axios from 'axios';
function Todos() {
 const [todos, setTodos] = useState([]);
 const [loading, setLoading] = useState(true);
 const [error, setError] = useState(null);
 const [filter, setFilter] = useState('all'); // all, completed, pending
 useEffect(() => {
 const fetchTodos = async () => {
 try {
 setLoading(true);
 const response = await axios.get('https://jsonplaceholder.typicode.com/todos?_limit=20');
 setTodos(response.data);
 } catch (err) {
 setError(err.message);
 } finally {
 setLoading(false);
 }
 };
 fetchTodos();
 }, []);
 const toggleTodo = async (id, completed) => {
 // Optimistic update
 setTodos(todos.map(todo =>
 todo.id === id ? { ...todo, completed: !completed } : todo
 ));
 // Try to update on server (optional)
 try {
 await axios.patch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
 completed: !completed
 });
 } catch (err) {
 console.error('Failed to update on server:', err);
 }
 };
 const getFilteredTodos = () => {
 if (filter === 'completed') return todos.filter(t => t.completed);
 if (filter === 'pending') return todos.filter(t => !t.completed);
 return todos;
 };
 const filteredTodos = getFilteredTodos();
 const completedCount = todos.filter(t => t.completed).length;
 const pendingCount = todos.filter(t => !t.completed).length;
 if (loading) {
 return (
 <div style={styles.loadingContainer}>
 <div style={styles.spinner}></div>
 <p>Loading todos...</p>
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
 <h1>✅ Todo List (Dari API)</h1>

 {/* Stats */}
 <div style={styles.stats}>
 <span>Total: {todos.length}</span>
 <span style={{ color: '#28a745' }}>Selesai: {completedCount}</span>
 <span style={{ color: '#dc3545' }}>Pending: {pendingCount}</span>
 </div>

 {/* Filter buttons */}
 <div style={styles.filterButtons}>
 <button onClick={() => setFilter('all')} style={filter === 'all' ? styles.activeFilter :
styles.filter}>
 Semua
 </button>
 <button onClick={() => setFilter('completed')} style={filter === 'completed' ?
styles.activeFilter : styles.filter}>
 Selesai
 </button>
 <button onClick={() => setFilter('pending')} style={filter === 'pending' ?
styles.activeFilter : styles.filter}>
 Pending
 </button>
 </div>

 {/* Progress bar */}
 <div style={styles.progressContainer}>
 <div style={{
 ...styles.progressBar,
 width: `${(completedCount / todos.length) * 100}%`
 }} />
 </div>

 {/* Todo list */}
 <ul style={styles.todoList}>
 {filteredTodos.map(todo => (
 <li key={todo.id} style={styles.todoItem}>
 <label style={styles.todoLabel}>
 <input
 type="checkbox"
 checked={todo.completed}
 onChange={() => toggleTodo(todo.id, todo.completed)}
 style={styles.checkbox}
 />
 <span style={{
 textDecoration: todo.completed ? 'line-through' : 'none',
 color: todo.completed ? '#888' : '#333'
 }}>
 {todo.title}
 </span>
 </label>
 <span style={todo.completed ? styles.completedBadge : styles.pendingBadge}>
 {todo.completed ? 'Selesai' : 'Pending'}
 </span>
 </li>
 ))}
 </ul>
 </div>
 );
}
const styles = {
 container: {
 maxWidth: '600px',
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
 stats: {
 display: 'flex',
 justifyContent: 'space-between',
 padding: '10px',
 backgroundColor: '#f8f9fa',
 borderRadius: '8px',
 marginBottom: '15px'
 },
 filterButtons: {
 display: 'flex',
 gap: '10px',
 marginBottom: '20px'
 },
 filter: {
 padding: '8px 16px',
 backgroundColor: '#e9ecef',
 border: 'none',
 borderRadius: '20px',
 cursor: 'pointer'
 },
 activeFilter: {
 padding: '8px 16px',
 backgroundColor: '#007bff',
 color: 'white',
 border: 'none',
 borderRadius: '20px',
 cursor: 'pointer'
 },
 progressContainer: {
 height: '8px',
 backgroundColor: '#e0e0e0',
 borderRadius: '4px',
 marginBottom: '20px',
 overflow: 'hidden'
 },
 progressBar: {
 height: '100%',
 backgroundColor: '#28a745',
 transition: 'width 0.3s ease'
 },
 todoList: {
 listStyle: 'none',
 padding: 0
 },
 todoItem: {
 display: 'flex',
 justifyContent: 'space-between',
 alignItems: 'center',
 padding: '12px',
 marginBottom: '8px',
 backgroundColor: '#f8f9fa',
 borderRadius: '8px'
 },
 todoLabel: {
 display: 'flex',
 alignItems: 'center',
 gap: '10px',
 cursor: 'pointer',
 flex: 1
 },
 checkbox: {
 width: '18px',
 height: '18px',
 cursor: 'pointer'
 },
 completedBadge: {
 backgroundColor: '#28a745',
 color: 'white',
 padding: '4px 8px',
 borderRadius: '20px',
 fontSize: '12px'
 },
 pendingBadge: {
 backgroundColor: '#dc3545',
 color: 'white',
 padding: '4px 8px',
 borderRadius: '20px',
 fontSize: '12px'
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
export default Todos;
