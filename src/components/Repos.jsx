import { Octokit } from "@octokit/rest";
import { useState, useEffect } from "react";
import DOMPurify from "dompurify";

// Instantiate new octokit and set user name
const octokit = new Octokit();
const username = "dakota-whitney";

// Set base query for fetching all repositories
const repoQuery = {
  username: username,
  type: "public",
  sort: "updated_at",
};

// Set base query for fetching read me files
const readMeQuery = {
  owner: username,
  mediaType: {
    format: "html",
  },
  headers: {
    Accept: "application/vnd.github.html+json",
    "X-GitHub-Api-Version": "2022-11-28",
  },
};

export const getRepos = () => octokit.rest.repos.listForUser(repoQuery);

async function parseReadMe({ data: readMeString }) {
  readMeString = DOMPurify.sanitize(readMeString);
  const readMeDoc = new DOMParser().parseFromString(readMeString, "text/html");

  readMeDoc
    .querySelector("article")
    .classList.replace("container-lg", "container-fluid");

  readMeDoc.querySelectorAll(".anchor").forEach((anchor) => anchor.remove());
  return readMeDoc;
}

export function RepoLink({ repo, index, setLoading, setReadMe, setShowAlert }) {
  const [readMeDoc, setReadMeDoc] = useState(null);

  useEffect(() => {
    setLoading(true)
    const query = { ...readMeQuery, repo };
    octokit.rest.repos
      .getReadme(query)
      .then(parseReadMe)
      .then(setReadMeDoc)
      .then(() => setLoading(false))
      .catch(() => setShowAlert(true));
  }, [repo]);

  useEffect(() => {
    if(!index) setReadMe(readMeDoc)
  }, [readMeDoc])

  return (
    <li
      className="nav-item"
      style={{ cursor: "pointer" }}
      onClick={() => setReadMe(readMeDoc)}
    >
      <a className="nav-link">
        <i className="nav-icon bi bi-git"></i>
        <p>{repo}</p>
      </a>
    </li>
  );
}
