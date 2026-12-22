/* ==========================================================================
   Sudha — Web Tech Portfolio
   Pure Vanilla JavaScript (zero frameworks, zero build step)
   ========================================================================== */

const PORTFOLIO_DATA = {
  "homeCtas": [
    {
      "index": "01",
      "prompt": "Click to view about me :",
      "buttonLabel": "About me",
      "route": "about",
      "summary": "01FE25BCS309 · Roll No 528 · 3rd Sem"
    },
    {
      "index": "02",
      "prompt": "Click to view my learnings :",
      "buttonLabel": "Learnings",
      "route": "learning",
      "summary": "HTML, CSS, JavaScript, Node.js, Express, and React.js"
    },
    {
      "index": "03",
      "prompt": "Click to view my Assignments :",
      "buttonLabel": "Assignments",
      "route": "assignments",
      "summary": "Gym Registration, Car Booking System & Food Ordering App"
    },
    {
      "index": "04",
      "prompt": "Click to view my skills :",
      "buttonLabel": "Skills",
      "route": "skills",
      "summary": "HTML, CSS, JavaScript, Node.js and Express, React.js"
    },
    {
      "index": "05",
      "prompt": "Click to view project :",
      "buttonLabel": "Project",
      "route": "projects",
      "summary": "SmartBill – Offline Shop Billing and Inventory Management System"
    },
    {
      "index": "06",
      "prompt": "Click to view my contact :",
      "buttonLabel": "contact",
      "route": "contact",
      "summary": "Sudha · 01FE25BCS309 · Roll No 528 · 3rd Sem"
    }
  ],
  "marqueeItems": [
    "HTML",
    "CSS",
    "JavaScript",
    "Node.js",
    "Express.js",
    "React.js",
    "SQL",
    "Electron.js",
    "SQLite",
    "Selenium"
  ],
  "learningOverview": [
    {
      "title": "Responsive Web Design",
      "description": "Built a responsive website using HTML, CSS, and JavaScript.",
      "targetTopic": "html"
    },
    {
      "title": "React.js Project",
      "description": "Developed a to-do app with React.js and state management using hooks.",
      "targetTopic": "reactjs"
    },
    {
      "title": "API Development with Node.js and Express.js",
      "description": "API with Node.js and Express.js, connected to a SQL database.",
      "targetTopic": "nodejs"
    },
    {
      "title": "Database Management with SQL",
      "description": "Designed and managed databases with SQL for a task management app.",
      "targetTopic": "nodejs"
    }
  ],
  "learningTopics": [
    {
      "id": "html",
      "label": "HTML",
      "intro": "HTML( Hyper Text Markup Language) is the standard language used to create and design web pages. HTML is fundamental in web development, as it forms the backbone of a website, allowing browsers to display content to users effectively.",
      "conceptsHeading": "Topics I have learned in HTML :",
      "concepts": [
        {
          "title": "Structure",
          "detail": "HTML defines the structure of a webpage using elements like <div>, <p>, and <h1>."
        },
        {
          "title": "Attributes",
          "detail": "Tags have attributes (e.g., <a href=\"link\">) to provide additional info."
        },
        {
          "title": "Lists",
          "detail": "Create ordered (<ol>) and unordered (<ul>) lists with list items (<li>)."
        },
        {
          "title": "Forms",
          "detail": "Collect user input with <form>, <input>, and <button> elements."
        },
        {
          "title": "Links and Images",
          "detail": "Add hyperlinks with <a> and images with <img>."
        }
      ],
      "miniProject": {
        "sectionTitle": "HTML and CSS",
        "name": "Travel Blog",
        "description": "The goal of this website is to create a simple, responsive travel blog where users can read about different destinations around the world. It provides a clean layout with sections for various travel posts featuring different countries and cities. This site allows easy navigation between home, destinations, blog posts, and contact information.",
        "technologies": [
          "HTML: Used for structuring the webpage content.",
          "CSS: Styling the page to enhance visual appeal."
        ],
        "features": [
          {
            "heading": "i. Interactive Elements:",
            "items": [
              "Navigation bar with links to different sections of the site.",
              "Hover effects on navigation links."
            ]
          },
          {
            "heading": "ii. Grid for Layout:",
            "items": [
              "Using CSS Grid layout for a responsive design.",
              "Columns for text and images to display blog content in an organized manner."
            ]
          }
        ],
        "challenges": [
          {
            "challenge": "Making the website responsive so that it looks good on all devices (desktops, tablets, and mobile phones).",
            "solution": "Used CSS media queries to adjust the layout and font sizes based on the screen width."
          },
          {
            "challenge": "Ensuring the images load correctly across different devices.",
            "solution": "Used CSS to define flexible image sizes and used relative paths for better organization of assets."
          }
        ],
        "reflection": "This project improved my understanding of responsive design using CSS and media queries, and I gained practical experience in creating a functional and aesthetically pleasing website."
      },
      "codeTabs": [
        {
          "label": "index.html",
          "language": "HTML",
          "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>Simple Travel Blog</title>\n    <link rel=\"stylesheet\" href=\"styles.css\">\n</head>\n<body>\n    <header>\n        <div class=\"logo\">\n            <h1>Travel Adventures</h1>\n        </div>\n        <nav>\n            <ul>\n                <li><a href=\"#\">Home</a></li>\n                <li><a href=\"#\">Destinations</a></li>\n                <li><a href=\"#\">Blog</a></li>\n                <li><a href=\"#\">Contact</a></li>\n            </ul>\n        </nav>\n    </header>\n    <main>\n        <section class=\"post\">\n            <h2>Exploring Paris</h2>\n            <img src=\"assets/paris.jpg\" alt=\"Paris\" />\n            <p>Paris, the city of lights, offers beautiful architecture, delicious food, and rich history.</p>\n        </section>\n    </main>\n    <footer>\n        <p>&copy; 2024 Travel Adventures. All rights reserved.</p>\n    </footer>\n</body>\n</html>"
        },
        {
          "label": "styles.css",
          "language": "CSS",
          "code": "/* Basic Reset */\n* { margin: 0;\n    padding: 0;\n    box-sizing: border-box;}\n/* Global Styles */\nbody {  font-family: Arial, sans-serif;\n    background-color: #f4f4f4;\n    color: #333;}\n/* Header Styles */\nheader {  background-color: #333;\n    color: white;\n    padding: 10px 0;\n    text-align: center;}\nnav ul {\n    list-style: none;\n    display: flex;\n    justify-content: center;\n    gap: 20px;\n}\nnav ul li {\n    display: inline;}\nnav ul li a {\n    color: white;\n    text-decoration: none;}\n/* Main Content Styles */\nmain { padding: 20px;}\n.post { background-color: white;\n    padding: 20px;\n    margin-bottom: 20px;\n    border-radius: 5px;\n    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);}\n.post img { width: 100%;\n    height: auto;\n    border-radius: 5px; }\n/* Footer Styles */\nfooter { text-align: center;\n    padding: 10px;\n    background-color: #333;\n    color: white; }"
        }
      ],
      "screenshots": [
        {
          "src": "assets/images/html_s4_0.png",
          "alt": "Travel Blog screenshot 1",
          "caption": "Travel Blog output preview"
        },
        {
          "src": "assets/images/html_s4_1.png",
          "alt": "Travel Blog screenshot 2",
          "caption": "Travel Blog layout view"
        }
      ],
      "nextLabel": "Click to view CSS :",
      "nextTarget": "css"
    },
    {
      "id": "css",
      "label": "CSS",
      "intro": "Cascading Style Sheets (CSS) is used to format the layout of a webpage.",
      "conceptsHeading": "CSS can be added to HTML documents in 3 ways:",
      "concepts": [
        {
          "title": "Inline",
          "detail": "by using the style attribute inside HTML elements"
        },
        {
          "title": "Internal",
          "detail": "by using a <style> element in the <head> section"
        },
        {
          "title": "External",
          "detail": "by using a <link> element to link to an external CSS file"
        }
      ],
      "extraNotes": [
        {
          "heading": "CSS Colors, Fonts and Sizes :",
          "items": [
            {
              "title": "color",
              "detail": "The CSS color property defines the text color to be used."
            },
            {
              "title": "font-family",
              "detail": "The CSS font-family property defines the font to be used."
            },
            {
              "title": "font-size",
              "detail": "The CSS font-size property defines the text size to be used."
            }
          ]
        },
        {
          "heading": "Core Box Model & Linking",
          "items": [
            {
              "title": "CSS Border",
              "detail": "The CSS border property defines a border around an HTML element."
            },
            {
              "title": "CSS Margin",
              "detail": "The CSS margin property defines a margin (space) outside the border."
            },
            {
              "title": "Link to External CSS",
              "detail": "External style sheets can be referenced with a full URL or with a path relative to the current web page."
            }
          ]
        }
      ],
      "codeTabs": [
        {
          "label": "styles.css",
          "language": "CSS",
          "code": "/* Basic Reset */\n* { margin: 0;\n    padding: 0;\n    box-sizing: border-box;}\n/* Global Styles */\nbody {  font-family: Arial, sans-serif;\n    background-color: #f4f4f4;\n    color: #333;}\n/* Header Styles */\nheader {  background-color: #333;\n    color: white;\n    padding: 10px 0;\n    text-align: center;}\nnav ul {\n    list-style: none;\n    display: flex;\n    justify-content: center;\n    gap: 20px;\n}\nnav ul li {\n    display: inline;}\nnav ul li a {\n    color: white;\n    text-decoration: none;}\n/* Main Content Styles */\nmain { padding: 20px;}\n.post { background-color: white;\n    padding: 20px;\n    margin-bottom: 20px;\n    border-radius: 5px;\n    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);}\n.post img { width: 100%;\n    height: auto;\n    border-radius: 5px; }\n/* Footer Styles */\nfooter { text-align: center;\n    padding: 10px;\n    background-color: #333;\n    color: white; }"
        }
      ],
      "screenshots": [],
      "nextLabel": "Click to view JavaScript :",
      "nextTarget": "javascript"
    },
    {
      "id": "javascript",
      "label": "Javascript",
      "intro": "JavaScript is a programming language used for creating dynamic content on websites.",
      "conceptsHeading": "Concepts I learnt in Javascript :",
      "concepts": [
        {
          "title": "Variables",
          "detail": "Store data using let, const, and var."
        },
        {
          "title": "Data Types",
          "detail": "Work with numbers, strings, booleans , arrays, and objects."
        },
        {
          "title": "Functions",
          "detail": "Define reusable blocks of code with function keyword"
        },
        {
          "title": "Loops",
          "detail": "Repeat actions with for, while loops."
        },
        {
          "title": "Conditionals",
          "detail": "Use if, else, and switch statements for decision-making."
        },
        {
          "title": "DOM Manipulation",
          "detail": "Modify HTML elements with document.getElementById() and other DOM methods."
        }
      ],
      "miniProject": {
        "sectionTitle": "JAVASCRIPT",
        "name": "Airline Reservation System",
        "description": "A responsive airline reservation website that calculates total fare based on user input, including discounts for group bookings.",
        "technologies": [
          "HTML, CSS, JavaScript"
        ],
        "features": [
          {
            "items": [
              "Dynamic fare calculation with conditional discounts.",
              "Real-time user input validation.",
              "Interactive form for user-friendly experience."
            ]
          }
        ],
        "challenges": [
          {
            "challenge": "Implementing dynamic discount logic for family members.",
            "solution": "Used JavaScript conditional statements to calculate discounts based on the number of members."
          }
        ],
        "reflection": "This project strengthened my understanding of JavaScript for DOM manipulation, form validation, and event handling. I also improved in creating responsive designs using CSS."
      },
      "codeTabs": [
        {
          "label": "index.html",
          "language": "HTML",
          "code": "<form name=\"reservationForm\" onsubmit=\"return handleReservation()\">\n    <label for=\"name\">Full Name:</label>\n    <input type=\"text\" id=\"name\" name=\"name\" required>\n\n    <label for=\"source\">Source:</label>\n    <select id=\"source\" name=\"source\" required>\n        <option value=\"\">Select Source</option>\n        <option value=\"Bangalore\">Bangalore</option>\n    </select>\n\n    <label for=\"destination\">Destination:</label>\n    <select id=\"destination\" name=\"destination\" required>\n        <option value=\"\">Select Destination</option>\n        <option value=\"Delhi\">Delhi</option>\n    </select>\n  <button type=\"submit\">Calculate Total Fare</button>\n</form>\n<div id=\"result\" style=\"display: none;\">\n    <p id=\"route\"></p>\n    <p id=\"totalFare\"></p>\n</div>"
        },
        {
          "label": "styles.css",
          "language": "CSS",
          "code": "body {font-family: 'Arial', sans-serif;\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    height: 100vh;\n    margin: 0;\n    background-color: #f4f4f4;}\n.form-container { max-width: 400px;\n    background: #fff;\n    padding: 20px;\n    border-radius: 8px;\n    box-shadow: 0 4px 6px rgb a(0, 0, 0, 0.1); }\nbutton { background-color: #007bff;\n    color: white;\n    border: none;\n    padding: 10px;\n    border-radius: 5px;\n    cursor: pointer;}"
        },
        {
          "label": "script.js",
          "language": "JavaScript",
          "code": "function handleReservation() {\n    const form = document.forms[\"reservationForm\"];\n    const source = form[\"source\"].value;\n    const destination = form[\"destination\"].value;\n    const members = parseInt(form[\"members\"].value);\n    const fare = parseFloat(form[\"fare\"].value);\nlet discount = members > 5 ? 0.15 : members === 5 ? 0.1 : 0;\n    const totalFare = fare * members * (1 - discount);\n    document.getElementById(\"route\").innerHTML =\n        `Route: ${source} to ${destination}`;\n    document.getElementById(\"totalFare\").innerHTML =\n        `Total Fare: Rs${totalFare.toFixed(2)} (${discount * 100}% discount)`;\n     document.getElementById(\"result\").style.display = \"block\";\n    return false;\n}"
        }
      ],
      "screenshots": [
        {
          "src": "assets/images/js_s4_0.png",
          "alt": "Airline Reservation System screenshot",
          "caption": "Airline Reservation System interface"
        }
      ],
      "nextLabel": "Click to view node.js :",
      "nextTarget": "nodejs"
    },
    {
      "id": "nodejs",
      "label": "Node.js",
      "intro": "Node.js is an open-source, cross-platform JavaScript runtime environment that executes JavaScript code outside of a browser. It can make console-based and web-based node.js applications.",
      "conceptsHeading": "Key features of Node.js include:",
      "concepts": [
        {
          "title": "Non-blocking I/O",
          "detail": "Asynchronous handling of concurrent requests."
        },
        {
          "title": "Event-driven architecture",
          "detail": "Facilitates event-driven applications with callbacks and event emitters."
        },
        {
          "title": "Extensive module ecosystem",
          "detail": "npm offers thousands of reusable packages."
        },
        {
          "title": "Single-threaded model",
          "detail": "Runs on a single thread using an event loop to manage requests efficiently."
        }
      ],
      "extraNotes": [
        {
          "heading": "Datatypes in Node.js :",
          "items": [
            {
              "title": "JavaScript-compatible primitives",
              "detail": "Node.js contains various types of data types similar to JavaScript: Boolean, Undefined, Null, String, Number."
            }
          ]
        },
        {
          "heading": "Core modules for essential functionality",
          "items": [
            {
              "title": "fs(filesystem)",
              "detail": "Read/write files and directories."
            },
            {
              "title": "http",
              "detail": "Create HTTP servers and clients."
            },
            {
              "title": "path",
              "detail": "Manipulate file paths."
            },
            {
              "title": "events",
              "detail": "Implement custom event handling."
            }
          ]
        }
      ],
      "miniProject": {
        "sectionTitle": "NODE.JS AND EXPRESS",
        "name": "Movie Management",
        "description": "A back-end API built with Node.js and Express for managing movies in a database. This API allows users to perform CRUD operations (Create, Read, Update, Delete) on movies, with features such as retrieving a list of all movies, adding new movies, updating movie details, and deleting movies.",
        "technologies": [
          "Node.js: Server-side runtime environment.",
          "Express: Web framework for building APIs.",
          "MySQL: Relational database for storing movie information."
        ],
        "features": [
          {
            "heading": "i. CRUD operations with RESTful routes",
            "items": [
              "POST /movies: Add a new movie to the database.",
              "GET /movies: Retrieve a list of all movies.",
              "PUT /movies/:id: Update movie details based on the provided ID.",
              "DELETE /movies/:id: Delete a movie by its ID."
            ]
          }
        ],
        "challenges": [
          {
            "challenge": "Setting up MySQL and connecting it to Express.",
            "solution": "Used the mysql package in Node.js to establish a connection to the MySQL database and ensure proper configuration of tables for storing movie data."
          },
          {
            "challenge": "Data validation for user input.",
            "solution": "Incorporated middleware to validate fields like title, director, and year for consistency before any data gets inserted or updated in the database."
          }
        ],
        "reflection": "Learning Outcome: Through building this RESTful API, I have learned how to structure an Express server, interact with a MySQL database, and perform various CRUD operations with proper validation. Handling relationships between entities (like movies and reviews) also introduced me to foreign key constraints in SQL, which helped in maintaining data integrity."
      },
      "codeTabs": [
        {
          "label": "db.js",
          "language": "JavaScript",
          "code": "var mysql = require('mysql');\n// Create a connection to MySQL\nvar con = mysql.createConnection({\n    host: \"127.0.0.1\", // Localhost\n    user: \"root\",      // Database username\n    password: \"abcd\"   // Database password\n});\n// Connect to MySQL and create the 'movies' database\ncon.connect(function(err) {\n    if (err) throw err;\n    console.log(\"Connected to MySQL!\");\n\n    // Create the 'movies' database\n    con.query(\"CREATE DATABASE IF NOT EXISTS movies_db\", function(err, result) {\n        if (err && err.code !== 'ER_DB_CREATE_EXISTS') throw err;\n        if (result) console.log(\"Movies database created!\");\n        else console.log(\"Movies database already exists!\");\n    });\n});\nmodule.exports = con;   ;"
        },
        {
          "label": "createTable.js",
          "language": "SQL / JS",
          "code": "// Connect to the 'movies_db' database\nvar con = mysql.createConnection({\n    host: \"127.0.0.1\",\n    user: \"root\",\n    password: \"abcd\",\n    database: \"movies_db\"\n});\ncon.connect(function(err) {\n    if (err) throw err;\n    console.log(\"Connected to the 'movies_db' database!\");\n // Create the 'movies' table\n    var createMoviesTable = `\n        CREATE TABLE IF NOT EXISTS movies (\n            id INT AUTO_INCREMENT PRIMARY KEY,\n            title VARCHAR(255) NOT NULL,\n            director VARCHAR(255) NOT NULL,\n            year INT NOT NULL,\n            genre VARCHAR(100),\n            rating FLOAT );`;\n    con.query(createMoviesTable, function(err, result) {\n        if (err) throw err;\n        console.log(\"Movies table created!\");\n// Create the 'reviews' table\n        var createReviewsTable = `\n            CREATE TABLE IF NOT EXISTS reviews (\n                review_id INT AUTO_INCREMENT PRIMARY KEY,\n                movie_id INT NOT NULL,\n                review_text TEXT,\n                rating FLOAT NOT NULL,\n                FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE );`;\n        con.query(createReviewsTable, function(err, result) {\n            if (err) throw err;\n            console.log(\"Reviews table created!\");\n            con.end();  // Close the connection after creating tables});});});"
        },
        {
          "label": "server.js",
          "language": "Express",
          "code": "const express = require('express');\nconst mysql = require('mysql');\nconst bodyParser = require('body-parser');\nconst app = express();\napp.use(bodyParser.urlencoded({ extended: true }));\napp.use(bodyParser.json());\n// Database connection\nconst con = mysql.createConnection({\n    host: \"127.0.0.1\",\n    user: \"root\",\n    password: \"abcd\",\n    database: \"movies_db\"\n});\ncon.connect(function(err) {\n    if (err) throw err;\n    console.log(\"Connected to the 'movies_db' database!\");\n});\n// Home Page with Forms\napp.get('/', (req, res) => {\n    const html = `\n        <h1>Movies Database Management</h1>\n        <h2>Add a New Movie</h2>\n        <form action=\"/addmovie\" method=\"POST\">\n            Title: <input type=\"text\" name=\"title\" required><br>\n            Director: <input type=\"text\" name=\"director\" required><br>\n            Year: <input type=\"number\" name=\"year\" required><br>\n            Genre: <input type=\"text\" name=\"genre\" required><br>\n            Rating: <input type=\"number\" step=\"0.1\" name=\"rating\" required><br>\n            <button type=\"submit\">Add Movie</button>\n        </form>\n       <h2>Update Movie Rating</h2>\n        <form action=\"/updatemovie\" method=\"POST\">\n            Movie ID: <input type=\"number\" name=\"id\" required><br>\n            New Rating: <input type=\"number\" step=\"0.1\" name=\"rating\" required><br>\n            <button type=\"submit\">Update Rating</button>\n        </form>\n   <h2>Delete a Movie</h2>\n        <form action=\"/deletemovie\" method=\"POST\">\n            Movie ID: <input type=\"number\" name=\"id\" required><br>\n            <button type=\"submit\">Delete Movie</button>\n        </form>\n    <h2>View All Movies</h2>\n        <form action=\"/movies\" method=\"GET\">\n            <button type=\"submit\">View Movies</button>\n        </form>  `;\n    res.send(html);\n});\n// Retrieve all movies\napp.get('/movies', function (req, res) {\n    const sql = `SELECT * FROM movies`;\n    con.query(sql, function (err, results) {\n        if (err) {\n            console.error(\"Error fetching movies:\", err);\n            return res.status(500).send(\"Error fetching movies.\");}\n let html = `<h1>All Movies</h1><table border=\"1\"><tr><th>ID</th><th>Title</th><th>Director</th><th>Year</th><th>Genre</th><th>Rating</th></tr>`;\n        results.forEach(movie => {\n            html += `<tr><td>${movie.id}</td><td>${movie.title}</td><td>${movie.director}</td><td>${movie.year}</td><td>${movie.genre}</td><td>${movie.rating}</td></tr>`;\n });\n        html += `</table><a href=\"/\">Go Back</a>`;\n        res.send(html);});});\n// Add a new movie\napp.post('/addmovie', function (req, res) {\n    const { title, director, year, genre, rating } = req.body;\nif (!title || !director || !year || !genre || !rating) {\n        return res.status(400).send(\"All fields are required.\"); }\nconst sql = `INSERT INTO movies (title, director, year, genre, rating) VALUES (?, ?, ?, ?, ?)`;\n    con.query(sql, [title, director, year, genre, rating], function (err, result) {\n        if (err) {\n            console.error(\"Error adding movie:\", err);\n            return res.status(500).send(\"Error adding movie.\");}\n        res.send(`<h1>Movie added successfully.</h1><a href=\"/\">Go Back</a>`);});});\n// Update movie rating\napp.post('/updatemovie', function (req, res) {\n    const { id, rating } = req.body;\n const sql = `UPDATE movies SET rating = ? WHERE id = ?`;\n    con.query(sql, [rating, id], function (err, result) {\n        if (err) {\n            console.error(\"Error updating movie rating:\", err);\n            return res.status(500).send(\"Error updating movie rating.\");}\n        if (result.affectedRows === 0) {\n            res.status(404).send(`<h1>Movie not found.</h1><a href=\"/\">Go Back</a>`);\n        } else {\n            res.send(`<h1>Movie rating updated successfully.</h1><a href=\"/\">Go Back</a>`);} });});\n// Delete a movie\napp.post('/deletemovie', function (req, res) {\n    const { id } = req.body;\n const sql = `DELETE FROM movies WHERE id = ?`;\n    con.query(sql, [id], function (err, result) {\n        if (err) {\n            console.error(\"Error deleting movie:\", err);\n            return res.status(500).send(\"Error deleting movie.\");}\n        if (result.affectedRows === 0) {\n            res.status(404).send(`<h1>Movie not found.</h1><a href=\"/\">Go Back</a>`);\n        } else {\n            res.send(`<h1>Movie deleted successfully.</h1><a href=\"/\">Go Back</a>`);  } });});\napp.listen(9000, function () {\n    console.log(\"Server is running on http://localhost:9000\");});"
        }
      ],
      "screenshots": [
        {
          "src": "assets/images/node_s4_0.png",
          "alt": "Movie Management output screenshot",
          "caption": "Movies Database Management running on localhost:9000"
        }
      ],
      "nextLabel": "Click to view react.js :",
      "nextTarget": "reactjs"
    },
    {
      "id": "reactjs",
      "label": "React.js",
      "intro": "React is a JavaScript library for building user interfaces (UIs) on the web. React is a declarative, component based library that allows developers to build reusable UI components .",
      "conceptsHeading": "Core React Concepts",
      "concepts": [
        {
          "title": "Components",
          "detail": "React is built around reusable components that define parts of the UI. These components can either be functional or class-based."
        },
        {
          "title": "JSX",
          "detail": "JavaScript XML (JSX) allows HTML-like syntax within JavaScript to describe the UI structure."
        },
        {
          "title": "State",
          "detail": "Used to store dynamic data that can change over time within a component. Changes in state trigger re-renders."
        },
        {
          "title": "Props",
          "detail": "Short for properties, props allow data to be passed from parent to child components."
        },
        {
          "title": "Event Handling",
          "detail": "React provides a synthetic event system to handle user inputs (like clicks or form submissions)."
        },
        {
          "title": "Virtual DOM",
          "detail": "React maintains a virtual DOM to optimize rendering, comparing the current state with the previous one and only updating changed elements."
        }
      ],
      "miniProject": {
        "sectionTitle": "REACT.JS",
        "name": "Online Pizza order",
        "description": "An online pizza ordering platform where users can browse a dynamic menu, learn about the pizzeria, and place orders seamlessly. The app features an interactive interface with support for responsive design, showcasing the restaurant's offerings and contact details.",
        "technologies": [
          "Frontend Framework: React.js",
          "Styling: CSS",
          "Routing: React Router",
          "State Management: React Hooks"
        ],
        "features": [
          {
            "items": [
              "Dynamic State Management: Handled using React Hooks (useState, useEffect).",
              "Dynamic Rendering: Menu items are dynamically rendered based on a MenuList array.",
              "Responsive Design: Media queries in CSS ensure usability across devices.",
              "Routing: Smooth navigation using React Router (Home, Menu, About, Contact)."
            ]
          }
        ],
        "challenges": [],
        "reflection": "Building this app helped solidify skills in: Component-based architecture and state management with React; Structuring reusable and dynamic components; Creating a responsive UI with CSS; Using React Router for seamless navigation."
      },
      "codeTabs": [
        {
          "label": "App.js",
          "language": "JSX",
          "code": "import \"./App.css\";\nimport Navbar from \"./components/Navbar\";\nimport Footer from \"./components/Footer\";\nimport Home from \"./pages/Home\";\nimport Menu from \"./pages/Menu\";\nimport About from \"./pages/About\";\nimport Contact from \"./pages/Contact\";\nimport { BrowserRouter as Router, Route, Switch } from \"react-router-dom\";\nfunction App() { return (\n    <div className=\"App\">\n      <Router>\n        <Navbar /><Switch>\n          <Route path=\"/\" exact component={Home} /><Route path=\"/menu\" exact component={Menu} />\n          <Route path=\"/about\" exact component={About} />\n          <Route path=\"/contact\" exact component={Contact} />\n        </Switch>\n        <Footer />\n      </Router></div>);}\nexport default App;"
        },
        {
          "label": "Home.js",
          "language": "JSX",
          "code": "import React from \"react\";\nimport { Link } from \"react-router-dom\";\nimport BannerImage from \"../assets/pizza.jpeg\";\nimport \"../styles/Home.css\";\nfunction Home() {\n  return ( <div className=\"home\" style={{ backgroundImage: `url(${BannerImage})` }}>\n      <div className=\"headerContainer\">\n        <h1> Pedro's Pizzeria </h1>\n        <p> PIZZA TO FIT ANY TASTE</p>\n        <Link to=\"/menu\">\n          <button> ORDER NOW </button>\n        </Link></div> </div>);}\nexport default Home;"
        },
        {
          "label": "Menu.js",
          "language": "JSX",
          "code": "import React from \"react\";\nimport { MenuList } from \"../helpers/MenuList\";\nimport MenuItem from \"../components/MenuItem\";\nimport \"../styles/Menu.css\";\nfunction Menu() {\n  return (\n    <div className=\"menu\">\n      <h1 className=\"menuTitle\">Our Menu</h1>\n      <div className=\"menuList\">\n        {MenuList.map((menuItem, key) => {\n          return ( <MenuItem\n              key={key}\n              image={menuItem.image}\n              name={menuItem.name}\n              price={menuItem.price}\n            />);})}\n      </div></div>);}\nexport default Menu;"
        },
        {
          "label": "MenuItem.js",
          "language": "JSX",
          "code": "import React from \"react\";\nfunction MenuItem({ image, name, price }) {\n  return (\n    <div className=\"menuItem\">\n      <div style={{ backgroundImage: `url(${image})` }}> </div>\n      <h1> {name} </h1>\n      <p> ${price} </p>\n    </div>);}\n\nexport default MenuItem;"
        },
        {
          "label": "MenuList.js",
          "language": "JS",
          "code": "import Pepperoni from \"../assets/pepperoni.jpg\";\nimport Margherita from \"../assets/margherita.jpg\";\nimport PedroTechSpecial from \"../assets/pedrotechspecial.jpg\";\nimport Vegan from \"../assets/vegan.jpg\";\nimport Pineapple from \"../assets/pineapple.jpg\";\nimport Expensive from \"../assets/expensive.jpg\";\nexport const MenuList = [\n  { name: \"Pepperoni Pizza\",\n    image: Pepperoni,\n    price: 15.99,},\n  {\n    name: \"Margherita Pizza\",\n    image: Margherita,\n    price: 11.99,},\n  { name: \"PedroTech Special Pizza\",\n    image: PedroTechSpecial,\n    price: 256.53,},\n  { name: \"Vegan Pizza\",\n    image: Vegan,\n    price: 17.99,},\n  {name: \"Pineapple Pizza\",\n    image: Pineapple,\n    price: 4.99,\n  },\n  {\n    name: \"Very Expensive Pizza\",\n    image: Expensive,\n    price: 1997.99,\n  },\n];"
        },
        {
          "label": "Navbar.js",
          "language": "JSX",
          "code": "import React, { useState } from \"react\";\nimport Logo from \"../assets/pizzaLogo.png\";\nimport { Link } from \"react-router-dom\";\nimport ReorderIcon from \"@material-ui/icons/Reorder\";\nimport \"../styles/Navbar.css\";\nfunction Navbar() {\n  const [openLinks, setOpenLinks] = useState(false);\nconst toggleNavbar = () => {\n    setOpenLinks(!openLinks);};\n  return (\n    <div className=\"navbar\">\n      <div className=\"leftSide\" id={openLinks ? \"open\" : \"close\"}>\n        <img src={Logo} />\n        <div className=\"hiddenLinks\">\n          <Link to=\"/\"> Home </Link>\n          <Link to=\"/menu\"> Menu </Link>\n          <Link to=\"/about\"> About </Link>\n          <Link to=\"/contact\"> Contact </Link</div>\n      </div>\n      <div className=\"rightSide\">\n        <Link to=\"/\"> Home </Link>\n        <Link to=\"/menu\"> Menu </Link>\n        <Link to=\"/about\"> About </Link>\n        <Link to=\"/contact\"> Contact </Link>\n        <button onClick={toggleNavbar}>\n          <ReorderIcon />\n        </button>\n      </div> </div>);}\nexport default Navbar;"
        },
        {
          "label": "About.js",
          "language": "JSX",
          "code": "import React from \"react\";\nimport MultiplePizzas from \"../assets/multiplePizzas.jpeg\";\nimport \"../styles/About.css\";\nfunction About() {\n  return (<div className=\"about\">\n      <div\n        className=\"aboutTop\"\n        style={{ backgroundImage: `url(${MultiplePizzas})` }}\n      ></div>\n      <div className=\"aboutBottom\">\n        <h1> ABOUT US</h1>\n        <p>\n          Welcome to Pizza Paradise, where we craft the most delicious and\n          authentic pizzas just for you! Our journey started with a passion for\n          bringing people together over great food, and today, we’re proud to\n          serve pizzas made from the freshest ingredients and love.\n          <br />\n          Whether you're craving classic Margherita, bold Pepperoni, or unique\n          gourmet creations, we’ve got something for every taste. Join us for a\n          slice of happiness and experience the magic of great pizza in every\n          bite!\n        </p></div></div>);}\nexport default About;"
        },
        {
          "label": "Contact.js",
          "language": "JSX",
          "code": "import React from \"react\";\nimport PizzaLeft from \"../assets/pizzaLeft.jpg\";\nimport \"../styles/Contact.css\";\nfunction Contact() {\n  return (\n    <div className=\"contact\">\n      <div\n        className=\"leftSide\"\n        style={{ backgroundImage: `url(${PizzaLeft})` }}\n      ></div>\n      <div className=\"rightSide\">\n        <h1> Contact Us</h1>\n <form id=\"contact-form\" method=\"POST\">\n          <label htmlFor=\"name\">Full Name</label>\n          <input name=\"name\" placeholder=\"Enter full name...\" type=\"text\" />\n          <label htmlFor=\"email\">Email</label>\n          <input name=\"email\" placeholder=\"Enter email...\" type=\"email\" />\n          <label htmlFor=\"message\">Message</label>\n          <textarea\n            rows=\"6\"\n            placeholder=\"Enter message...\"\n            name=\"message\"\n            required></textarea>\n          <button type=\"submit\"> Send Message</button>\n        </form></div> </div>);}\nexport default Contact;"
        },
        {
          "label": "index.js",
          "language": "JSX",
          "code": "import React from \"react\";\nimport ReactDOM from \"react-dom\";\n\nimport App from \"./App\";\nimport reportWebVitals from \"./reportWebVitals\";\n\nReactDOM.render(\n  <React.StrictMode>\n    <App />\n  </React.StrictMode>,\n  document.getElementById(\"root\")\n);"
        },
        {
          "label": "App.css",
          "language": "CSS",
          "code": ".App {\n  width: 100%;\n  height: auto;\n  display: flex;\n  flex-direction: column;\n  font-family: Arial, Helvetica, sans-serif;\n}  body {\n  padding: 0;\n  margin: 0;\n}"
        }
      ],
      "screenshots": [
        {
          "src": "assets/images/react_s4_0.png",
          "alt": "Online Pizza Order screenshot 1",
          "caption": "Online Pizza Order application view"
        },
        {
          "src": "assets/images/react_s4_1.png",
          "alt": "Online Pizza Order screenshot 2",
          "caption": "Online Pizza Order menu & navigation"
        }
      ],
      "nextLabel": "Click to view Assignments :",
      "nextTarget": "assignments"
    }
  ],
  "assignments": [
    {
      "id": "eval-1",
      "label": "Evaluation 1",
      "title": "Assignment 1 – Gym Registration Form",
      "stack": "HTML · CSS · JavaScript",
      "problemHeading": "Question",
      "problemDescription": "Create a Gym Membership Registration Form using HTML, CSS and JavaScript with input validation, membership fee calculation, a 10% discount and registered member details displayed in a table.",
      "codeTabs": [
        {
          "label": "gym-registration.html",
          "language": "HTML / CSS / JS",
          "code": "<!DOCTYPE html>\n<html>\n<head>\n    <title>Gym Registration</title>\n\n    <style>\n        body {\n            font-family: Arial;\n            background: #eef2f7;\n            padding: 30px;\n        }\n\n        .container {\n            width: 400px;\n            margin: auto;\n            background: white;\n            padding: 25px;\n            border-radius: 10px;\n            box-shadow: 0 2px 10px #aaa;\n        }\n\n        h2 {\n            text-align: center;\n            color: #243b64;\n        }\n\n        input, select, button {\n            width: 100%;\n            padding: 10px;\n            margin: 8px 0;\n            box-sizing: border-box;\n        }\n\n        button {\n            background: #243b64;\n            color: white;\n            border: none;\n            cursor: pointer;\n        }\n\n        table {\n            width: 100%;\n            margin-top: 20px;\n            border-collapse: collapse;\n            background: white;\n        }\n\n        th, td {\n            border: 1px solid #aaa;\n            padding: 10px;\n            text-align: center;\n        }\n\n        th {\n            background: #243b64;\n            color: white;\n        }\n    </style>\n</head>\n\n<body>\n\n<div class=\"container\">\n    <h2>Gym Registration</h2>\n\n    <form id=\"gymForm\">\n\n        <input type=\"text\" id=\"name\"\n               placeholder=\"Member Name\" required>\n\n        <input type=\"number\" id=\"age\"\n               placeholder=\"Age\" required>\n\n        <select id=\"membership\">\n            <option value=\"Monthly\">Monthly</option>\n            <option value=\"Yearly\">Yearly</option>\n        </select>\n\n        <select id=\"payment\">\n            <option value=\"UPI\">UPI</option>\n            <option value=\"Cash\">Cash</option>\n        </select>\n\n        <button type=\"submit\">Register</button>\n    </form>\n</div>\n\n<table id=\"result\" style=\"display:none;\">\n    <tr>\n        <th>Name</th>\n        <th>Age</th>\n        <th>Membership</th>\n        <th>Payment</th>\n        <th>Total Amount</th>\n    </tr>\n    <tbody id=\"details\"></tbody>\n</table>\n\n<script>\ndocument.getElementById(\"gymForm\").onsubmit = function(e) {\n    e.preventDefault();\n\n    let name = document.getElementById(\"name\").value.trim();\n    let age = Number(document.getElementById(\"age\").value);\n    let membership = document.getElementById(\"membership\").value;\n    let payment = document.getElementById(\"payment\").value;\n\n    if (!/^[A-Za-z ]+$/.test(name)) {\n        alert(\"Enter a valid name\");\n        return;\n    }\n\n    if (age <= 18 || age >= 60) {\n        alert(\"Age must be between 19 and 59\");\n        return;\n    }\n\n    let fee = membership === \"Monthly\" ? 1000 : 10000;\n    let total = fee - (fee * 0.10);\n\n    document.getElementById(\"details\").innerHTML =\n        `<tr>\n            <td>${name}</td>\n            <td>${age}</td>\n            <td>${membership}</td>\n            <td>${payment}</td>\n            <td>₹${total}</td>\n        </tr>`;\n\n    document.getElementById(\"result\").style.display = \"table\";\n};\n</script>\n\n</body>\n</html>"
        }
      ],
      "screenshots": [
        {
          "src": "assets/images/WhatsApp_Image_2026-12-22_at_10.39.56_PM_c1ff4cba.jpeg",
          "alt": "Gym Registration Form filled with member details",
          "caption": "Gym Registration Form input screen"
        },
        {
          "src": "assets/images/WhatsApp_Image_2026-12-22_at_10.40.21_PM_74d47b51.jpeg",
          "alt": "Gym Registration Details output table",
          "caption": "Registration Details table displaying calculated total after 10% discount"
        }
      ]
    },
    {
      "id": "eval-2",
      "label": "Experiment 2",
      "title": "Experiment 2 – Car Booking System",
      "stack": "Node.js · Express.js · MySQL · HTML",
      "problemHeading": "Problem Statement",
      "problemDescription": "Develop a Car Booking Management System using Node.js, Express.js and MySQL that allows users to add, view, search and update car bookings through a web interface.",
      "requirements": [
        "Add Booking: Enter customer name, contact number, car model, booking date, pickup date, return date and booking status.",
        "Display and Search: Display all bookings and search for a particular booking using Booking ID.",
        "Update Booking: Enter a Booking ID, modify booking details and save the changes."
      ],
      "technologiesUsed": "Node.js, Express.js, MySQL, HTML.",
      "noScreenshotNote": "No output screenshot attached for this experiment.",
      "codeTabs": [
        {
          "label": "database.sql",
          "language": "SQL",
          "code": "CREATE DATABASE carbooking;\nUSE carbooking;\n\nCREATE TABLE bookings (\n    id INT AUTO_INCREMENT PRIMARY KEY,\n    name VARCHAR(50),\n    contact VARCHAR(15),\n    car_model VARCHAR(50),\n    booking_date DATE,\n    pickup_date DATE,\n    return_date DATE,\n    status VARCHAR(20)\n);"
        },
        {
          "label": "server.js",
          "language": "Node.js / Express",
          "code": "const express = require(\"express\");\nconst mysql = require(\"mysql\");\n\nconst app = express();\napp.use(express.urlencoded({ extended: true }));\n\nconst db = mysql.createConnection({\n    host: \"localhost\",\n    user: \"root\",\n    password: \"\",\n    database: \"carbooking\"\n});\n\ndb.connect(err => {\n    if (err) throw err;\n    console.log(\"MySQL Connected\");\n});\n\n// Home Page\napp.get(\"/\", (req, res) => {\n    res.send(`\n        <h2>Car Booking System</h2>\n\n        <h3>Add Booking</h3>\n        <form action=\"/add\" method=\"POST\">\n            <input name=\"name\" placeholder=\"Customer Name\" required><br><br>\n            <input name=\"contact\" placeholder=\"Contact Number\" required><br><br>\n            <input name=\"car_model\" placeholder=\"Car Model\" required><br><br>\n            Booking Date: <input type=\"date\" name=\"booking_date\" required><br><br>\n            Pickup Date: <input type=\"date\" name=\"pickup_date\" required><br><br>\n            Return Date: <input type=\"date\" name=\"return_date\" required><br><br>\n            <select name=\"status\">\n                <option>Pending</option>\n                <option>Confirmed</option>\n                <option>Completed</option>\n            </select><br><br>\n            <button>Add Booking</button>\n        </form>\n\n        <hr>\n        <a href=\"/bookings\">Display All Bookings</a>\n\n        <h3>Search Booking</h3>\n        <form action=\"/search\">\n            <input name=\"id\" placeholder=\"Booking ID\" required>\n            <button>Search</button>\n        </form>\n\n        <h3>Update Booking</h3>\n        <form action=\"/update\" method=\"POST\">\n            <input name=\"id\" placeholder=\"Booking ID\" required><br><br>\n            <input name=\"name\" placeholder=\"Customer Name\" required><br><br>\n            <input name=\"contact\" placeholder=\"Contact Number\" required><br><br>\n            <input name=\"car_model\" placeholder=\"Car Model\" required><br><br>\n            Booking Date: <input type=\"date\" name=\"booking_date\" required><br><br>\n            Pickup Date: <input type=\"date\" name=\"pickup_date\" required><br><br>\n            Return Date: <input type=\"date\" name=\"return_date\" required><br><br>\n            <select name=\"status\">\n                <option>Pending</option>\n                <option>Confirmed</option>\n                <option>Completed</option>\n            </select><br><br>\n            <button>Update Booking</button>\n        </form>\n    `);\n});\n\n// Add Booking\napp.post(\"/add\", (req, res) => {\n    const b = req.body;\n\n    const sql = `INSERT INTO bookings\n    (name, contact, car_model, booking_date, pickup_date, return_date, status)\n    VALUES (?, ?, ?, ?, ?, ?, ?)`;\n\n    db.query(sql, [\n        b.name, b.contact, b.car_model,\n        b.booking_date, b.pickup_date, b.return_date, b.status\n    ], (err) => {\n        if (err) return res.send(\"Error adding booking\");\n        res.send(\"Booking Added Successfully! <a href='/'>Home</a>\");\n    });\n});\n\n// Display All Bookings\napp.get(\"/bookings\", (req, res) => {\n    db.query(\"SELECT * FROM bookings\", (err, rows) => {\n        if (err) return res.send(\"Error displaying bookings\");\n\n        let html = \"<h2>All Bookings</h2><table border='1'><tr><th>ID</th><th>Name</th><th>Contact</th><th>Car</th><th>Booking Date</th><th>Pickup</th><th>Return</th><th>Status</th></tr>\";\n\n        rows.forEach(b => {\n            html += `<tr>\n                <td>${b.id}</td><td>${b.name}</td>\n                <td>${b.contact}</td><td>${b.car_model}</td>\n                <td>${b.booking_date.toISOString().slice(0,10)}</td>\n                <td>${b.pickup_date.toISOString().slice(0,10)}</td>\n                <td>${b.return_date.toISOString().slice(0,10)}</td>\n                <td>${b.status}</td>\n            </tr>`;\n        });\n\n        res.send(html + \"</table><br><a href='/'>Home</a>\");\n    });\n});\n\n// Search Booking\napp.get(\"/search\", (req, res) => {\n    db.query(\"SELECT * FROM bookings WHERE id = ?\",\n        [req.query.id], (err, rows) => {\n            if (err) return res.send(\"Search error\");\n            if (rows.length === 0) return res.send(\"Booking Not Found\");\n\n            res.send(JSON.stringify(rows[0]) + \"<br><a href='/'>Home</a>\");\n        });\n});\n\n// Update Booking\napp.post(\"/update\", (req, res) => {\n    const b = req.body;\n\n    const sql = `UPDATE bookings SET\n        name=?, contact=?, car_model=?, booking_date=?,\n        pickup_date=?, return_date=?, status=?\n        WHERE id=?`;\n\n    db.query(sql, [\n        b.name, b.contact, b.car_model,\n        b.booking_date, b.pickup_date,\n        b.return_date, b.status, b.id\n    ], (err, result) => {\n        if (err) return res.send(\"Update Error\");\n\n        res.send(result.affectedRows\n            ? \"Booking Updated Successfully!\"\n            : \"Booking ID Not Found\");\n    });\n});\n\napp.listen(3000, () => {\n    console.log(\"Server running at http://localhost:3000\");\n});"
        }
      ],
      "screenshots": []
    },
    {
      "id": "eval-3",
      "label": "Evaluation 3",
      "title": "Food Ordering Application",
      "stack": "React.js · useState · CSS",
      "problemHeading": "Problem Statement",
      "problemDescription": "Create a Food Ordering Application using ReactJS with Home, Order Food, and Order List pages. Manage customer name, food item, quantity, and delivery location using useState, store orders in an array, clear the form after submitting, display all orders in a table using map(), and navigate between pages without refreshing the browser.",
      "requirements": [
        "Display the application title \"Food Ordering Application\" and navigation links to Home, Order Food, and Order List pages.",
        "Create a form to enter Customer Name, Food Item (Pizza, Burger, Biryani, Sandwich), Quantity, and Delivery Location using useState.",
        "On clicking the \"Order Food\" button, store the order details in an array using useState and clear the form.",
        "Display all food orders in a table using the map() method.",
        "Calculate and display the total price based on the selected food item and quantity.",
        "Display the total bill amount for all food orders placed by the customer.",
        "Navigate between Home, Order Food, and Order List pages without refreshing the browser."
      ],
      "pricingTable": [
        {
          "item": "Pizza",
          "price": "₹200"
        },
        {
          "item": "Burger",
          "price": "₹100"
        },
        {
          "item": "Biryani",
          "price": "₹150"
        },
        {
          "item": "Sandwich",
          "price": "₹80"
        }
      ],
      "formula": "Total Price = Food Item Price × Quantity",
      "codeTabs": [
        {
          "label": "App.jsx",
          "language": "JSX",
          "code": "import { useState } from \"react\";\nimport Home from \"./pages/Home.jsx\";\nimport Booking from \"./pages/Booking.jsx\";\nimport OrderList from \"./pages/OrderList.jsx\";\nimport \"./App.css\";\n\nfunction App() {\n    const [page, setPage] = useState(\"Home\");\n    const [name, setName] = useState(\"\");\n    const [food, setFood] = useState(\"Pizza\");\n    const [quantity, setQuantity] = useState(1);\n    const [location, setLocation] = useState(\"\");\n    const [orders, setOrders] = useState([]);\n\n    const prices = {\n        Pizza: 200,\n        Burger: 100,\n        Biryani: 150,\n        Sandwich: 80\n    };\n\n    function addOrder(e) {\n        e.preventDefault();\n\n        let total = prices[food] * Number(quantity);\n\n        setOrders([...orders, {\n            name, food, quantity, location, total\n        }]);\n\n        setName(\"\");\n        setFood(\"Pizza\");\n        setQuantity(1);\n        setLocation(\"\");\n\n        alert(\"Order Placed Successfully!\");\n        setPage(\"List\");\n    }\n\n    const bill = orders.reduce((sum, o) => sum + o.total, 0);\n\n    return (\n        <div className=\"container\">\n            <h1>Food Ordering Application</h1>\n\n            <nav>\n                <button onClick={() => setPage(\"Home\")}>Home</button>\n                <button onClick={() => setPage(\"Order\")}>Order Food</button>\n                <button onClick={() => setPage(\"List\")}>Order List</button>\n            </nav>\n\n            {page === \"Home\" && <Home />}\n\n            {page === \"Order\" &&\n                <Booking\n                    name={name} setName={setName}\n                    food={food} setFood={setFood}\n                    quantity={quantity} setQuantity={setQuantity}\n                    location={location} setLocation={setLocation}\n                    addOrder={addOrder}\n                />\n            }\n\n            {page === \"List\" &&\n                <OrderList orders={orders} bill={bill} />\n            }\n        </div>\n    );\n}\n\nexport default App;"
        },
        {
          "label": "Home.jsx",
          "language": "JSX",
          "code": "function Home() {\n    return (\n        <div>\n            <h2>Welcome to Food Ordering Application!</h2>\n            <p>Order your favourite food easily.</p>\n        </div>\n    );\n}\n\nexport default Home;"
        },
        {
          "label": "Booking.jsx",
          "language": "JSX",
          "code": "import React from \"react\";\n\nfunction Booking({ name, setName, food, setFood,\n    quantity, setQuantity, location, setLocation, addOrder }) {\n\n    return (\n        <div>\n            <h2>Order Food</h2>\n\n            <form onSubmit={addOrder}>\n                <input placeholder=\"Customer Name\"\n                    value={name}\n                    onChange={e => setName(e.target.value)}\n                    required />\n\n                <select value={food}\n                    onChange={e => setFood(e.target.value)}>\n                    <option>Pizza</option>\n                    <option>Burger</option>\n                    <option>Biryani</option>\n                    <option>Sandwich</option>\n                </select>\n\n                <input type=\"number\" min=\"1\"\n                    value={quantity}\n                    onChange={e => setQuantity(e.target.value)}\n                    required />\n\n                <input placeholder=\"Delivery Location\"\n                    value={location}\n                    onChange={e => setLocation(e.target.value)}\n                    required />\n\n                <button type=\"submit\">Order Food</button>\n            </form>\n        </div>\n    );\n}\n\nexport default Booking;"
        },
        {
          "label": "OrderList.jsx",
          "language": "JSX",
          "code": "function OrderList({ orders = [], bill = 0 }) {\n    return (\n        <div>\n            <h2>Order List</h2>\n\n            <table>\n                <thead>\n                    <tr>\n                        <th>Name</th>\n                        <th>Food</th>\n                        <th>Quantity</th>\n                        <th>Location</th>\n                        <th>Total</th>\n                    </tr>\n                </thead>\n\n                <tbody>\n                    {orders.map((order, index) => (\n                        <tr key={index}>\n                            <td>{order.name}</td>\n                            <td>{order.food}</td>\n                            <td>{order.quantity}</td>\n                            <td>{order.location}</td>\n                            <td>₹{order.total}</td>\n                        </tr>\n                    ))}\n                </tbody>\n            </table>\n\n            <h3>Total Bill: ₹{bill}</h3>\n        </div>\n    );\n}\n\nexport default OrderList;"
        }
      ],
      "screenshots": [
        {
          "src": "assets/images/WhatsApp_Image_2026-12-22_at_10.50.30_PM_ebf0fe45.jpeg",
          "alt": "Food Ordering Application Home page",
          "caption": "Home page — Welcome to Food Ordering Application!"
        },
        {
          "src": "assets/images/WhatsApp_Image_2026-12-22_at_10.51.40_PM_91766966.jpeg",
          "alt": "Food Ordering Application Order Food page",
          "caption": "Order Food form page"
        },
        {
          "src": "assets/images/WhatsApp_Image_2026-12-22_at_10.51.16_PM_ebfe5908.jpeg",
          "alt": "Order Placed Successfully alert",
          "caption": "Confirmation alert after submitting an order"
        },
        {
          "src": "assets/images/WhatsApp_Image_2026-12-22_at_10.52.14_PM_a393a901.jpeg",
          "alt": "Food Ordering Application Order List table",
          "caption": "Order List table displaying total bill amount"
        }
      ]
    }
  ],
  "skills": [
    {
      "index": "01",
      "name": "HTML",
      "details": "Semantic HTML , Forms & Input Validation ,Responsive Design (Media Queries)",
      "target": "html"
    },
    {
      "index": "02",
      "name": "CSS",
      "details": "CSS syntax, CSS borders , CSS margins",
      "target": "css"
    },
    {
      "index": "03",
      "name": "JavaScript",
      "details": "Variables , Data types  , Functions , Loops",
      "target": "javascript"
    },
    {
      "index": "04",
      "name": "Node.js and express",
      "details": "",
      "target": "nodejs"
    },
    {
      "index": "05",
      "name": "React.js",
      "details": "",
      "target": "reactjs"
    }
  ],
  "smartbill": {
    "title": "SmartBill – Offline Shop Billing and Inventory Management System",
    "domain": "Web Technology (WT)",
    "type": "Desktop-Based Application",
    "overview": [
      "SmartBill is an offline-first desktop application designed to simplify billing and inventory management for small retail businesses such as grocery stores, stationery shops and local retail outlets.",
      "The application provides a centralized platform for managing products, processing customer bills, monitoring stock and maintaining sales records.",
      "It is designed to work without an internet connection, ensuring that business data remains stored locally and accessible even after restarting the application."
    ],
    "problemStatement": [
      "Many small retail shops still depend on manual billing and inventory management. This can lead to calculation errors, difficulty tracking stock, time-consuming billing and inefficient record maintenance.",
      "SmartBill addresses these challenges by providing a simple, reliable and offline billing and inventory management solution."
    ],
    "objectives": [
      "Automate the retail billing process.",
      "Maintain product and inventory records.",
      "Reduce manual calculation errors.",
      "Manage customer and sales information.",
      "Store business data locally using SQLite.",
      "Provide an easy-to-use interface for shopkeepers."
    ],
    "technologies": [
      {
        "tech": "React.js",
        "purpose": "Frontend development"
      },
      {
        "tech": "HTML5",
        "purpose": "Application structure"
      },
      {
        "tech": "CSS3",
        "purpose": "Styling and layout"
      },
      {
        "tech": "JavaScript",
        "purpose": "Application functionality"
      },
      {
        "tech": "Electron.js",
        "purpose": "Desktop application framework"
      },
      {
        "tech": "Node.js",
        "purpose": "Backend services"
      },
      {
        "tech": "SQLite",
        "purpose": "Local database"
      },
      {
        "tech": "Selenium",
        "purpose": "Automated application testing"
      },
      {
        "tech": "Python",
        "purpose": "Selenium test scripts"
      }
    ],
    "modules": [
      {
        "num": "01",
        "name": "Dashboard",
        "description": "Displays an overview of shop activities.",
        "image": "assets/images/image_e1e98057.png",
        "caption": "SmartBill Dashboard — live metrics read from local SQLite database"
      },
      {
        "num": "02",
        "name": "Product Management",
        "description": "Add, update and manage products.",
        "image": "assets/images/image_49146c3a.png",
        "caption": "SmartBill Product Catalogue — manage pricing, GST, and stock"
      },
      {
        "num": "03",
        "name": "Inventory Management",
        "description": "Monitor available stock and low-stock products.",
        "image": "assets/images/image_dd2cb931.png",
        "caption": "SmartBill Inventory Management — track stock levels and history"
      },
      {
        "num": "04",
        "name": "Billing",
        "description": "Select products, manage cart quantities and generate bills.",
        "image": "assets/images/image_a29ce4df.png",
        "caption": "SmartBill Billing — product grid, barcode input, GST & grand total"
      },
      {
        "num": "05",
        "name": "Customer Management",
        "description": "Maintain customer details.",
        "image": "assets/images/image_251ede6d.png",
        "caption": "SmartBill Customers & Credit — profiles, dues, and repayments"
      },
      {
        "num": "06",
        "name": "Sales History",
        "description": "View previous transactions.",
        "image": "assets/images/image_441b674c.png",
        "caption": "SmartBill Sales History — view, reprint, cancel, or refund invoices"
      },
      {
        "num": "07",
        "name": "Reports",
        "description": "Access sales and business summaries.",
        "image": null,
        "caption": null
      },
      {
        "num": "08",
        "name": "Settings",
        "description": "Manage application settings.",
        "image": null,
        "caption": null
      }
    ],
    "screenshots": [
      {
        "src": "assets/images/image_e1e98057.png",
        "alt": "SmartBill Dashboard screenshot",
        "caption": "Dashboard — live metrics read directly from local SQLite database"
      },
      {
        "src": "assets/images/image_a29ce4df.png",
        "alt": "SmartBill Billing screenshot",
        "caption": "Billing — product selection, GST invoice, cart and grand total"
      },
      {
        "src": "assets/images/image_49146c3a.png",
        "alt": "SmartBill Products screenshot",
        "caption": "Product Catalogue — add, edit, search and manage stock"
      },
      {
        "src": "assets/images/image_dd2cb931.png",
        "alt": "SmartBill Inventory Management screenshot",
        "caption": "Inventory Management — stock levels, thresholds and movement history"
      },
      {
        "src": "assets/images/image_251ede6d.png",
        "alt": "SmartBill Customers & Credit screenshot",
        "caption": "Customers & Credit — customer profiles and settled dues"
      },
      {
        "src": "assets/images/image_441b674c.png",
        "alt": "SmartBill Sales History screenshot",
        "caption": "Sales History — invoices, payment modes and statuses"
      }
    ],
    "databaseManagement": [
      "SmartBill uses SQLite as its local database.",
      "The database maintains structured records for shopkeepers, products, customers, sales and related transaction information.",
      "The application uses Node.js services and Electron IPC communication to interact with the database."
    ],
    "testing": {
      "intro": "Automated testing is performed using Python and Selenium WebDriver.",
      "covers": [
        "Application launch and authentication.",
        "Product creation.",
        "Product search.",
        "Billing and invoice operations."
      ],
      "summary": "The application launch test was successfully executed, verifying authentication, dashboard loading and all eight navigation items."
    },
    "keyFeatures": [
      "Offline-first desktop application.",
      "Local database storage.",
      "Product and inventory management.",
      "Automated billing calculations.",
      "Customer and sales record management.",
      "Simple user interface.",
      "Automated Selenium testing."
    ],
    "conclusion": [
      "SmartBill demonstrates the practical application of Web Technology concepts by integrating frontend development, backend services, database connectivity and software testing into a desktop-based retail management system.",
      "The project aims to make billing and inventory management easier, faster and more organized for small shopkeepers."
    ],
    "futureEnhancements": [
      "Advanced sales analytics.",
      "PDF invoice export and printing improvements.",
      "Barcode scanning integration.",
      "Data backup and restore functionality.",
      "Enhanced reporting features."
    ]
  }
};

