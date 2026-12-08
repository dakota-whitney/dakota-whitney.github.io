export default function Header() {
  return (
    <nav className="app-header navbar navbar-expand bg-body">
      <div className="container-fluid">
        <ul className="navbar-nav">
          <li className="nav-item">
            <a className="nav-link" data-lte-toggle="sidebar" role="button">
              <i className="bi bi-list"></i>
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}