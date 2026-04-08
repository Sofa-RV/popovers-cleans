function initPopover() {
  const button = document.querySelector('.popover-button');

  button.addEventListener('click', () => {
    const existingPopover = document.querySelector('.popover');
    if (existingPopover) {
      existingPopover.remove();
      return;
    }

    const popover = document.createElement('div');
    popover.className = 'popover';
    popover.innerHTML = `
      <div class="popover-header">${button.dataset.title}</div>
      <div class="popover-body">${button.dataset.content}</div>
    `;

    document.body.append(popover);

    const buttonRect = button.getBoundingClientRect();
    const popoverRect = popover.getBoundingClientRect();

    popover.style.top = `${buttonRect.top - popoverRect.height - 8}px`;
    popover.style.left = `${buttonRect.left + buttonRect.width / 2 - popoverRect.width / 2}px`;
  });
}

module.exports = { initPopover };
