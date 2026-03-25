/* global process */

import minimist from 'minimist';

export default async function plopConfig(
  /** @type {import('plop').NodePlopAPI} */
  plop
) {
  const argv = minimist(process.argv.slice(2));
  const pathFromCLI = argv.destinationpath;

  plop.setGenerator('component', {
    description: 'Генератор компонента',
    prompts: [
      {
        type: 'input',
        name: 'destinationpath',
        message: 'Путь до папки в которой будет компонент:',
        default: pathFromCLI,
        // * чтобы лишний раз не нажимать Enter при генерации можно раскоментировать (на некоторых версиях plop может выдавать ошибку)
        // when: () => !pathFromCLI,
      },
      {
        type: 'input',
        name: 'name',
        message: 'Название компонента (PascalCase):',
      },
    ],
    actions: (data) => {
      data.destinationpath = data.destinationpath || pathFromCLI;
      const componentFolderPath = '{{destinationpath}}/{{kebabCase name}}/';

      return [
        {
          type: 'add',
          path: componentFolderPath + '{{kebabCase name}}.tsx',
          templateFile: `plop-templates/component/component.template.hbs`,
        },
        {
          type: 'add',
          path: componentFolderPath + 'index.ts',
          templateFile: `plop-templates/component/index.template.hbs`,
        },
        {
          type: 'add',
          path: componentFolderPath + '{{kebabCase name}}.types.ts',
          templateFile: 'plop-templates/component/types.template.hbs',
        },
        // {
        //   type: 'add',
        //   path: componentFolderPath + '{{kebabCase name}}.module.css',
        //   templateFile: 'plop-templates/component/css.template.hbs',
        // },
      ];
    },
  });
}
