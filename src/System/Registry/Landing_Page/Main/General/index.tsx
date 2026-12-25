export interface LandingPageMainRegistryInfo {
  tag: 'main';
  component: 'LandingMain';
  role: string;
  gridSections: string[];
}

export const LANDING_PAGE_MAIN_INFO: LandingPageMainRegistryInfo = {
  tag: 'main',
  component: 'LandingMain',
  role: 'main',
  gridSections: ['AdventuresGrid', 'SystemEthosSpecifications', 'PlatformDiagnostics']
};
