function Alert({ show }) {
  return (
    <div className={`alert alert-warning ${show ? "" : "d-none"}`} role="alert">
      Failed to load repositories. Please try again later.
    </div>
  );
}

export default function Content({ readMe, showAlert }) {
  return (
    <main className="app-main">
      <div className="app-content-header">
        <Alert show={showAlert} />
        <div className="container-fluid">
          <h3 className="mb-0">{readMe?.title}</h3>
        </div>
      </div>
      <div className="app-content">
        <div 
          className="container-fluid"
          dangerouslySetInnerHTML={{__html: readMe?.querySelector("#readme").outerHTML}}
        >
        </div>
      </div>
    </main>
  );
}