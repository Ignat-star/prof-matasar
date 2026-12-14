(() => {
  const photos = {
    plate: 'assets/img/plate.jpg',
    clipboard: 'assets/img/clipboard.jpg',
    scale: 'assets/img/scale.jpg',
    lab: 'assets/img/lab.jpg',
    family: 'assets/img/family.jpg',
    heart: 'assets/img/heart.jpg',
  };

  document.querySelectorAll('[data-art]').forEach((el) => {
    const src = photos[el.dataset.art];
    if (!src) {
      return;
    }
    const img = document.createElement('img');
    img.className = 'art';
    img.src = src;
    img.alt = 'Тематична фотографічна ілюстрація';
    img.loading = 'lazy';
    img.decoding = 'async';
    el.replaceChildren(img);
  });

  function downloadText(filename, text) {
    const url = URL.createObjectURL(
      new Blob(['\ufeff', text], { type: 'text/plain;charset=utf-8' })
    );
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const questions = [
    [
      'Скільки основних прийомів їжі у вас зазвичай протягом дня?',
      'Три основні прийоми; за потреби перекуси',
      'Два або нерегулярні перекуси',
      'Один або хаотичне харчування',
    ],
    [
      'Як часто споживаєте овочі та зелень?',
      'Щодня',
      'Кілька разів на тиждень',
      'Рідко',
    ],
    [
      'Як часто у раціоні є джерела білка?',
      'У більшості основних прийомів',
      'Один раз на день',
      'Нерегулярно',
    ],
    [
      'Як часто споживаєте рибу?',
      'Приблизно двічі на тиждень',
      'Раз на тиждень або рідше',
      'Майже ніколи',
    ],
    [
      'Яким зерновим продуктам надаєте перевагу?',
      'Цільнозерновим',
      'Поєдную різні',
      'Переважно рафінованим',
    ],
    [
      'Чи достатньо рідини споживаєте?',
      'Зазвичай достатньо',
      'Не завжди',
      'Часто недостатньо',
    ],
    [
      'Як часто споживаєте солодкі напої та кондитерські вироби?',
      'Рідко',
      'Кілька разів на тиждень',
      'Щодня',
    ],
    ['Чи обмежуєте надмірне споживання солі?', 'Так', 'Частково', 'Ні'],
    ['Чи дотримуєтеся правил безпеки харчування?', 'Так', 'Частково', 'Рідко'],
    [
      'Чи турбують вас регулярно симптоми, які впливають на харчування або самопочуття?',
      'Ні',
      'Іноді',
      'Регулярно',
    ],
  ];

  const itemsContainer = document.querySelector('#items');
  if (itemsContainer) {
    const fragment = document.createDocumentFragment();
    questions.forEach((item, index) => {
      const fieldset = document.createElement('fieldset');
      const legend = document.createElement('legend');
      legend.textContent = `${index + 1}. ${item[0]}`;
      fieldset.appendChild(legend);

      item.slice(1).forEach((choiceText, choiceIndex) => {
        const label = document.createElement('label');
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = `q${index}`;
        input.value = String(2 - choiceIndex);
        input.required = true;
        label.append(input, ` ${choiceText}`);
        fieldset.appendChild(label);
      });

      fragment.appendChild(fieldset);
    });
    itemsContainer.replaceChildren(fragment);
  }

  let report = '';
  const resultBox = document.querySelector('#result');
  const questionsForm = document.querySelector('#questions');

  if (questionsForm && resultBox) {
    questionsForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(event.target);
      const score = [...data.values()].reduce((sum, val) => sum + Number(val), 0);
      const summary =
        score >= 16
          ? 'Відносно сприятлива картина харчових звичок.'
          : score >= 9
            ? 'Є звички, які варто переглянути.'
            : 'Доцільна поглиблена оцінка харчування.';

      report =
        `Результат: ${score}/20\n${summary}\n` +
        questions
          .map((item, idx) => `${item[0]} ${item[3 - Number(data.get(`q${idx}`))]}`)
          .join('\n');

      const heading = document.createElement('h3');
      heading.textContent = `${score} із 20 балів`;
      const paragraph = document.createElement('p');
      paragraph.textContent = summary;
      const saveBtn = document.createElement('button');
      saveBtn.type = 'button';
      saveBtn.textContent = 'Зберегти результат';
      saveBtn.addEventListener('click', () => downloadText('anketa.txt', report));

      resultBox.replaceChildren(heading, paragraph, saveBtn);
      resultBox.hidden = false;
    });

    questionsForm.addEventListener('reset', () => {
      resultBox.hidden = true;
      resultBox.replaceChildren();
      report = '';
    });
  }

  const meals = ['Сніданок', 'Обід', 'Вечеря', 'Перекуси', 'Напої'];
  const diaryContainer = document.querySelector('#diary');
  if (diaryContainer) {
    const fragment = document.createDocumentFragment();
    meals.forEach((meal) => {
      const label = document.createElement('label');
      label.textContent = meal;
      const textarea = document.createElement('textarea');
      textarea.placeholder = 'Продукт, страва, грами або мл';
      label.appendChild(textarea);
      fragment.appendChild(label);
    });
    diaryContainer.replaceChildren(fragment);
  }

  const saveDiaryBtn = document.querySelector('#save-diary');
  if (saveDiaryBtn) {
    saveDiaryBtn.addEventListener('click', () => {
      const textareas = document.querySelectorAll('#diary textarea');
      const content = meals
        .map((meal, index) => `${meal}: ${textareas[index]?.value ?? ''}`)
        .join('\n');
      downloadText('diary.txt', content);
    });
  }

  const requestForm = document.querySelector('#request');
  if (requestForm) {
    requestForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const body = [...new FormData(event.target)]
        .map(([key, value]) => `${key}: ${value}`)
        .join('\n');
      window.location.href =
        'mailto:matasar.it@gmail.com?subject=' +
        encodeURIComponent('Заявка на консультацію') +
        '&body=' +
        encodeURIComponent(body);
    });
  }

  const faq = [
    ['З чого починається робота та як записатися?', 'Заповніть анкету та залиште заявку.'],
    ['Чи замінює консультація візит до лікаря?', 'Ні.'],
    ['Чи потрібно здавати аналізи перед першою зустріччю?', 'Необхідність визначається індивідуально.'],
    ['Чи є жорсткі дієти, голодування або дорогі добавки?', 'Основою є повноцінний раціон.'],
    ['Чи можна працювати дистанційно?', 'Так, анкетування та обговорення раціону можуть відбуватися дистанційно.'],
    ['Скільки часу потрібно, щоб помітити зміни?', 'Залежить від вихідного стану та мети.'],
    ['Чи можна звернутися щодо харчування родини?', 'Так, з урахуванням індивідуальних потреб.'],
    ['Як швидко надходить відповідь?', '24–48 годин у робочі дні — запланований термін.'],
  ];

  const faqContainer = document.querySelector('#faq');
  if (faqContainer) {
    const fragment = document.createDocumentFragment();
    faq.forEach(([question, answer]) => {
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = question;
      const paragraph = document.createElement('p');
      paragraph.textContent = answer;
      details.append(summary, paragraph);
      fragment.appendChild(details);
    });
    faqContainer.replaceChildren(fragment);
  }

  const shareBtn = document.getElementById('share-site');
  const shareStatus = document.getElementById('share-status');
  if (shareBtn && shareStatus) {
    shareBtn.addEventListener('click', async () => {
      const url = window.location.href.split('#')[0];
      try {
        await navigator.clipboard.writeText(url);
        shareStatus.textContent = 'Посилання скопійовано.';
      } catch (err) {
        shareStatus.textContent = `Скопіюйте адресу вручну: ${url}`;
      }
    });
  }
})();
