import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <title>Algonova Wallet Demo</title>
      </Head>
      <main style={{ textAlign: 'center', padding: '2rem' }}>
        <h1>Algonova Wallet Product Demo</h1>
        <video width="720" controls>
          <source src="/algonova-demo.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </main>
    </>
  );
}
