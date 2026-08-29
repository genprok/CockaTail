export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      © {year} NoJuo, LLC · CockaTail · BUILT ON REQUEST · MEASURE TWICE, POUR ONCE
    </footer>
  );
}
