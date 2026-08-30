/* =============================================================
   VIPIN SAXENA — PORTFOLIO SCRIPT

   Sections:
   1. Mobile Menu
   2. Project Management
   3. Modal
   4. Contact Form
============================================================= */


/* =============================================================
   1. INITIALIZATION
============================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initProjects();
  initModal();
  initContactForm();
});


/* =============================================================
   1. MOBILE MENU
============================================================= */


function initMobileMenu() {
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navLinks = document.getElementById("navLinks");

  if (!hamburgerBtn || !navLinks) {
    return;
  }

  function toggleMenu() {
    const isOpen = navLinks.classList.toggle("is-open");

    hamburgerBtn.classList.toggle("is-active", isOpen);

    hamburgerBtn.setAttribute("aria-expanded", isOpen);
  }

  function closeMenu() {
    navLinks.classList.remove("is-open");

    hamburgerBtn.classList.remove("is-active");

    hamburgerBtn.setAttribute("aria-expanded", "false");
  }

  hamburgerBtn.addEventListener("click", toggleMenu);

  const links = navLinks.querySelectorAll(".nav-link");

  links.forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });
}


/* =============================================================
   3. PROJECT MANAGEMENT
   localStorage
============================================================= */

const PROJECTS_STORAGE_KEY = "vipin_portfolio_projects";

const projectsGrid = document.getElementById("projectsGrid");
const emptyState = document.getElementById("emptyState");


function initProjects() {
  if (!projectsGrid || !emptyState) {
    return;
  }

  const projects = getProjectsFromStorage();

  renderAllProjects(projects);
}


/* Get projects from localStorage */

function getProjectsFromStorage() {
  const rawProjects = localStorage.getItem(
    PROJECTS_STORAGE_KEY
  );

  if (!rawProjects) {
    return [];
  }


  try {
    const projects = JSON.parse(rawProjects);

    return Array.isArray(projects)
      ? projects
      : [];

  } catch (error) {

    console.error(
      "Could not read saved projects:",
      error
    );

    return [];
  }
}


/* Save projects to localStorage */

function saveProjectsToStorage(projects) {
  localStorage.setItem(
    PROJECTS_STORAGE_KEY,
    JSON.stringify(projects)
  );
}


/* Update empty state */

function updateEmptyState(projects) {
  emptyState.style.display =
    projects.length === 0
      ? "block"
      : "none";
}


/* Render all projects */

function renderAllProjects(projects) {
  projectsGrid.innerHTML = "";

  projects.forEach((project) => {
    const projectCard =
      createProjectCard(project);

    projectsGrid.appendChild(projectCard);
  });

  updateEmptyState(projects);
}


/* =============================================================
   4. CREATE PROJECT CARD
============================================================= */

function createProjectCard(project) {

  const card = document.createElement("article");

  card.className = "project-card";


  const placeholderImage =
    "https://placehold.co/500x300/15181c/8b9099?text=Project";


  card.innerHTML = `
    <img
      class="project-image"
      src="${project.image || placeholderImage}"
      alt="${project.name} screenshot"
      loading="lazy"
    >

    <div class="project-body">

      <h3 class="project-name">
        ${project.name}
      </h3>

      <p class="project-desc">
        ${project.description}
      </p>

      <p class="project-tech">
        ${project.tech}
      </p>

      <div class="project-actions">

        ${
          project.liveUrl
            ? `
              <a
                class="btn btn-outline"
                href="${project.liveUrl}"
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Demo
              </a>
            `
            : ""
        }

        ${
          project.githubUrl
            ? `
              <a
                class="btn btn-outline"
                href="${project.githubUrl}"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            `
            : ""
        }

        <button
          class="project-delete"
          type="button"
          data-id="${project.id}"
        >
          Delete
        </button>

      </div>

    </div>
  `;


  /* Delete button */

  const deleteBtn =
    card.querySelector(".project-delete");


  deleteBtn.addEventListener("click", () => {
    deleteProject(project.id);
  });


  return card;
}


/* =============================================================
   5. ADD PROJECT
============================================================= */

function addProject(projectData) {

  const projects =
    getProjectsFromStorage();


  const newProject = {
    id: Date.now().toString(),

    name: projectData.name,

    description:
      projectData.description,

    tech:
      projectData.tech,

    liveUrl:
      projectData.liveUrl,

    githubUrl:
      projectData.githubUrl,

    image:
      projectData.image
  };


  projects.push(newProject);

  saveProjectsToStorage(projects);

  renderAllProjects(projects);
}


/* =============================================================
   6. DELETE PROJECT
============================================================= */

function deleteProject(projectId) {

  const projects =
    getProjectsFromStorage()
      .filter((project) => {
        return project.id !== projectId;
      });


  saveProjectsToStorage(projects);

  renderAllProjects(projects);
}


/* =============================================================
   7. PROJECT MODAL
============================================================= */

function initModal() {

  const modalOverlay =
    document.getElementById("modalOverlay");

  const addProjectBtn =
    document.getElementById("addProjectBtn");

  const modalCloseBtn =
    document.getElementById("modalCloseBtn");

  const cancelProjectBtn =
    document.getElementById("cancelProjectBtn");

  const projectForm =
    document.getElementById("projectForm");


  if (
    !modalOverlay ||
    !addProjectBtn ||
    !modalCloseBtn ||
    !cancelProjectBtn ||
    !projectForm
  ) {
    return;
  }


  /* Open modal */

  function openModal() {
    modalOverlay.classList.add("is-open");

    document.body.style.overflow = "hidden";
  }


  /* Close modal */

  function closeModal() {

    modalOverlay.classList.remove("is-open");

    document.body.style.overflow = "";

    projectForm.reset();
  }


  /* Buttons */

  addProjectBtn.addEventListener(
    "click",
    openModal
  );

  modalCloseBtn.addEventListener(
    "click",
    closeModal
  );

  cancelProjectBtn.addEventListener(
    "click",
    closeModal
  );


  /* Click outside modal */

  modalOverlay.addEventListener(
    "click",
    (event) => {

      if (event.target === modalOverlay) {
        closeModal();
      }

    }
  );


  /* Escape key */

  document.addEventListener(
    "keydown",
    (event) => {

      if (
        event.key === "Escape" &&
        modalOverlay.classList.contains("is-open")
      ) {
        closeModal();
      }

    }
  );


  /* Project form */

  projectForm.addEventListener(
    "submit",
    (event) => {

      event.preventDefault();


      const newProjectData = {

        name:
          document
            .getElementById("projNameInput")
            .value
            .trim(),

        description:
          document
            .getElementById("projDescInput")
            .value
            .trim(),

        tech:
          document
            .getElementById("projTechInput")
            .value
            .trim(),

        liveUrl:
          document
            .getElementById("projLiveInput")
            .value
            .trim(),

        githubUrl:
          document
            .getElementById("projGithubInput")
            .value
            .trim(),

        image:
          document
            .getElementById("projImageInput")
            .value
            .trim()
      };


      addProject(newProjectData);

      closeModal();
    }
  );
}


/* =============================================================
   8. CONTACT FORM
============================================================= */

function initContactForm() {

  const contactForm =
    document.getElementById("contactForm");


  if (!contactForm) {
    return;
  }


  /*
    Formspree handles the submission.

    We intentionally do not prevent the
    browser's default form submission.
  */
}