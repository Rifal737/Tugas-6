import useAxios from '../hooks/useAxios';
function WithCustomHook() {
 const { data: posts, loading, error, refetch } = useAxios(
 'https://jsonplaceholder.typicode.com/posts?_limit=5'
 );
 if (loading) {
 return (
 <div style={{ textAlign: 'center', padding: '40px' }}>
 <p>Loading...</p>
 </div>
 );
 }
 if (error) {
 return (
 <div style={{ textAlign: 'center', padding: '40px' }}>
 <p style={{ color: 'red' }}>Error: {error}</p>
 <button onClick={refetch}>Coba Lagi</button>
 </div>
 );
 }
 return (
 <div>
 <h1>Custom Hook useAxios</h1>
 <button onClick={refetch}>Refresh Data</button>
 {posts?.map(post => (
 <div key={post.id}>
 <h3>{post.title}</h3>
 <p>{post.body}</p>
 </div>
 ))}
 </div>
 );
}
export default WithCustomHook;