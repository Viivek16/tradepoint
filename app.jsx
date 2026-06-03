// Tradepoint homepage — root composition
function App() {
  const [modalOpen, setModalOpen] = React.useState(false);
  const openBook = React.useCallback(() => setModalOpen(true), []);
  const closeBook = React.useCallback(() => setModalOpen(false), []);
  return (
    <React.Fragment>
      <Nav onBook={openBook} />
      <main>
        <Hero onBook={openBook} />
        <Problem />
        <HowItWorks />
        <Security />
        <BuiltFor />
        <Platform />
        <BackedBy />
        <FinalCTA onBook={openBook} />
      </main>
      <Footer onBook={openBook} />
      <DemoModal open={modalOpen} onClose={closeBook} />
    </React.Fragment>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
