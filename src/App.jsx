export default function App() {
  return (
    <div
      style={{
        background: '#000',
        color: '#fff',
        minHeight: '100vh',
        fontFamily: 'Arial',
      }}
    >
      {/* Navbar */}
      <nav
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          padding: '20px 40px',
          borderBottom: '1px solid #222',
        }}
      >
        <h2>SKY WORLD</h2>

        <div style={{ display: 'flex', gap: '20px' }}>
          <a href="#" style={{ color: 'white' }}>Home</a>
          <a href="#" style={{ color: 'white' }}>About</a>
          <a href="#" style={{ color: 'white' }}>Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section
        style={{
          padding: '100px 40px',
          textAlign: 'center',
        }}
      >
        <h1
          style={{
            fontSize: '60px',
            marginBottom: '20px',
          }}
        >
          Modern Portfolio Website
        </h1>

        <p
          style={{
            color: '#aaa',
            maxWidth: '700px',
            margin: 'auto',
            lineHeight: '30px',
          }}
        >
          This is your premium personal portfolio and blog website.
        </p>

        <button
          style={{
            marginTop: '30px',
            padding: '15px 30px',
            borderRadius: '10px',
            border: 'none',
            cursor: 'pointer',
            fontSize: '16px',
          }}
        >
          Explore
        </button>
      </section>
    </div>
  )
}
{/* About Section */}

<section
  style={{
    padding: '80px 40px',
    background: '#111',
    textAlign: 'center',
  }}
>
  <h2 style={{ fontSize: '40px', marginBottom: '20px' }}>
    About Me
  </h2>

  <p
    style={{
      color: '#aaa',
      maxWidth: '700px',
      margin: 'auto',
      lineHeight: '30px',
    }}
  >
    I build modern portfolio websites and premium UI designs.
  </p>
</section>
{/* Services */}

<section
  style={{
    padding: '80px 40px',
    textAlign: 'center',
  }}
>
  <h2 style={{ fontSize: '40px', marginBottom: '50px' }}>
    Services
  </h2>

  <div
    style={{
      display: 'flex',
      gap: '20px',
      justifyContent: 'center',
      flexWrap: 'wrap',
    }}
  >
    <div
      style={{
        background: '#111',
        padding: '30px',
        borderRadius: '20px',
        width: '250px',
      }}
    >
      <h3>Web Design</h3>
      <p style={{ color: '#aaa' }}>
        Modern responsive websites.
      </p>
    </div>

    <div
      style={{
        background: '#111',
        padding: '30px',
        borderRadius: '20px',
        width: '250px',
      }}
    >
      <h3>Portfolio</h3>
      <p style={{ color: '#aaa' }}>
        Personal portfolio websites.
      </p>
    </div>
  </div>
</section>
{/* Contact */}

<section
  style={{
    padding: '80px 40px',
    background: '#111',
    textAlign: 'center',
  }}
>
  <h2 style={{ fontSize: '40px', marginBottom: '20px' }}>
    Contact
  </h2>

  <p style={{ color: '#aaa' }}>
    yourmail@gmail.com
  </p>
</section>