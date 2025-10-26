// src/types.ts

// --- Types ---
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

export type InputFieldProps = {
  label: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
  value?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  name?: string;
};

export type SelectFieldProps = {
  label: string;
  options: { value: string; label: string }[];
  required?: boolean;
  value?: string;
  onChange?: React.ChangeEventHandler<HTMLSelectElement>;
  name?: string;
};