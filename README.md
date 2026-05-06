# HTML, JS & CSS Demo

A modern, interactive web application built with vanilla HTML, JavaScript, and CSS. Features a searchable, sortable data table served via Docker and Nginx.

## Features

- **Async Search Filter**: Real-time search with debouncing (minimum 3 characters)
- **Sortable Columns**: Click table headers to toggle ascending/descending sort
- **Material Symbols Icons**: Clean, accessible sort indicators
- **Pagination**: Browse large datasets across multiple pages
- **Responsive Design**: Works on desktop and mobile
- **Docker Support**: Easy containerization with Nginx

## Prerequisites

- Docker & Docker Compose (or just Docker)
- Make (optional, for convenient commands)

## Installation

1. Clone or download the project
2. Navigate to the project directory

## Getting Started

### Using Make (Recommended)

```bash
make up          # Build and start the container
make logs        # View container logs
make down        # Stop and remove the container
make clean       # Remove the image and container
```

The app will be available at **`http://localhost:8080`**

### Using Docker Directly

```bash
# Build the image
docker build -t html-js-css-demo .

# Run the container
docker run -d --name html-js-css-demo -p 8080:80 html-js-css-demo

# View logs
docker logs -f html-js-css-demo

# Stop the container
docker stop html-js-css-demo
docker rm html-js-css-demo
```

## Project Structure

```
.
├── index.html           # Main HTML page
├── index.js             # JavaScript (ES6 module)
├── index.css            # Stylesheet
├── mock-data.js         # Sample dataset (ES6 module)
├── mock-data.json       # JSON data reference
├── Dockerfile           # Nginx container definition
├── Makefile             # Convenient make commands
└── README.md            # This file
```

## Usage

### Search

- Type in the search bar (minimum 3 characters to filter)
- Click the search icon or press Enter to trigger search
- Results update on keyup with debouncing
- Search across ID, Title, Type, and Department fields

### Sort

- Click any column header to sort by that field
- Click again to toggle between ascending and descending
- Material Symbols icons indicate sort direction:
  - `sort` = unsorted
  - `arrow_upward` = ascending
  - `arrow_downward` = descending

### Pagination

- Use Previous/Next buttons to navigate pages
- 10 items displayed per page
- Page resets when searching or sorting

## Technologies

- **HTML5**: Semantic markup
- **JavaScript**: ES6 modules, async/await
- **CSS3**: Flexbox, responsive design
- **Material Symbols**: Google Fonts icons
- **Docker**: Containerization with Nginx
- **Nginx**: Production-ready web server

## API / Data Structure

Each data item has the following structure:

```javascript
{
  id: number,
  title: string,
  type: string,
  department: string
}
```

Sample data is defined in `mock-data.js`.

## Browser Support

Modern browsers with ES6 module support:
- Chrome/Edge 63+
- Firefox 67+
- Safari 11+

## Development

To modify the code:

1. Edit `index.html`, `index.js`, or `index.css`
2. The container will serve changes (rebuild if needed)
3. For hot reload, stop the container and restart with `make up`

## License

Open source project.
