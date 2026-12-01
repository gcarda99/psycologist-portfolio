// Espone la palette del tema come custom property CSS per src/styles/contentPage.css.
export const contentPageTheme = (theme) => ({
    '--page-primary': theme.primary,
    '--page-primary-light': theme.primary400,
    '--page-primary-tint': `${theme.primary}14`,
    '--page-secondary': theme.secondary,
    '--page-text': theme.tertiary,
    '--page-text-muted': theme.tertiary80,
    '--page-border': theme.tertiary50
});
