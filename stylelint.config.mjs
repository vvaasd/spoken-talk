/** @type {import('stylelint').Config} */
const stylelintConfg = {
  extends: ['stylelint-config-recommended', 'stylelint-config-tailwindcss'],
  rules: {
    'at-rule-no-unknown': null,
  },
  defaultSeverity: 'warning',
};

export default stylelintConfg;
