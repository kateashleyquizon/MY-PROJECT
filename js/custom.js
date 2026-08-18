(() => {
  'use strict'

  const forms = document.querySelectorAll('.needs-validation')

  Array.from(forms).forEach(form => {

    form.addEventListener('submit', event => {

      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()

      } else {
        event.preventDefault()

        const successModal = new bootstrap.Modal(document.getElementById('successModal'))
        successModal.show()

        form.reset()
        form.classList.remove('was-validated')
      }

      form.classList.add('was-validated')

    }, false)
  })
})()

// Navbar Shadow on Scroll

window.addEventListener('scroll', function() {

  const navbar = document.querySelector('.navbar')

  if (window.scrollY > 50) {
    navbar.classList.add('shadow')
  } else {
    navbar.classList.remove('shadow')
  }
})
