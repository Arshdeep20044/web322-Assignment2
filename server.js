/********************************************************************************
*  WEB322 – Assignment 02
*  
*  I declare that this assignment is my own work in accordance with Seneca's
*  Academic Integrity Policy:
*  https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html
*  
*  Name: Arshdeep Singh
*  Student ID: 178511234
*  Date: 10 Nov 2025
*
********************************************************************************/

const express = require("express");
const path = require("path");
const projectData = require("./modules/projects");

const app = express();
const PORT = process.env.PORT || 3000;


app.use("/css", express.static(path.join(__dirname, "public/css")));
app.use("/image", express.static(path.join(__dirname, "public/image"))); // <-- use /image since your folder is singular

// Also serve everything under public root (for safety)
app.use(express.static(path.join(__dirname, "public")));

/* ------------------------ Template Engine --------------------- */
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

/* ------------------------ Initialize Project Data --------------------- */
let initialized = false;
app.use(async (req, res, next) => {
  try {
    if (!initialized) {
      await projectData.initialize();
      initialized = true;
      console.log("✅ Project data initialized successfully.");
    }
    next();
  } catch (err) {
    next(err);
  }
});

/* ------------------------ ROUTES --------------------- */

// Home Page
app.get("/", (req, res) => {
  res.render("home", { page: "/" });
});

// About Page
app.get("/about", (req, res) => {
  res.render("about", { page: "/about" });
});

// All Projects Page
app.get("/solutions/projects", async (req, res) => {
  try {
    let projects;
    if (req.query.sector) {
      projects = await projectData.getProjectsBySector(req.query.sector);
    } else {
      projects = await projectData.getAllProjects();
    }

    projects = projects.slice(0, 6); // show only 6
    res.render("projects", { projects, page: "/solutions/projects" });
  } catch (err) {
    res.status(404).render("404", { message: err, page: "" });
  }
});

// Single Project Page
app.get("/solutions/projects/:id", async (req, res) => {
  try {
    const project = await projectData.getProjectById(parseInt(req.params.id));
    res.render("project", { project, page: "" });
  } catch (err) {
    res.status(404).render("404", { message: err, page: "" });
  }
});

// 404 Handler
app.use((req, res) => {
  res.status(404).render("404", { message: "Page not found", page: "" });
});

/* ------------------------ Start Server --------------------- */
app.listen(PORT, () =>
  console.log(`🌍 Server running on http://localhost:${PORT}`)
);
