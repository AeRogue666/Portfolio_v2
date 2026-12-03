---
title: "RGAA 5: What's really changing and how it affects your projects"
created_at: "2026-11-30"
description: France unveiled RGAA 5 on November 3, 2026, with publication scheduled for December 2026. Do we have to start all over? An in-depth look at the real technical and methodological changes, with concrete examples.
feed_summary: "Unveiled on November 3, 2026, ahead of its December release, France's updated accessibility standard (RGAA 5) is here; No need to rebuild everything from scratch-here is a practical breakdown of the technical updates, methodology shifts, and real-world code examples."
feed_title: "RGAA 5: Key changes and impact on your web projects"
accessible_name: rgaa 5, upcoming changes
locale: en
kind: article
image:
  alt: 
  sources:
    feed:
      mobile: /images/article/rgaa-5-changements/mobile.png
      desktop: /images/article/rgaa-5-changements/desktop.png
      tablet: /images/article/rgaa-5-changements/mobile.png
    detail:
      mobile: /images/article/rgaa-5-changements/mobile.png
      desktop: /images/article/rgaa-5-changements/desktop.png
      tablet: /images/article/rgaa-5-changements/mobile.png
previewUrl: /articles/rgaa-5-upcoming-changes
slug: rgaa-5-upcoming-changes
translationKey: "rgaa-5-changements"
pinned: false
tags:
    - rgaa
    - accessibility
    - wcag
    - a11y
    - Nuxt 4
    - Vue.js
---

## INTRODUCTION

On November 3, 2026, the Interministerial Directorate for Digital Affairs (DINUM) unveiled version 5 of the General Framework for Improving Accessibility (RGAA). Its official publication is expected in December 2026, prior to its entry into force by decree sometime in 2027. This major update finally brings the French framework in line with the latest European requirements, notably the EN 301 549 v4.1.1 standard and the WCAG 2.2 criteria.

In practical terms, what's changing for product teams, developers, and auditors? And most importantly, do we need to tear everything down and start over? Let's take stock.

::responsive-image
---
title: ""
desktop: "/images/article/rgaa-5-changements/desktop.png"
tablet: "/images/article/rgaa-5-changements/desktop.png"
mobile: "/images/article/rgaa-5-changements/desktop.png"

---
::

## The end of the average compliance rate: Why this is great news

Until now, the RGAA 4 audit checklists calculated two metrics: the overall rate (the only one legally binding) and the average rate (the average of the scores obtained page by page). In practice, many organizations highlighted this average rate in their accessibility highlighted this average rate in their accessibility statements or during executive committee meetings to soften a mixed assessment. RGAA 5 simply eliminates this indicator altogether. Here's why, based on the math.

### The statistical illusion of a purchase funnel

Let's take the concrete example of a simplified audit covering 10 criteria and 4 key pages in an e-commerce journey:

- Page 1 (Home): 10 out of 10 criteria met (100%)
- Page 2 (Cart): 10 out of 10 criteria met (100%)
- Page 3 (Shipping): 10 out of 10 criteria met (100%)
- Page 4 (Payment): 9 out of 10 criteria met (90%). The only criterion that failed is the "Pay" button, which is completely inaccessible via the keyboard.

To calculate the average compliance rate, we add up the scores for each page and divide by four: (100 + 100 + 100 + 90) / 4 = 97.5% compliance. On paper, the site appers to be exemplary.

In pratice, however, 100% of users navigating with a keyboard or screen reader get stuck at the final step and cannot complete their order. Reporting a 97.5% success rate for a service that is unusable makes no business sense.
The average rate had a major flaw: the more pages the audit sample contained, the more a single critical bug would get lost in the mix.

## Introducing the concept of blocking non-compliance

To replace this cosmetic indicator, RGAA 5 introduces a strict safeguard: blocking non-compliance. If a single error prevents a user from accessing essential information or completing an action (such as a menu that cannot be opened using the keyboard or an animation that cannot be paused), the site is automatically classified as "Accessibility: Non-compliant". This is true even if its overall compliance rate exceeds 50%.

## DO WE HAVE TO START FROM SCRATCH?

The short answer is no. if your website has already undergone a thorough compliance review under RGAA 4, you've already completed the vast majority of the work. The fundamentals of the semantic web, contrast requirements, keyboard navigation, and form structuring remain the same.

However, you can no longer rely on an overall score above 50% to demonstrate partial compliance if critiçcal user flows remain blocked. Your roadmap for 2027 will primarily consist of identifying and correcting these blocking issues as a priority, then auditing the new functional requirements incorporated into the standards.

## Other major developments to anticipate

Beyond the calculation method, RGAA 5 broadens its scope and thightens administrative oversight.

### A unified standard for the web, mobile, and office applications

The RGAA is no longer limited to websites. Version 5 is now divided into three distinct categories to cover the entire spectrum of digital services: websites, mobile apps, and office documents (PDFs, text files, etc.). The criteria remain the same where applicable, but each medium has its own technical tests and reference environment.

### 40 new criteria added and 1 criterion removed to align with current pratices

