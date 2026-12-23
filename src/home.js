// Conserva los enlaces anteriores que abrían un día de Chile desde la raíz.
const params = new URLSearchParams(window.location.search);
if (params.has('view')) {
  window.location.replace(`${import.meta.env.BASE_URL}chile/${window.location.search}${window.location.hash}`);
} else {
  let selectedDestination = null;
  let clicks = 0;

  document.querySelectorAll('[data-destination]').forEach((button) => {
    button.addEventListener('click', () => {
      const destination = button.dataset.destination;
      if (selectedDestination !== destination) {
        selectedDestination = destination;
        clicks = 0;
      }
      clicks += 1;
      if (clicks === 3) {
        window.location.assign(`${import.meta.env.BASE_URL}${destination}/`);
      }
    });
  });
}
