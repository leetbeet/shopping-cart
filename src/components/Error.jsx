import Nav from './Nav';

export default function Error() {
  return (
    <>
      <Nav />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          marginTop: '100px',
          padding: '0 8px',
          textAlign: 'center',
        }}
      >
        <h2>404 - Page Not Found</h2>
        <p>Sorry, we couldn’t find the page you were looking for.</p>
      </div>
    </>
  );
}
