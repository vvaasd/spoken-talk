/** @type {import('cz-git').UserConfig} */
const commitlintConfig = {
  extends: ['@commitlint/config-conventional'],
  prompt: {
    messages: {
      type: 'Выбери тип коммита:',
      scope:
        'Выбери область изменений (опционально, можно пропустить - Enter):',
      subject: 'Напиши короткое описание:\n',
    },

    skipQuestions: ['body', 'breaking', 'footerPrefix', 'footer'],

    types: [
      { value: 'feat', name: 'feat:     ✨ Добавление нового функционала' },
      { value: 'fix', name: 'fix:      🐛 Исправление бага' },
      {
        value: 'refactor',
        name: 'refactor: ♻️  Правки кода без изменения логики',
      },
      {
        value: 'chore',
        name: 'chore:    🎫 Настройка тулинга, пакетов, конфигов',
      },
      {
        value: 'style',
        name: 'style:    💄 Форматирование (Prettier, ESLint)',
      },
      {
        value: 'docs',
        name: 'docs:     📄 Документация',
      },
    ],
    useEmoji: true,
  },
};

export default commitlintConfig;
