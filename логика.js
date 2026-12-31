/**
 * Поведение входной страницы плаката:
 * лёгкий многослойный параллакс вырезной бумаги и отклик кликабельного логотипа.
 */
(() => {
  const плакат = document.getElementById('плакат');
  const вход = document.getElementById('вход');

  if (!плакат) {
    return;
  }

  const безДвижения = window.matchMedia('(prefers-reduced-motion: reduce)');

  /**
   * Плавно смещает раздельные вырезные слои вслед за указателем.
   */
  let кадрЗапрошен = false;
  let цельХ = 0;
  let цельУ = 0;

  const применитьСдвиг = () => {
    кадрЗапрошен = false;
    плакат.style.setProperty('--сдвиг-х', `${цельХ.toFixed(2)}px`);
    плакат.style.setProperty('--сдвиг-у', `${цельУ.toFixed(2)}px`);
  };

  const обработатьДвижение = (событие) => {
    if (безДвижения.matches) {
      return;
    }
    const доляХ = событие.clientX / window.innerWidth - 0.5;
    const доляУ = событие.clientY / window.innerHeight - 0.5;
    цельХ = доляХ * 18;
    цельУ = доляУ * 14;

    if (!кадрЗапрошен) {
      кадрЗапрошен = true;
      window.requestAnimationFrame(применитьСдвиг);
    }
  };

  const сброситьСдвиг = () => {
    цельХ = 0;
    цельУ = 0;
    if (!кадрЗапрошен) {
      кадрЗапрошен = true;
      window.requestAnimationFrame(применитьСдвиг);
    }
  };

  window.addEventListener('pointermove', обработатьДвижение, { passive: true });
  window.addEventListener('pointerleave', сброситьСдвиг, { passive: true });

  /**
   * Тактильный отклик нажатия на логотип входа (пока остаётся на входной странице).
   */
  if (вход) {
    вход.addEventListener('click', (событие) => {
      if (вход.getAttribute('href') === '#вход') {
        событие.preventDefault();
      }
      if (безДвижения.matches) {
        return;
      }
      вход.classList.remove('нажато');
      void вход.offsetWidth;
      вход.classList.add('нажато');
      window.setTimeout(() => вход.classList.remove('нажато'), 220);
    });
  }
})();
