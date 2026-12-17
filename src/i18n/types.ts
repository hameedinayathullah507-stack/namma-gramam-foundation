export type Language = 'en' | 'ta';

export interface PillarContent {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  lead: string;
  points: string[];
  outcomeFocus: string;
  imageCaption: string;
}

export interface ApproachStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
  practiceNote: string;
}

export interface ParticipationTrack {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  suitableFor: string;
}

export interface TranslationSchema {
  meta: {
    siteName: string;
    tagline: string;
    identityPhrase: string;
    pageTitles: {
      home: string;
      about: string;
      work: string;
      getInvolved: string;
    };
  };
  nav: {
    skipToContent: string;
    home: string;
    about: string;
    work: string;
    getInvolved: string;
    cta: string;
    languageLabel: string;
    menuOpen: string;
    menuClose: string;
    logoAlt: string;
    tamilNoticeBadge: string;
    tamilNoticeText: string;
  };
  common: {
    exploreMore: string;
    learnMore: string;
    workWithUs: string;
    getInvolved: string;
    exploreOurWork: string;
    contactUs: string;
    pendingConfirmationBadge: string;
    privacyConsent: string;
    frontendNoticeTitle: string;
    frontendNoticeBody: string;
    openMailClient: string;
    resetForm: string;
  };
  home: {
    hero: {
      eyebrow: string;
      headlineLine1: string;
      headlineLine2: string;
      supporting: string;
      identityCaption: string;
      primaryCta: string;
      secondaryCta: string;
      imageAlt: string;
    };
    intro: {
      eyebrow: string;
      title: string;
      summary: string;
      highlights: string[];
      legalBadge: string;
      aboutLink: string;
    };
    pillars: {
      eyebrow: string;
      title: string;
      subtitle: string;
      viewAllCta: string;
      items: PillarContent[];
    };
    approach: {
      eyebrow: string;
      title: string;
      subtitle: string;
      interactiveHint: string;
      steps: ApproachStep[];
    };
    initiatives: {
      eyebrow: string;
      title: string;
      subtitle: string;
      viewWorkCta: string;
      nok: {
        badge: string;
        code: string;
        title: string;
        description: string;
        highlight: string;
      };
      nol: {
        badge: string;
        code: string;
        title: string;
        description: string;
        disclaimer: string;
      };
    };
    collaboration: {
      eyebrow: string;
      title: string;
      description: string;
      audiences: string[];
      cta: string;
      secondaryCta: string;
    };
  };
  about: {
    header: {
      eyebrow: string;
      title: string;
      lead: string;
    };
    overview: {
      eyebrow: string;
      title: string;
      paragraphs: string[];
      factsTitle: string;
      establishedLabel: string;
      establishedValue: string;
      scopeLabel: string;
      scopeValue: string;
      entityLabel: string;
      entityValue: string;
    };
    visionMission: {
      visionEyebrow: string;
      visionTitle: string;
      visionText: string;
      missionEyebrow: string;
      missionTitle: string;
      missionText: string;
    };
    guidingBelief: {
      eyebrow: string;
      quote: string;
      context: string;
    };
    legal: {
      eyebrow: string;
      title: string;
      subtitle: string;
      rows: { label: string; value: string; note?: string }[];
      taxNoteTitle: string;
      taxNoteBody: string;
    };
    governance: {
      eyebrow: string;
      title: string;
      description: string;
      placeholderBadge: string;
      placeholderTitle: string;
      placeholderBody: string;
      standardsBadge: string;
    };
  };
  work: {
    header: {
      eyebrow: string;
      title: string;
      lead: string;
    };
    jumpLabel: string;
    pillarsEyebrow: string;
    pillarsTitle: string;
    pillarsSubtitle: string;
    keyAreasLabel: string;
    approachSection: {
      eyebrow: string;
      title: string;
      subtitle: string;
      steps: ApproachStep[];
    };
    initiativesEyebrow: string;
    initiativesTitle: string;
    initiativesLead: string;
    statusLegend: {
      title: string;
      existingLabel: string;
      existingDesc: string;
      proposedLabel: string;
      proposedDesc: string;
    };
    nok: {
      badge: string;
      code: string;
      title: string;
      subtitle: string;
      description: string;
      focusPointsTitle: string;
      focusPoints: string[];
      archiveTitle: string;
      archivePlaceholder: string;
    };
    nol: {
      badge: string;
      code: string;
      title: string;
      subtitle: string;
      description: string;
      statusNoticeTitle: string;
      statusNoticeBody: string;
      envisionedTitle: string;
      envisionedPoints: string[];
    };
    transparency: {
      eyebrow: string;
      title: string;
      body: string;
      cta: string;
    };
  };
  getInvolved: {
    header: {
      eyebrow: string;
      title: string;
      lead: string;
    };
    opportunities: {
      eyebrow: string;
      title: string;
      subtitle: string;
      suitableLabel: string;
      tracks: ParticipationTrack[];
    };
    partnershipCta: {
      eyebrow: string;
      title: string;
      body: string;
      note: string;
      button: string;
    };
    form: {
      eyebrow: string;
      title: string;
      subtitle: string;
      fields: {
        name: string;
        namePlaceholder: string;
        email: string;
        emailPlaceholder: string;
        phone: string;
        phonePlaceholder: string;
        areaOfInterest: string;
        selectPlaceholder: string;
        skills: string;
        skillsPlaceholder: string;
        availability: string;
        availabilityPlaceholder: string;
        availabilityOptions: string[];
        motivation: string;
        motivationPlaceholder: string;
      };
      submit: string;
      submittedTitle: string;
      submittedBody: string;
      errors: {
        nameRequired: string;
        emailInvalid: string;
        interestRequired: string;
        motivationRequired: string;
        consentRequired: string;
      };
    };
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    categories: {
      title: string;
      hint: string;
      items: { id: string; label: string; description: string }[];
    };
    details: {
      emailTitle: string;
      emailValue: string;
      emailNote: string;
      copyEmail: string;
      copiedEmail: string;
      phoneTitle: string;
      phoneValue: string;
      phoneNote: string;
      officeTitle: string;
      officeStatus: string;
      officePlaceholder: string;
    };
    form: {
      title: string;
      subtitle: string;
      fields: {
        name: string;
        namePlaceholder: string;
        email: string;
        emailPlaceholder: string;
        organisation: string;
        organisationPlaceholder: string;
        enquiryType: string;
        selectPlaceholder: string;
        message: string;
        messagePlaceholder: string;
      };
      submit: string;
      submittedTitle: string;
      submittedBody: string;
      errors: {
        nameRequired: string;
        emailInvalid: string;
        enquiryRequired: string;
        messageRequired: string;
        consentRequired: string;
      };
    };
  };
  footer: {
    description: string;
    navHeading: string;
    contactLinkLabel: string;
    focusHeading: string;
    contactHeading: string;
    locationLabel: string;
    channelsNote: string;
    legalLine: string;
    taxStatusLine: string;
    copyright: string;
    privacyPolicy: string;
    privacyModal: {
      title: string;
      badge: string;
      paragraphs: string[];
      close: string;
    };
  };
}
