/** @type {import('stylelint').Config} */
const stylelintConfg = {
  extends: ['stylelint-config-recommended', 'stylelint-config-tailwindcss'],
  rules: {
    'selector-class-pattern': [
      '^[a-z][a-zA-Z0-9]+$',
      {
        message: 'Selector should be camel case',
        severity: 'error',
      },
    ],
    'at-rule-no-unknown': null,
  },
  defaultSeverity: 'warning',
};

export default stylelintConfg;
