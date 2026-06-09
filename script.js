// Initial events array
let events = [
  {
    id: 1,
    name: "Tech Conference 2026",
    date: "2026-07-15",
    description: "Annual technology conference featuring AI and Web3 topics",
  },
  {
    id: 2,
    name: "Music Festival",
    date: "2026-06-20",
    description: "Outdoor music festival with international artists",
  },
  {
    id: 3,
    name: "Business Summit",
    date: "2026-05-10",
    description: "Networking event for entrepreneurs and business leaders",
  },
  {
    id: 4,
    name: "Food Carnival",
    date: "2026-03-01",
    description: "Food festival with cuisines from around the world",
  },
];

let nextId = 5;

// DOM elements
const eventsList = document.getElementById("eventsList");
const eventForm = document.getElementById("eventForm");
const warningMessage = document.getElementById("warningMessage");
const searchInput = document.getElementById("searchInput");

// Helper function to check if event is past
function isPastEvent(dateString) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const eventDate = new Date(dateString);
  return eventDate < today;
}

// Helper function to format date
function formatDate(dateString) {
  const options = { year: "numeric", month: "long", day: "numeric" };
  return new Date(dateString).toLocaleDateString(undefined, options);
}

// Function to sort events by date
function sortEventsByDate() {
  events.sort((a, b) => new Date(a.date) - new Date(b.date));
}

// Function to render events
function renderEvents() {
  if (!eventsList) return;

  sortEventsByDate();

  // Get search term
  const searchTerm = searchInput ? searchInput.value.toLowerCase() : "";

  // Filter events based on search
  let filteredEvents = events;
  if (searchTerm) {
    filteredEvents = events.filter(
      (event) =>
        event.name.toLowerCase().includes(searchTerm) ||
        event.date.includes(searchTerm),
    );
  }

  if (filteredEvents.length === 0) {
    eventsList.innerHTML =
      '<p style="text-align: center; grid-column: 1/-1;">No events found.</p>';
    return;
  }

  eventsList.innerHTML = filteredEvents
    .map((event) => {
      const past = isPastEvent(event.date);
      const pastClass = past ? "past-event" : "";

      return `
            <div class="event-card ${pastClass}" data-id="${event.id}">
                <div class="event-name">${escapeHtml(event.name)}</div>
                <div class="event-date">📅 ${formatDate(event.date)}</div>
                <div class="event-description">${escapeHtml(event.description)}</div>
                <button class="btn-delete" onclick="deleteEvent(${event.id})">🗑️ Delete</button>
            </div>
        `;
    })
    .join("");
}

// Helper function to escape HTML
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// Function to add new event
function addEvent(name, date, description) {
  if (!name || !date || !description) {
    warningMessage.textContent = "⚠️ Please fill in all fields!";
    return false;
  }

  // Validate date is not in the past for new events (optional)
  if (isPastEvent(date)) {
    warningMessage.textContent = "⚠️ Event date cannot be in the past!";
    return false;
  }

  const newEvent = {
    id: nextId++,
    name: name.trim(),
    date: date,
    description: description.trim(),
  };

  events.push(newEvent);
  warningMessage.textContent = "";
  renderEvents();
  return true;
}

// Function to delete event
function deleteEvent(id) {
  events = events.filter((event) => event.id !== id);
  renderEvents();
}

// Make deleteEvent available globally
window.deleteEvent = deleteEvent;

// Handle form submission
if (eventForm) {
  eventForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const eventName = document.getElementById("eventName").value;
    const eventDate = document.getElementById("eventDate").value;
    const eventDescription = document.getElementById("eventDescription").value;

    addEvent(eventName, eventDate, eventDescription);

    // Reset form
    eventForm.reset();
  });
}

// Handle search input
if (searchInput) {
  searchInput.addEventListener("input", () => {
    renderEvents();
  });
}

// Initial render
renderEvents();
