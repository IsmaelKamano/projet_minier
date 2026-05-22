export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <span className="footer-left">© {year} République de Guinée — Ministère des Mines et de la Géologie</span>
      <span className="footer-center">SYSTÈME GENDÉLATE v3.2</span>
      <span className="footer-right">Administration Centrale · Direction des Mines</span>
    </footer>
  );
}
