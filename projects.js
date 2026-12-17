const projects = document.querySelectorAll('.projects article');

for (const project of projects) {
  const details = project.querySelector('details');
  project.addEventListener('click', event => {
    if (event.target.closest('a, button, details') || window.getSelection()?.toString()) {
      return;
    }
    details.open = !details.open;
  });
  project.classList.add('clickable-project');
}
