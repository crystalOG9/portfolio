/**
 * Data Access Layer
 *
 * Provides a decoupled access interface for all portfolio data.
 */

import { portfolioConfig } from "@/config";
import type {
  PersonalInfo,
  NavItem,
  InkThemeOption,
  CapabilityGroup,
  ProcessStage,
  ProjectItem,
  LabExperimentMeta,
  EducationItem,
  ContactConfig,
  FeatureFlags,
} from "@/types";

export const getPersonalInfo = (): PersonalInfo => portfolioConfig.personal;
export const getNavigation = (): NavItem[] => portfolioConfig.navigation;
export const getInkThemes = (): InkThemeOption[] => portfolioConfig.inkThemes;
export const getCapabilities = (): CapabilityGroup[] => portfolioConfig.capabilities;
export const getProcess = (): ProcessStage[] => portfolioConfig.process;
export const getProjects = (): ProjectItem[] => portfolioConfig.projects;
export const getLabExperiments = (): LabExperimentMeta[] => portfolioConfig.lab;
export const getEducation = (): EducationItem[] => portfolioConfig.education;
export const getContactConfig = (): ContactConfig => portfolioConfig.contact;
export const getFeatureFlags = (): FeatureFlags => portfolioConfig.features;
