// src/types.ts

/**
 * Type definition for a Candidate object.
 */
export type Candidate = {
  id?: number;
  name?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  gender?: string;
  jobTitle?: string;
  fullAddress?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
  linkedinProfile?: string;
  xingProfile?: string;
  facebookProfile?: string;
  twitterProfile?: string;
  workHistory?: string;
  educationHistory?: string;
  skills?: string[] | string;
  owner?: string;
  stage?: string;
  hotlist?: boolean;
  ofrLimitStatus?: string;
  lastEmailSentOn?: string | null;
  lastCommunication?: string | null;
  lastLinkedInMsg?: string | null;
};