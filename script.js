// Simulación de envío del formulario de correo.
// No guarda los correos: muestra una carga breve y un mensaje de confirmación.
document.querySelectorAll('.js-email-form').forEach(function (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = form.querySelector('button');
    var input = form.querySelector('input');
    var msg = form.parentElement.querySelector('.form-msg');
    btn.disabled = true;
    input.disabled = true;
    btn.classList.add('is-loading');
    btn.dataset.label = btn.textContent;
    btn.innerHTML = '<span class="spinner" aria-hidden="true"></span>Enviando';
    if (msg) msg.textContent = '';
    setTimeout(function () {
      form.classList.add('is-done');
      form.innerHTML =
        '<span class="form-done__icon" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7"/></svg></span>' +
        '<span class="form-done__text">¡Listo! Tu correo quedó registrado.</span>';
      if (msg) msg.textContent = 'Gracias por ser parte del cambio.';
    }, 1600);
  });
});