(function () {
  "use strict";

  const VALID_ROUTES = ["home", "about", "learning", "assignments", "skills", "projects", "contact"];
  const LEARNING_TAB_IDS = ["overview", "html", "css", "javascript", "nodejs", "reactjs"];
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const state = {
    route: "home",
    learningTopic: "overview",
    assignmentId: PORTFOLIO_DATA.assignments[0].id,
    smartbillModuleIdx: 0,
    smartbillViewAll: false,
    lightboxItems: [],
    lightboxIndex: -1,
  };

  /* ------------------------------------------------------------------------
     SVG Icon Helpers
     ------------------------------------------------------------------------ */
  const ICONS = {
    arrowRight: '<svg class="arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    arrowUpRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>',
    expand: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
    copy: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#60A5FA" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    chevDown: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>',
    chevUp: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>',
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  let revealObserver = null;
  function initReveals(rootEl) {
    const scope = rootEl || document;
    const targets = scope.querySelectorAll(".reveal");
    if (reducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05, rootMargin: "0px 0px -24px 0px" }
      );
    }
    targets.forEach((el) => {
      if (!el.classList.contains("is-visible")) {
        revealObserver.observe(el);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Progress Bar, Sticky Header & Hero Portrait Parallax
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById("scroll-progress");
  const siteHeader = document.getElementById("site-header");
  const heroSection = document.getElementById("hero-section");
  const heroParallax = document.getElementById("hero-portrait-parallax");

  function onScroll() {
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) {
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    }
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", scrollY > 18);
    }
    if (!reducedMotion && state.route === "home" && heroSection && heroParallax) {
      const h = heroSection.offsetHeight || 1;
      const p = Math.min(1, Math.max(0, scrollY / h));
      const yPercent = p * 8;
      const scale = 1 + p * 0.04;
      heroParallax.style.transform = `translate3d(0, ${yPercent}%, 0) scale(${scale})`;
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  const iconMenu = document.getElementById("icon-menu");
  const iconClose = document.getElementById("icon-close");

  function setMobileMenu(open) {
    mobileNav.classList.toggle("is-open", open);
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
    mobileMenuBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    iconMenu.style.display = open ? "none" : "block";
    iconClose.style.display = open ? "block" : "none";
  }

  mobileMenuBtn.addEventListener("click", () => {
    setMobileMenu(!mobileNav.classList.contains("is-open"));
  });

  /* ------------------------------------------------------------------------
     Hash Router
     ------------------------------------------------------------------------ */
  function parseHash() {
    const raw = (window.location.hash || "").replace(/^#\/?/, "").toLowerCase();
    if (raw.startsWith("learning/")) {
      const topic = raw.split("/")[1];
      return {
        route: "learning",
        topic: LEARNING_TAB_IDS.includes(topic) ? topic : "overview",
      };
    }
    if (VALID_ROUTES.includes(raw)) {
      return { route: raw, topic: "overview" };
    }
    return { route: "home", topic: "overview" };
  }

  function setActiveRoute(route, topic, pushHash) {
    state.route = VALID_ROUTES.includes(route) ? route : "home";
    if (topic && LEARNING_TAB_IDS.includes(topic)) {
      state.learningTopic = topic;
    } else if (state.route === "learning" && !topic) {
      state.learningTopic = "overview";
    }

    if (pushHash !== false) {
      const targetHash =
        state.route === "home"
          ? "#/"
          : state.route === "learning" && state.learningTopic !== "overview"
          ? `#/learning/${state.learningTopic}`
          : `#/${state.route}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
    }

    VALID_ROUTES.forEach((r) => {
      const section = document.getElementById(`page-${r}`);
      if (section) {
        section.classList.toggle("is-active", r === state.route);
      }
    });

    document.querySelectorAll("[data-route]").forEach((el) => {
      if (
        el.classList.contains("nav-link") ||
        el.classList.contains("mobile-nav-link") ||
        el.classList.contains("btn-header-cta")
      ) {
        el.classList.toggle("is-active", el.getAttribute("data-route") === state.route);
      }
    });

    if (state.route === "learning") {
      renderLearning();
    } else if (state.route === "assignments") {
      renderAssignments();
    } else if (state.route === "projects") {
      renderProjects();
    }

    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    onScroll();

    requestAnimationFrame(() => {
      initReveals(document.getElementById(`page-${state.route}`));
    });
  }

  document.addEventListener("click", (e) => {
    const routeLink = e.target.closest("[data-route]");
    if (routeLink) {
      e.preventDefault();
      const target = routeLink.getAttribute("data-route");
      const topic = routeLink.getAttribute("data-topic") || undefined;
      setActiveRoute(target, topic, true);
    }
  });

  window.addEventListener("hashchange", () => {
    const parsed = parseHash();
    setActiveRoute(parsed.route, parsed.topic, false);
  });

  /* ------------------------------------------------------------------------
     Fullscreen Lightbox Modal
     ------------------------------------------------------------------------ */
  const lightboxEl = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  function updateLightboxView() {
    const item = state.lightboxItems[state.lightboxIndex];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt || item.caption || "Preview";
    lightboxCaption.textContent = item.caption || item.alt || "";
    const multiple = state.lightboxItems.length > 1;
    lightboxPrev.style.display = multiple ? "inline-flex" : "none";
    lightboxNext.style.display = multiple ? "inline-flex" : "none";
    lightboxCounter.textContent = multiple
      ? `${state.lightboxIndex + 1} / ${state.lightboxItems.length}`
      : "";
  }

  function openLightbox(items, index) {
    if (!items || !items.length) return;
    state.lightboxItems = items;
    state.lightboxIndex = Math.max(0, Math.min(index || 0, items.length - 1));
    updateLightboxView();
    lightboxEl.classList.add("is-open");
    lightboxEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightboxEl.classList.remove("is-open");
    lightboxEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    state.lightboxIndex = -1;
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxEl.addEventListener("click", (e) => {
    if (e.target === lightboxEl) closeLightbox();
  });
  lightboxPrev.addEventListener("click", (e) => {
    e.stopPropagation();
    if (state.lightboxItems.length < 2) return;
    state.lightboxIndex =
      (state.lightboxIndex - 1 + state.lightboxItems.length) % state.lightboxItems.length;
    updateLightboxView();
  });
  lightboxNext.addEventListener("click", (e) => {
    e.stopPropagation();
    if (state.lightboxItems.length < 2) return;
    state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxItems.length;
    updateLightboxView();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightboxEl.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight" && state.lightboxItems.length > 1) {
      state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxItems.length;
      updateLightboxView();
    }
    if (e.key === "ArrowLeft" && state.lightboxItems.length > 1) {
      state.lightboxIndex =
        (state.lightboxIndex - 1 + state.lightboxItems.length) % state.lightboxItems.length;
      updateLightboxView();
    }
  });

  /* ------------------------------------------------------------------------
     Reusable Dark Obsidian Code Viewer Component
     ------------------------------------------------------------------------ */
  function createCodeViewer(tabs, maxPreviewLines) {
    const limit = maxPreviewLines || 30;
    let activeIdx = 0;
    let expanded = false;

    const wrapper = document.createElement("div");
    wrapper.className = "code-viewer";

    function render() {
      const tab = tabs[activeIdx] || tabs[0];
      const lines = tab.code.split("\n");
      const isLong = lines.length > limit;
      const visible = expanded || !isLong ? lines : lines.slice(0, limit);

      wrapper.innerHTML = `
        <div class="code-header">
          <div class="code-tabs">
            ${tabs
              .map(
                (t, i) =>
                  `<button type="button" class="code-tab-btn ${i === activeIdx ? "is-active" : ""}" data-tab-idx="${i}">${escapeHtml(t.label)}</button>`
              )
              .join("")}
          </div>
          <div class="code-header-right">
            <span class="code-meta tabular-nums">${escapeHtml(tab.language)} · ${lines.length} lines</span>
            <button type="button" class="btn-copy-code" data-copy-btn="true" aria-label="Copy code snippet">
              ${ICONS.copy}
              <span>Copy</span>
            </button>
          </div>
        </div>
        <div class="code-scroll">
          <pre class="code-pre">${visible
            .map(
              (line, i) =>
                `<span class="code-line"><span class="code-line-num">${i + 1}</span><span class="code-line-text">${escapeHtml(line || " ")}</span></span>`
            )
            .join("")}</pre>
        </div>
        ${
          isLong
            ? `<div class="code-footer">
                 <span class="code-footer-count tabular-nums">Showing ${visible.length} of ${lines.length} lines</span>
                 <button type="button" class="btn-code-expand" data-expand-btn="true">
                   ${expanded ? ICONS.chevUp : ICONS.chevDown}
                   <span>${expanded ? "Show less" : `Show all ${lines.length} lines`}</span>
                 </button>
               </div>`
            : ""
        }
      `;

      wrapper.querySelectorAll("[data-tab-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeIdx = Number(btn.getAttribute("data-tab-idx"));
          expanded = false;
          render();
        });
      });

      const expandBtn = wrapper.querySelector("[data-expand-btn]");
      if (expandBtn) {
        expandBtn.addEventListener("click", () => {
          expanded = !expanded;
          render();
        });
      }

      const copyBtn = wrapper.querySelector("[data-copy-btn]");
      if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
          try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              await navigator.clipboard.writeText(tab.code);
            } else {
              const ta = document.createElement("textarea");
              ta.value = tab.code;
              ta.style.position = "fixed";
              ta.style.opacity = "0";
              document.body.appendChild(ta);
              ta.select();
              document.execCommand("copy");
              document.body.removeChild(ta);
            }
            copyBtn.innerHTML = `${ICONS.check}<span>Copied</span>`;
            setTimeout(() => {
              copyBtn.innerHTML = `${ICONS.copy}<span>Copy</span>`;
            }, 1800);
          } catch (_err) {
            // Clipboard unavailable
          }
        });
      }
    }

    render();
    return wrapper;
  }

  /* ------------------------------------------------------------------------
     Render Home Marquee & CTA Directory
     ------------------------------------------------------------------------ */
  function renderHome() {
    const marqueeTrack = document.getElementById("marquee-track");
    if (marqueeTrack) {
      const items = PORTFOLIO_DATA.marqueeItems;
      const repeated = [...items, ...items, ...items, ...items];
      marqueeTrack.innerHTML = repeated
        .map(
          (item) =>
            `<span class="marquee-item"><span>${escapeHtml(item)}</span><span class="marquee-dot">·</span></span>`
        )
        .join("");
    }

    const ctaList = document.getElementById("home-cta-list");
    if (ctaList) {
      ctaList.innerHTML = PORTFOLIO_DATA.homeCtas
        .map(
          (cta) => `
          <a href="#/${cta.route}" class="cta-row reveal" data-route="${cta.route}">
            <div class="cta-row-left">
              <span class="cta-index tabular-nums">${escapeHtml(cta.index)}</span>
              <div>
                <p class="cta-prompt">${escapeHtml(cta.prompt)}</p>
                <h3 class="cta-title">${escapeHtml(cta.buttonLabel)}</h3>
                <p class="cta-summary">${escapeHtml(cta.summary)}</p>
              </div>
            </div>
            <span class="cta-row-right">
              <span>${escapeHtml(cta.buttonLabel)}</span>
              <span class="cta-circle">${ICONS.arrowUpRight}</span>
            </span>
          </a>
        `
        )
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     Render Learning Page (Overview + 5 Topics)
     ------------------------------------------------------------------------ */
  function renderLearning() {
    const headingEl = document.getElementById("learning-heading");
    const tabsEl = document.getElementById("learning-tabs");
    const contentEl = document.getElementById("learning-content");

    const tabs = [
      { id: "overview", label: "Overview" },
      ...PORTFOLIO_DATA.learningTopics.map((t) => ({ id: t.id, label: t.label })),
    ];

    const currentTopic = PORTFOLIO_DATA.learningTopics.find((t) => t.id === state.learningTopic);
    headingEl.textContent = state.learningTopic === "overview" ? "Learning" : currentTopic.label;

    tabsEl.innerHTML = tabs
      .map(
        (t) =>
          `<button type="button" role="tab" aria-selected="${t.id === state.learningTopic}" class="tab-btn ${t.id === state.learningTopic ? "is-active" : ""}" data-learning-tab="${t.id}">${escapeHtml(t.label)}</button>`
      )
      .join("");

    tabsEl.querySelectorAll("[data-learning-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextTopic = btn.getAttribute("data-learning-tab");
        state.learningTopic = nextTopic;
        window.location.hash = nextTopic === "overview" ? "#/learning" : `#/learning/${nextTopic}`;
        renderLearning();
        window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
      });
    });

    contentEl.innerHTML = "";
    contentEl.style.animation = "none";
    void contentEl.offsetWidth;
    contentEl.style.animation = "";

    if (state.learningTopic === "overview") {
      const wrap = document.createElement("div");
      wrap.innerHTML = `
        <h2 class="sub-heading">Technologies I have learnt</h2>
        <div class="overview-grid">
          ${PORTFOLIO_DATA.learningOverview
            .map(
              (item, idx) => `
              <button type="button" class="overview-card" data-open-topic="${item.targetTopic}">
                <div>
                  <span class="overview-card-num tabular-nums">0${idx + 1}</span>
                  <h3 class="overview-card-title">${escapeHtml(item.title)}</h3>
                  <p class="overview-card-desc">${escapeHtml(item.description)}</p>
                </div>
                <span class="overview-card-link">Explore topic ${ICONS.arrowRight}</span>
              </button>
            `
            )
            .join("")}
        </div>
        <div class="next-page-cta">
          <div>
            <p class="next-page-prompt">Click to view HTML :</p>
            <p class="next-page-label">HTML</p>
          </div>
          <button type="button" class="btn-primary" data-open-topic="html">
            <span>HTML</span>
            ${ICONS.arrowRight}
          </button>
        </div>
      `;
      wrap.querySelectorAll("[data-open-topic]").forEach((b) => {
        b.addEventListener("click", () => {
          const target = b.getAttribute("data-open-topic");
          state.learningTopic = target;
          window.location.hash = `#/learning/${target}`;
          renderLearning();
          window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
        });
      });
      contentEl.appendChild(wrap);
      return;
    }

    if (!currentTopic) return;

    const container = document.createElement("div");
    container.className = "section-stack";

    const extraNotesHtml = (currentTopic.extraNotes || [])
      .map(
        (note) => `
        <div class="extra-notes-group">
          <h3 class="block-heading-sm">${escapeHtml(note.heading)}</h3>
          <div class="numbered-list">
            ${note.items
              .map(
                (it) =>
                  `<div class="numbered-row"><p style="font-size:0.9rem;color:var(--ink-muted);line-height:1.6"><strong style="color:var(--ink)">${escapeHtml(it.title)}:</strong> ${escapeHtml(it.detail)}</p></div>`
              )
              .join("")}
          </div>
        </div>
      `
      )
      .join("");

    let html = `
      <div class="topic-intro-grid">
        <div class="topic-intro-left">
          <p class="topic-intro-text">${escapeHtml(currentTopic.intro)}</p>
        </div>
        <div class="topic-intro-right">
          <h2 class="block-heading">${escapeHtml(currentTopic.conceptsHeading)}</h2>
          <div class="numbered-list">
            ${currentTopic.concepts
              .map(
                (c, i) => `
                <div class="numbered-row">
                  <span class="numbered-idx tabular-nums">0${i + 1}</span>
                  <div>
                    <h3 class="numbered-title">${escapeHtml(c.title)}</h3>
                    <p class="numbered-detail">${escapeHtml(c.detail)}</p>
                  </div>
                </div>
              `
              )
              .join("")}
          </div>
          ${extraNotesHtml}
        </div>
      </div>
    `;

    if (currentTopic.miniProject) {
      const mp = currentTopic.miniProject;
      const hasChallenges = mp.challenges && mp.challenges.length > 0;
      html += `
        <div class="mini-project-section reveal">
          <p class="page-kicker">${escapeHtml(mp.sectionTitle)}</p>
          <h2 class="sub-heading" style="margin-bottom:1rem">${escapeHtml(mp.name)}</h2>
          <p class="about-prose" style="max-width:70ch">${escapeHtml(mp.description)}</p>
          <div class="mini-project-grid">
            <div>
              <h3 class="block-heading-sm">Technologies</h3>
              <ul class="plain-list plain-list--ruled">
                ${mp.technologies.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
              </ul>
            </div>
            <div>
              <h3 class="block-heading-sm">Features</h3>
              <div style="display:flex;flex-direction:column;gap:1rem">
                ${mp.features
                  .map(
                    (f) => `
                    <div>
                      ${f.heading ? `<p style="font-size:0.875rem;font-weight:600;margin-bottom:0.35rem">${escapeHtml(f.heading)}</p>` : ""}
                      <ul class="plain-list">
                        ${f.items.map((it) => `<li>— ${escapeHtml(it)}</li>`).join("")}
                      </ul>
                    </div>
                  `
                  )
                  .join("")}
              </div>
            </div>
            <div>
              ${
                hasChallenges
                  ? `<h3 class="block-heading-sm">Challenges and Solutions</h3>
                     ${mp.challenges
                       .map(
                         (pair) => `
                         <div class="challenge-item">
                           <p class="challenge-q">Challenge: ${escapeHtml(pair.challenge)}</p>
                           <p class="challenge-a">Solution: ${escapeHtml(pair.solution)}</p>
                         </div>
                       `
                       )
                       .join("")}`
                  : `<h3 class="block-heading-sm">Reflection on Learning</h3>
                     <p style="font-size:0.9rem;color:var(--ink-muted);line-height:1.65">${escapeHtml(mp.reflection)}</p>`
              }
            </div>
          </div>
          ${
            hasChallenges
              ? `<div class="reflection-card">
                   <h3 class="block-heading-sm" style="margin-bottom:0.5rem">Reflection on Learning</h3>
                   <p style="font-size:0.95rem;color:var(--ink-muted);line-height:1.65;max-width:75ch">${escapeHtml(mp.reflection)}</p>
                 </div>`
              : ""
          }
        </div>
      `;
    }

    if (currentTopic.screenshots && currentTopic.screenshots.length > 0) {
      const gridClass = currentTopic.screenshots.length > 1 ? "shot-grid shot-grid--2" : "shot-grid";
      html += `
        <div class="reveal">
          <h3 class="block-heading">Output Screenshots</h3>
          <div class="${gridClass}">
            ${currentTopic.screenshots
              .map(
                (shot, idx) => `
                <button type="button" class="shot-card" data-learning-shot="${idx}">
                  <div class="shot-media">
                    <img src="${escapeHtml(shot.src)}" alt="${escapeHtml(shot.alt)}" loading="lazy" />
                    <span class="shot-expand-icon">${ICONS.expand}</span>
                  </div>
                  ${shot.caption ? `<p class="shot-caption">${escapeHtml(shot.caption)}</p>` : ""}
                </button>
              `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    container.innerHTML = html;

    container.querySelectorAll("[data-learning-shot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(currentTopic.screenshots, Number(btn.getAttribute("data-learning-shot")));
      });
    });

    const codeWrap = document.createElement("div");
    codeWrap.className = "reveal";
    const codeHeading = document.createElement("h3");
    codeHeading.className = "block-heading";
    codeHeading.textContent = "Code snippet";
    codeWrap.appendChild(codeHeading);
    codeWrap.appendChild(createCodeViewer(currentTopic.codeTabs, 30));
    container.appendChild(codeWrap);

    const isAssignNext = currentTopic.nextTarget === "assignments";
    const nextTopicObj = PORTFOLIO_DATA.learningTopics.find((t) => t.id === currentTopic.nextTarget);
    const nextLabelText = isAssignNext ? "Assignments" : nextTopicObj ? nextTopicObj.label : "";

    const nextWrap = document.createElement("div");
    nextWrap.className = "next-page-cta reveal";
    nextWrap.innerHTML = `
      <div>
        <p class="next-page-prompt">${escapeHtml(currentTopic.nextLabel)}</p>
        <p class="next-page-label">${escapeHtml(nextLabelText)}</p>
      </div>
      <button type="button" class="btn-primary" id="learning-next-btn">
        <span>${escapeHtml(nextLabelText)}</span>
        ${ICONS.arrowRight}
      </button>
    `;
    nextWrap.querySelector("#learning-next-btn").addEventListener("click", () => {
      if (isAssignNext) {
        setActiveRoute("assignments", undefined, true);
      } else {
        state.learningTopic = currentTopic.nextTarget;
        window.location.hash = `#/learning/${currentTopic.nextTarget}`;
        renderLearning();
        window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
      }
    });
    container.appendChild(nextWrap);

    contentEl.appendChild(container);
    initReveals(contentEl);
  }

  /* ------------------------------------------------------------------------
     Render Assignments Page
     ------------------------------------------------------------------------ */
  function renderAssignments() {
    const tabsEl = document.getElementById("assignment-tabs");
    const contentEl = document.getElementById("assignment-content");

    tabsEl.innerHTML = PORTFOLIO_DATA.assignments
      .map(
        (ev) =>
          `<button type="button" role="tab" aria-selected="${ev.id === state.assignmentId}" class="tab-btn ${ev.id === state.assignmentId ? "is-active" : ""}" data-assign-tab="${ev.id}">${escapeHtml(ev.label)}</button>`
      )
      .join("");

    tabsEl.querySelectorAll("[data-assign-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.assignmentId = btn.getAttribute("data-assign-tab");
        renderAssignments();
      });
    });

    const current =
      PORTFOLIO_DATA.assignments.find((a) => a.id === state.assignmentId) ||
      PORTFOLIO_DATA.assignments[0];

    contentEl.innerHTML = "";
    contentEl.style.animation = "none";
    void contentEl.offsetWidth;
    contentEl.style.animation = "";

    const container = document.createElement("div");
    container.className = "section-stack";

    const hasRightCol = Boolean(current.requirements || current.pricingTable);

    let html = `
      <div>
        <p style="font-size:0.875rem;color:var(--ink-muted)">${escapeHtml(current.stack)}</p>
        <h2 class="sub-heading" style="margin-top:0.25rem;margin-bottom:1.5rem">${escapeHtml(current.title)}</h2>
        <div class="assign-meta-grid">
          <div class="${hasRightCol ? "assign-meta-left" : "assign-meta-right"}">
            <h3 class="block-heading-sm">${escapeHtml(current.problemHeading || "Problem Statement")}</h3>
            <p class="about-prose" style="font-size:1rem">${escapeHtml(current.problemDescription)}</p>
            ${
              current.technologiesUsed
                ? `<p style="margin-top:1rem;font-size:0.875rem;color:var(--ink-muted)"><strong style="color:var(--ink)">Technologies Used:</strong> ${escapeHtml(current.technologiesUsed)}</p>`
                : ""
            }
            ${
              current.formula
                ? `<div class="formula-box">
                     <p class="detail-label" style="margin-bottom:0.25rem">Formula</p>
                     <p class="font-mono" style="font-size:0.875rem;color:var(--ink)">${escapeHtml(current.formula)}</p>
                   </div>`
                : ""
            }
          </div>
          ${
            hasRightCol
              ? `<div class="assign-meta-right" style="display:flex;flex-direction:column;gap:1.5rem">
                  ${
                    current.requirements
                      ? `<div>
                           <h3 class="block-heading-sm">Requirements</h3>
                           <div class="numbered-list">
                             ${current.requirements
                               .map(
                                 (req, i) => `
                                 <div class="numbered-row" style="padding:0.75rem 0">
                                   <span class="numbered-idx numbered-idx--cobalt tabular-nums">0${i + 1}</span>
                                   <p style="font-size:0.875rem;color:var(--ink-muted);line-height:1.6">${escapeHtml(req)}</p>
                                 </div>
                               `
                               )
                               .join("")}
                           </div>
                         </div>`
                      : ""
                  }
                  ${
                    current.pricingTable
                      ? `<div>
                           <h3 class="block-heading-sm">Food Prices</h3>
                           <div class="table-card">
                             <table class="data-table">
                               <thead>
                                 <tr>
                                   <th>Food Item</th>
                                   <th class="text-right">Price</th>
                                 </tr>
                               </thead>
                               <tbody>
                                 ${current.pricingTable
                                   .map(
                                     (row) => `
                                     <tr>
                                       <td style="font-weight:500">${escapeHtml(row.item)}</td>
                                       <td class="text-right font-mono tabular-nums" style="color:var(--ink-muted)">${escapeHtml(row.price)}</td>
                                     </tr>
                                   `
                                   )
                                   .join("")}
                               </tbody>
                             </table>
                           </div>
                         </div>`
                      : ""
                  }
                </div>`
              : ""
          }
        </div>
      </div>
    `;

    if (current.screenshots && current.screenshots.length > 0) {
      html += `
        <div class="reveal">
          <h3 class="block-heading">Output Screenshots</h3>
          <div class="shot-grid shot-grid--2">
            ${current.screenshots
              .map(
                (shot, idx) => `
                <button type="button" class="shot-card" data-assign-shot="${idx}">
                  <div class="shot-media shot-media--contain">
                    <img src="${escapeHtml(shot.src)}" alt="${escapeHtml(shot.alt)}" loading="lazy" />
                    <span class="shot-expand-icon">${ICONS.expand}</span>
                  </div>
                  ${shot.caption ? `<p class="shot-caption">${escapeHtml(shot.caption)}</p>` : ""}
                </button>
              `
              )
              .join("")}
          </div>
        </div>
      `;
    } else if (current.noScreenshotNote) {
      html += `<div class="note-box">${escapeHtml(current.noScreenshotNote)}</div>`;
    }

    container.innerHTML = html;

    container.querySelectorAll("[data-assign-shot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(current.screenshots, Number(btn.getAttribute("data-assign-shot")));
      });
    });

    const codeWrap = document.createElement("div");
    codeWrap.className = "reveal";
    const codeHeading = document.createElement("h3");
    codeHeading.className = "block-heading";
    codeHeading.textContent = "Complete code";
    codeWrap.appendChild(codeHeading);
    codeWrap.appendChild(createCodeViewer(current.codeTabs, 36));
    container.appendChild(codeWrap);

    contentEl.appendChild(container);
    initReveals(contentEl);
  }

  /* ------------------------------------------------------------------------
     Render Skills Page
     ------------------------------------------------------------------------ */
  function renderSkills() {
    const listEl = document.getElementById("skills-list");
    if (!listEl) return;
    listEl.innerHTML = PORTFOLIO_DATA.skills
      .map(
        (s) => `
        <a href="#/learning/${s.target}" class="skill-row reveal" data-route="learning" data-topic="${s.target}">
          <div class="skill-row-left">
            <span class="cta-index tabular-nums">${escapeHtml(s.index)}</span>
            <div>
              <h2 class="skill-name">${escapeHtml(s.name)}</h2>
              ${s.details ? `<p class="skill-details">${escapeHtml(s.details)}</p>` : ""}
            </div>
          </div>
          <span class="skill-action">
            <span>View notes</span>
            ${ICONS.arrowUpRight}
          </span>
        </a>
      `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Render SmartBill Projects Page
     ------------------------------------------------------------------------ */
  function renderProjects() {
    const el = document.getElementById("projects-content");
    if (!el) return;
    const sb = PORTFOLIO_DATA.smartbill;
    const activeMod = sb.modules[state.smartbillModuleIdx] || sb.modules[0];

    function openBySrc(src) {
      const idx = sb.screenshots.findIndex((s) => s.src === src);
      openLightbox(sb.screenshots, idx >= 0 ? idx : 0);
    }

    const modulesInteractiveHtml = `
      <div>
        <div class="tab-bar" role="tablist" aria-label="SmartBill modules" style="border-bottom:1px solid var(--hairline);margin-top:0;margin-bottom:2rem">
          ${sb.modules
            .map(
              (m, i) => `
              <button type="button" role="tab" aria-selected="${i === state.smartbillModuleIdx}" class="tab-btn ${i === state.smartbillModuleIdx ? "is-active" : ""}" data-mod-idx="${i}">
                <span class="tab-num tabular-nums">${escapeHtml(m.num)}</span>${escapeHtml(m.name)}
              </button>
            `
            )
            .join("")}
        </div>
        <div class="two-col-split" style="animation: tabEnter 0.26s var(--ease-editorial)">
          <div class="col-4">
            <span class="font-mono" style="font-size:0.75rem;color:var(--cobalt)">Module ${escapeHtml(activeMod.num)} of 08</span>
            <h3 class="sub-heading" style="margin-top:0.35rem;margin-bottom:0.75rem">${escapeHtml(activeMod.name)}</h3>
            <p class="about-prose" style="font-size:1rem">${escapeHtml(activeMod.description)}</p>
          </div>
          <div class="col-8">
            ${
              activeMod.image
                ? `<button type="button" class="shot-card" data-open-src="${escapeHtml(activeMod.image)}">
                     <div class="shot-media" style="max-height:460px">
                       <img src="${escapeHtml(activeMod.image)}" alt="${escapeHtml(activeMod.caption || activeMod.name)}" />
                       <span class="shot-expand-icon">${ICONS.expand}</span>
                     </div>
                     ${activeMod.caption ? `<p class="shot-caption">${escapeHtml(activeMod.caption)}</p>` : ""}
                   </button>`
                : `<div class="module-placeholder">
                     <p class="block-heading" style="margin-bottom:0.25rem">${escapeHtml(activeMod.name)}</p>
                     <p style="font-size:0.875rem;color:var(--ink-muted)">${escapeHtml(activeMod.description)}</p>
                   </div>`
            }
          </div>
        </div>
      </div>
    `;

    const modulesAllHtml = `
      <div class="overview-grid">
        ${sb.modules
          .map(
            (m) => `
            <div class="module-card">
              <div>
                <span class="font-mono" style="font-size:0.75rem;color:var(--cobalt)">${escapeHtml(m.num)}</span>
                <h3 class="block-heading" style="margin-top:0.25rem;margin-bottom:0.35rem">${escapeHtml(m.name)}</h3>
                <p style="font-size:0.875rem;color:var(--ink-muted);line-height:1.6">${escapeHtml(m.description)}</p>
              </div>
              ${
                m.image
                  ? `<button type="button" class="module-card-img-btn" data-open-src="${escapeHtml(m.image)}">
                       <img src="${escapeHtml(m.image)}" alt="${escapeHtml(m.name)}" loading="lazy" />
                     </button>`
                  : ""
              }
            </div>
          `
          )
          .join("")}
      </div>
    `;

    el.innerHTML = `
      <div class="proj-band reveal">
        <button type="button" class="proj-hero-shot" data-open-src="${escapeHtml(sb.screenshots[0].src)}" aria-label="Expand SmartBill Dashboard screenshot">
          <img src="${escapeHtml(sb.screenshots[0].src)}" alt="${escapeHtml(sb.screenshots[0].alt)}" />
          <span class="shot-expand-icon">${ICONS.expand}</span>
        </button>
      </div>

      <div class="proj-band">
        <div class="two-col-grid">
          <div class="reveal" style="display:flex;flex-direction:column;gap:1rem">
            <h2 class="sub-heading" style="margin-bottom:0">1. Project Overview</h2>
            ${sb.overview.map((p) => `<p class="about-prose" style="font-size:1rem">${escapeHtml(p)}</p>`).join("")}
          </div>
          <div class="reveal" style="display:flex;flex-direction:column;gap:1rem">
            <h2 class="sub-heading" style="margin-bottom:0">2. Problem Statement</h2>
            ${sb.problemStatement.map((p) => `<p class="about-prose" style="font-size:1rem">${escapeHtml(p)}</p>`).join("")}
          </div>
        </div>
      </div>

      <div class="proj-band">
        <div class="two-col-split">
          <div class="col-5 reveal">
            <h2 class="sub-heading" style="margin-bottom:1.25rem">3. Objectives</h2>
            <div class="numbered-list">
              ${sb.objectives
                .map(
                  (obj, i) => `
                  <div class="numbered-row" style="padding:0.85rem 0">
                    <span class="numbered-idx numbered-idx--cobalt tabular-nums">0${i + 1}</span>
                    <p style="font-size:0.95rem;color:var(--ink-muted);line-height:1.6">${escapeHtml(obj)}</p>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>
          <div class="col-7 reveal">
            <h2 class="sub-heading" style="margin-bottom:1.25rem">4. Technologies Used</h2>
            <div class="table-card">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Technology</th>
                    <th>Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  ${sb.technologies
                    .map(
                      (row) => `
                      <tr>
                        <td style="font-weight:500;white-space:nowrap">${escapeHtml(row.tech)}</td>
                        <td style="color:var(--ink-muted)">${escapeHtml(row.purpose)}</td>
                      </tr>
                    `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <div class="proj-band">
        <div class="section-head-row reveal">
          <div>
            <h2 class="sub-heading" style="margin-bottom:0.25rem">5. Main Modules</h2>
            <p style="font-size:0.875rem;color:var(--ink-muted)">8 core modules inside the offline SmartBill desktop workspace</p>
          </div>
          <div class="segmented-toggle" role="group" aria-label="Module view mode">
            <button type="button" class="seg-btn ${!state.smartbillViewAll ? "is-active" : ""}" id="btn-mod-interactive">Interactive view</button>
            <button type="button" class="seg-btn ${state.smartbillViewAll ? "is-active" : ""}" id="btn-mod-all">All 8 modules</button>
          </div>
        </div>
        ${state.smartbillViewAll ? modulesAllHtml : modulesInteractiveHtml}
      </div>

      <div class="proj-band">
        <div class="reveal" style="margin-bottom:2rem">
          <h2 class="sub-heading" style="margin-bottom:0.25rem">Application Screenshots</h2>
          <p style="font-size:0.875rem;color:var(--ink-muted)">Click any screenshot to inspect in fullscreen</p>
        </div>
        <div class="shot-grid shot-grid--3">
          ${sb.screenshots
            .map(
              (shot, i) => `
              <button type="button" class="shot-card reveal" data-proj-shot="${i}">
                <div class="shot-media">
                  <img src="${escapeHtml(shot.src)}" alt="${escapeHtml(shot.alt)}" loading="lazy" />
                  <span class="shot-expand-icon">${ICONS.expand}</span>
                </div>
                <p class="shot-caption">${escapeHtml(shot.caption)}</p>
              </button>
            `
            )
            .join("")}
        </div>
      </div>

      <div class="proj-band">
        <div class="two-col-grid">
          <div class="reveal" style="display:flex;flex-direction:column;gap:1rem">
            <h2 class="sub-heading" style="margin-bottom:0">6. Database Management</h2>
            ${sb.databaseManagement.map((p) => `<p class="about-prose" style="font-size:1rem">${escapeHtml(p)}</p>`).join("")}
          </div>
          <div class="reveal" style="display:flex;flex-direction:column;gap:1rem">
            <h2 class="sub-heading" style="margin-bottom:0">7. Software Testing</h2>
            <p class="about-prose" style="font-size:1rem">${escapeHtml(sb.testing.intro)}</p>
            <div class="numbered-list">
              ${sb.testing.covers
                .map(
                  (c, i) => `
                  <div class="numbered-row" style="padding:0.75rem 0">
                    <span class="numbered-idx numbered-idx--cobalt tabular-nums">0${i + 1}</span>
                    <span style="font-size:0.875rem;color:var(--ink-muted)">${escapeHtml(c)}</span>
                  </div>
                `
                )
                .join("")}
            </div>
            <p style="font-size:0.95rem;line-height:1.7;color:var(--ink)">${escapeHtml(sb.testing.summary)}</p>
          </div>
        </div>
      </div>

      <div class="proj-band proj-band--last">
        <div class="three-col-grid">
          <div class="reveal">
            <h2 class="block-heading">8. Key Features</h2>
            <ul class="plain-list plain-list--ruled">
              ${sb.keyFeatures.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
            </ul>
          </div>
          <div class="reveal" style="display:flex;flex-direction:column;gap:1rem">
            <h2 class="block-heading" style="margin-bottom:0">9. Conclusion</h2>
            ${sb.conclusion.map((p) => `<p style="font-size:0.95rem;line-height:1.72;color:var(--ink-muted)">${escapeHtml(p)}</p>`).join("")}
          </div>
          <div class="reveal">
            <h2 class="block-heading">10. Future Enhancements</h2>
            <ul class="plain-list plain-list--ruled">
              ${sb.futureEnhancements.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
            </ul>
          </div>
        </div>
      </div>
    `;

    el.querySelectorAll("[data-open-src]").forEach((btn) => {
      btn.addEventListener("click", () => openBySrc(btn.getAttribute("data-open-src")));
    });

    el.querySelectorAll("[data-proj-shot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(sb.screenshots, Number(btn.getAttribute("data-proj-shot")));
      });
    });

    el.querySelectorAll("[data-mod-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.smartbillModuleIdx = Number(btn.getAttribute("data-mod-idx"));
        renderProjects();
      });
    });

    const btnInteractive = el.querySelector("#btn-mod-interactive");
    const btnAll = el.querySelector("#btn-mod-all");
    if (btnInteractive) {
      btnInteractive.addEventListener("click", () => {
        state.smartbillViewAll = false;
        renderProjects();
      });
    }
    if (btnAll) {
      btnAll.addEventListener("click", () => {
        state.smartbillViewAll = true;
        renderProjects();
      });
    }

    initReveals(el);
  }

  /* ------------------------------------------------------------------------
     Initial Boot
     ------------------------------------------------------------------------ */
  renderHome();
  renderSkills();
  const initial = parseHash();
  setActiveRoute(initial.route, initial.topic, false);
})();
