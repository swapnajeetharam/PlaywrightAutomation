module.exports = {
    default: {
        requireModule: ['tsx/cjs'],
        require: ['features/step_definitions/**/*.ts'],
        format: ['progress', 'html:reports/cucumber-report.html'],
        publishQuiet: true,
    },
};
