import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "82vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "120px 24px 64px",
      }}
    >
      <p className="creative-space__eyebrow">Error 404</p>
      <h1 className="creative-space__title">
        Not all journeys go <span className="serif">as planned.</span>
      </h1>
      <p className="creative-space__subtitle" style={{ marginBottom: 28 }}>
        The page you’re looking for doesn’t exist or has been moved.
      </p>
      <Link href="/" className="btn-primary">
        Return to Creative Space
      </Link>
    </main>
  );
}