To incorporate WCAG 2.2 and the European standard, the framework adds 40 new criteria while simplifying and reorganizing the existing ones. Features that are very common but have been poorly addressed until now are officially included in the audit checklists: chat windows, CAPTCHAs, online editing tools, videoconferencing, telephony, biometric authentication, and accessibility settings and overlays. A cross-reference table between RGAA 4 and RGAA 5 will be published to help auditors navigate the changes.

| WCAG 2.2 Criterion | Level | What is specifically required |
| --- | --- | --- |
| 2.4.11 Unhidden focus | AA | The element that receives keyboard focus must not be completely hidden, for example by a cookie banner or a fixed header |
| 2.4.12 Extended unobscured focus | AAA (recommended best practice - not mandatory) | The element receiving keyboard focus must not be hidden at all (must be fully visible), for example by a cookie banner or a fixed header, and must remain visible within the viewport |
| 2.4.13 Focus appearance | AAA (recommended best practice - not mandatory) | The keyboard focus indicator must be large enough and have sufficient contrast to be easily visible. For example, do not use a dark focus indicator if the borders are dark. The indicator area must have a minimum CSS border width of 2 pixels and a contrast ratio of 3:1. |
| 2.5.7 Swipe gestures | AA | Any action performed by swiping (price slider, drag-and-drop sorting, map) must also be possible with a single click or tap |
| 2.5.8 Target size | AA | Clickable areas must measure at least 24 pixels by 24 pixels (CSS), or be sufficiently spaced apart |
| 3.2.6 Consistent help | A | When help is offered (phone, chat, contact page), it is located in the same place from page to page throughout the site |
| 3.3.7 Redundant data entry | A | Information already entered during the same process is pre-filled or suggested, rather than requested again |
| 3.3.8 Accessible authentication | AA | Logging in must not rely on a cognitive test, such as remembering a password, retyping characters, or solving a puzzle, without an alternative or assistance. Copy-and-paste and password managers must work |
| 3.3.9 Extended Accessible authentication | AAA (recommended best practice - not mandatory) | Logging in must not rely on a cognitive test, such as remembering a password, retyping characters, recognizing an image, videos, or sounds, or selecting an item (for example: "click on all the cars"). Copy-and-paste, autofill, or password managers must work. Alternatives that do not impose a cognitive burden must be offered, such as passkeys (WebAuthn), magic links via email, or login through an identity provider; or dedicated assistance must be provided, such as a built-in mechanism that helps the user complete the step without having to memorize or guess the content or response on their own. |

As for the criterion that was removed, it is 4.1.1 Parsing from WCAG 2.2, which was deemed obsolete because browsers and assistive technologies can now interpret imperfect code—something they were unable to do until now. It is not yet clear how RGAA 5 will handle its counterpart, criterion 8.2, which requires valid source code.

### Greater transparency for users

The accessibility statement is becoming clearer. It must now highlight contact information that allows users to report a problem, as well as explicitly list known issues pending resolution. In addition, the multi-year accessibility plan is moving away from an open-ended format to adopt a standardized model, requiring organizations to rigorously document their actions.

### Enhanced oversight for the public sector

Government agencies, local authorities, and public health institutions will no longer publish their accessibility statements directly on their own websites. They will be required to submit them through a dedicated government online service, which will generate a unique link to be included in the footer. This centralization will greatly facilitate the work of Arcom (the Regulatory Authority for Audiovisual and Digital Communication), which has been responsible since 2023 for monitoring compliance with legal obligations and is authorized to issue formal notices and impose financial penalties in the event of noncompliance.

## IN CONCLUSION

RGAA 5 marks the end of a purely accounting-based approach to accessibility. By eliminating the average rate and penalizing critical issues starting with the legal notice, the standard puts the actual user experience back at the center of the equation. For technical teams, this is an opportunity to prioritize fixes that have a real impact in practice rather than chasing after artificial percentages.

However, until the decree is published sometime in 2027, RGAA 4.1.2, which is already in place, remains the standard on which to base your audits and your code.
As a reminder, accessibility declarations made before the publication of RGAA 5 remain valid for 18 months, up to maximum of 3 years from their publication date.
This does not prevent companies anjd local governments from conducting their audits now, prioritizing correction to essential user flows (navigation, forms, login, ordering), and then verifying compliance with the new WCAG 2.2 criteria before scheduling a follow-up audit after the publication of RGAA 5, in order to update the declaration in accordance with the new standard.

Official sources for further reading (in French):
[DINUM's announcement on DesignGouv dated November 3, 2026](http://design.numerique.gouv.fr/articles/2026-11-03-rgaa5/)

[General Guidelines for Improving Accessibility](https://accessibilite.numerique.gouv.fr/)

[The European accessibility standard EN 301 549 has been updated - AccessibleEU](https://accessible-eu-centre.ec.europa.eu/content-corner/news/european-accessibility-standard-en-301-549-has-been-updated-2026-09-07_en)

PDF of the EN 301 549 standard (note for screen reader users):
[European Standard EN 301 549 v4.1.1](https://www.etsi.org/deliver/etsi_en/301500_301599/301549/04.01.01_60/en_301549v040101p.pdf)

> This article is formatted by Gemini based on the elements I provide (all verified and from known, reliable sources). I draft the basic structure, code, and content, and the AI helps me polish the presentation.
