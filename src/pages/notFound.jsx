const notFound = () => {
    return (
        <div style={styles.container}>
            <h1 style={styles.title}>404 - Page Not Found</h1>
            <p style={styles.message}>The page you are looking for does not exist.</p>
            <a href="/" style={styles.link}>Go Home</a>
        </div>
    )
}
    const styles = {
        container: {
            textAlign: 'center',
            padding: '2rem',
            color: '#fff',
        },

    title: {
        fontSize: '2rem',
        marginBottom: '1rem',
    },
    message: {
        fontSize: '18px',
        marginBottom: '30px',
    },
    link: {
        color: '#58a6ff',
        textDecoration: 'none',
        fontWeight: 'bold',
        transition: 'color 0.2s ease',
    },
    
    }


export default notFound