import { getRepos, RepoLink } from "./Repos";
import { useState, useEffect } from "react";

export default function Sidebar({ setLoading, setReadMe, setShowAlert }) {
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    getRepos()
      .then(({ data }) => setRepos(data))
      .catch(() => setShowAlert(true));
  }, []);

  return (
    <aside
      className="app-sidebar bg-body-secondary shadow"
      data-bs-theme="dark"
    >
      <div className="sidebar-brand">
        <a href="#" className="brand-link">
          <span className="brand-text fw-light">Dakota's Projects</span>
        </a>
      </div>
      <div className="sidebar-wrapper">
        <nav className="mt-2" aria-label="Main navigation">
          <ul
            className="nav sidebar-menu flex-column"
            data-lte-toggle="treeview"
          >
            {repos.map((repo, i) => (
              <RepoLink
                key={i}
                index={i}
                repo={repo.name}
                setLoading={setLoading}
                setReadMe={setReadMe}
                setShowAlert={setShowAlert}
              />
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
