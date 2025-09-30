const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
    }
  });
});
observer.observe(document.querySelector('.aboutsh'));
observer.observe(document.querySelector('.abof'));

const observer1 = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in1');
    }
  });
});
observer1.observe(document.querySelector('.select'));
observer1.observe(document.querySelector('.selectc'));

const observer2 = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in2');
    }
  });
});
observer2.observe(document.querySelector('.radif'))

const observer3 = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in3');
    }
  });
});
observer3.observe(document.querySelector('.past'))

const observer4 = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in4');
    }
  });
});
observer3.observe(document.querySelector('.imgfortr'))