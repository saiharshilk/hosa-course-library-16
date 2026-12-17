# Chapter 11: Security for Health Information

Source: https://archive.org/details/introduction-to-health-informatics-third-edition-ahima/page/n233/mode/2up

PDF pages: 259–294 (36). Text recovered by OCR (tesseract) because the PDF's own text layer is scrambled; expect recognition errors.

<!-- PDF page 259 -->

Chapter

1] :

Security for Health Information
By Leming Zhou, PhD

Learning Objectives

¢ Interpret the HIPAA Security Rule

« Apply security risk analysis activities

e Analyze HIPAA security risk safeguards

e Articulate the importance of confidentiality, integrity, and availability in regard to
the HIPAA Security Rule

¢ Relate HIPAA Security Rule penalties and enforcement process

e Explain how HITECH modifies the HIPAA Security Rule

¢ Summarize medical identity theft and its potential impacts

¢ Develop plans for disaster preparedness

<—_

Addressable implementation specifications
Administrative safeguards
Availability

Breach

Break the glass

Business continuity planning (BCP)
Business impact analysis

Civil penalties

Cold site

Confidentiality

Criminal penalties

Disaster recovery planning (DRP)

<!-- PDF page 260 -->

CHUlypuull
Health Information Technology for Economic and Clinical Health (HITECH) Act
Health Insurance Portability and Accountability Act (HIPAA)
HIPAA Enforcement Rule

Hot site

Implementation specifications

Integrity

Medical identity theft

Office for Civil Rights (OCR)

Physical safeguards

Recovery point objective (RPO)

Recovery time objective (RTO)

Red flags

Required implementation specifications

Risk

Sanctions policy

Security incident

Security risk analysis

Standards

Technical safeguards

Threat

Vulnerability

Warm site

The Health Insurance Portability and Accountability Act (HIPAA) of 1996 requires
that patient identifiable health information is protected and that protected health
information (PHI) is available as needed for the delivery of care. There are multiple
standards in HIPAA, such as the Privacy Rule. the Security Rule, Electronic Transactions
and Code Set Rule, and national identifier requirements for employers, providers, and
health plans (HIPAA 1996). Building on HIPAA. the Health Information Technology
for Economic and Clinical Health (HITECH) Act outlines breach notification
requirements and starts to lay the groundwork for additional protections as healthcare
continues to move toward an integrated health information exchange environment.

A breach is defined under the 2013 Final Rule as “the acquisition, access, use. or
disclosure of protected health information in a manner not permitted which compromises
the security or privacy of the protected health information” (45 CFR 164.402). From
March 2019 to March 2022. there were 1.035 breaches of electronic protected health
information (ePHI) documented in an investigation conducted by the Office for Civil
Rights (OCR) in the US Department of Health and Human Service (HHS). Each of these
breaches affected at least 500 individuals. The largest one affected more than 11.5 million
patients. The majority of these breachers were due to hacking or IT incidents (795 in
total, or 76.8 percent; see figure 11.1: OCR 2022a). Although some hacking is highly

sophisticated, most hacking could be prevented or mitigated if HIPAA covered entities
(CEs) and business associates (BAs) fully implemented HIPAA Security Rule
requirements to handle the most common types of attacks, such as phishing emails.
exploitation of known vulnerabilities, and weak authentication protocols (OCR 2022b).

<!-- PDF page 261 -->

Hacking/IT Incident

Unauthorized Access/Disclosure

Type of Breach
5
a

Theft

Improper Disposal

ti) 100 200 300 400 500 600 700 800
count

Figure 11.1. The type of breaches under investigation from 2019 to 2022
> Expand/collapse Extended Description

The Security Rule covers all ePHI created, received, maintained, or transmitted by an
organization (OCR 2010). The standards and implementation specifications of the
Security Rule provide a baseline for protecting ePHI. The Security Rule provides a
foundation for helping CEs and BAs ensure the confidentiality, integrity, and availability
of their ePHI.

This chapter introduces specific guidelines to assure compliance with the security
requirements for electronic health information. The enforcement of the guidelines is
covered, as well as guidelines for handling breaches if they occur. Consequently,
protection against medical identity theft and disasters are two considerations for a facility
to ensure that they will be able to have the correct information available in a timely
manner to support patient care.

Security Rule

In the Security Rule, the required standards include required and addressable
implementation specifications intended to provide CEs and BAs with flexible, scalable,
technology-neutral solutions and alternatives for complying with the standards.

Required implementation specifications must be implemented in conformance with
the regulation. The term addressable implementation specification does not imply that the
specification is optional. Addressable implementation specifications should be
implemented unless an organization determines that the specification is not reasonable or
appropriate for the specific organization. If this is the case, the organization must
document why it is not reasonable or appropriate and adopt an equivalent measure if it is
reasonable and appropriate to do so (45 CFR 164.306(d)(3)).

In addition to the extensive language in the Rule intended to secure ePHI, a security
incident is defined as “the attempted or successful unauthorized access, use, disclosure.
modification, or destruction of information or interference with system operations in an
information system™ (45 CFR 164.304). This definition is important as it serves as the
method by which to evaluate reported Security Rule violations.

The foundational basis of a CE’s and BA’s information security program rests on its
identification and management of potential risks to ePHI. The Security Rule outlines a

<!-- PDF page 262 -->

Oroad set Of reguiations Wat inciuce acministrative. tecniical. and physical sateguarcs
intended to ensure confidentiality, integrity, and availability of ePHI. Even in the best of
situations, risk can turn into reality. For this reason, the Security Enforcement Rule
outlines penalties and enforcement for violations of the rule.

Security Risk Analysis

The HIPAA Security Rule requires full evaluation of the methods, operational practices,
and policies used by the CE to secure ePHI (45 CFR 164.302-318). CEs’ and BAs®
obligations regarding risk analysis are outlined in 45 CFR 164.308(a)(1)(i1)(A). The
security risk analysis process provides CEs and BAs with the structural framework on
which to build their HIPAA security plan. CEs and BAs are required to conduct a security
risk analysis “to evaluate risks and vulnerabilities in their environment and to implement
reasonable and appropriate measures to protect against reasonably anticipated threats or
hazards to the security or integrity of the e-PHI” (OCR 2010).

The value of a risk analysis stems from its uniqueness to the specific organization in
which it is conducted. Every organization is different, and every risk analysis should
reflect the unique and complex interrelationships between a multitude of systems,
processes, and policies that, in combination, result in that specific organization’s HIPAA
security plan. For this very reason, the Security Rule is not prescriptive in requiring any
specific method or approach for conducting the risk assessment. The Risk Analysis Final
Guidance Document spells out some essential questions organizations should consider
during the risk analysis process (OCR 2010). These questions arise from the National
Institute of Standards and Technology (NIST) Special Publication (SP) 800-66 and
include the following:

¢ Have you identified the ePHI within your organization? This includes ePHI that you
create, receive, maintain, or transmit.

e What are the external sources of ePHI? For example, do vendors or consultants
create, receive, maintain. or transmit ePHI?

e What are the human, natural, and environmental threats to information systems that
contain ePHI? (NIST SP 800-66 2008)

The ultimate goal of the risk analysis process is to guide organizations in the decisions
made and actions taken to comply with the Security Rule’s standards and addressable or
required implementation specifications. Although necessary to put the risk analysis
discussion in context, the concepts of vulnerability, threats, and risks are not expressly
defined in the Security Rule. The Risk Analysis Guidance Document again refers to the
NIST SP 800-66 document to frame the risk analysis discussion.

Vulnerabilities

Vulnerability is defined as an inherent weakness or absence of a safeguard that could be
exploited by a threat (AHIMA 2017, 152). Vulnerabilities are grouped into either
technical or nontechnical categories. Technical vulnerabilities reflect inappropriate
information systems that potentially provide the means for assault, harm, or unauthorized
corruption. Examples of technical vulnerabilities can be software program errors in the
computer systems, computer hardware failure, and legacy computer systems without
necessary updates. Nontechnical vulnerabilities are demonstrated by such things as policy
and procedure weaknesses. Examples of nontechnical vulnerabilities are lack of regular
training in security and privacy, allowing many people to have privileged access to the
electronic health record (EHR) systems, and no proper procedures for patient information
release or employee termination.

<!-- PDF page 263 -->

KETS Can gain access [0 errii OY expiolling ANOWN VUilleTabilities. “4 KMOWT
vulnerability is a vulnerability whose existence is publicly known. NIST (2022) maintains
the National Vulnerability Database, which has an extensive list of known vulnerabilities
and their information. Typically, after a vulnerability is made publicly known, vendors
would create software patches or release a new version of the software system to mitigate
the vulnerability. If a CE or BA chooses not to install the patches or update their system,
however, the vulnerability would remain and a hacker can penetrate the CE’s or BA’s
network and gain access to ePHI.

Threats

A threat is the potential for exploitation of a vulnerability or potential danger to a
computer, network, or data (AHIMA 2017, 145). Threats are grouped into three
categories: natural, human, and environmental. Natural threats are often weather related
and include tornadoes, hurricanes. earthquakes, floods, and the like. Human threats are
broad in nature and can be intentional or unintentional. Access to information by
unauthorized individuals is a good example of a human threat because this can occur
through intentional actions of the user, or can result from an accidental key entry error
that exposes information to an unauthorized user. Environmental threats center on power
failure or chemical or other environmental agents with the potential to damage electronic
data. With the improvement of information technologies, especially the wide adoption of
the cloud-based services in healthcare, the impact from natural and environmental threats
is not as severe as it was in the past. but the human threats are still as serious as ever.

Risks

Risk is the probability of incurring injury or loss, the probable amount of loss foreseen by
an insurer in issuing a contract, or a formal insurance term denoting liability to
compensate individuals for injuries sustained in a healthcare facility (AHIMA 2017, 131).

Securing ePHI can be very costly and time consuming. It might not be possible to
eliminate all threats. so in those cases, organizations must determine the extent of effort
needed to reduce and mitigate the remaining risk. When there is a low probability of the
occurrence of a risk and the impact of the potential risk is low, the risk would then be
considered a low-level risk. Conversely, if the probability of the risk is high, along with a
high impact due to the risk, the risk would then be considered critical.

Risk Analysis Methods

The Security Rule intentionally leaves the methods for conducting the required risk
analysis to the discretion of the entity. Regardless of the methods selected for conducting
and documenting the risk analysis. the Security Rule does mandate several elements that
must be included in the analysis:

¢ Define scope of the risk analysis

¢ Identify means of data collection

© Identify and document potential threats and vulnerabilities
« Assess current security measures

¢ Determine the likelihood of threat occurrence

e Determine the potential impact of threat occurrence

© Determine the level of risk
e Finalize documentation
e Perform periodic review and updates to the risk assessment (45 CFR 164.308(a)(1))

<!-- PDF page 264 -->

Oven tiougen Ulese elements must be mciuded, ey are tO be Considered 4 2uice ane a
communication of the expectations. A healthcare facility should first consider its own
characteristics and environment before proceeding with a risk analysis. Once this self-
assessment has been completed, the healthcare facility can then determine the best way to
conduct a risk analysis specific to itself and its situation while maintaining compliance
with the mandated elements.

HIPAA Security Rule Safeguards

The Security Rule outlines a variety of safeguards necessary to ensure appropriate
management and protection of ePHI. Working in concert, administrative, physical, and
technical safeguards can produce the intended outcome of preserving the confidentiality,
integrity, and availability of ePHI. Although the intent and approach of each of these
forms of safeguards vary greatly from one another, each form of safeguard is necessary.

Administrative Safeguard Standards

Administrative safeguards are administrative actions, policies, and procedures to
manage the selection, development, implementation, and maintenance of security
measures to protect ePHI and manage the conduct of the CE’s or BA’s workforce in
relation to the protection of that information (45 CFR 164.304). The specific
administrative safeguard standards are discussed next.

Security Management Process Standard

The administrative safeguards comprise over half of all the safeguards included in the
Security Rule. Many believe the administrative safeguards are the most difficult to
address as they rely heavily on human involvement to ensure compliance with the
safeguards.

The first standard in the administrative safeguards section of the Security Rule is the
security management process, which is found at 45 CFR 164.308(a)(1). This broad
standard has four required implementation specifications that include the previously
discussed risk analysis, a required risk management element. a required sanctions policy,
and a required information systems activity review element. The risk management
implementation specification picks up where risk analysis left off and outlines how the
identified risks will be managed. Two critical factors in the risk management process
include communication of security processes and leadership involvement with risk
mitigation.

The sanctions policy must outline how cases of noncompliance will be addressed
within the organization, knowing that even with a strong risk management plan, the
potential for noncompliance (either intentional or nonintentional) still exists. Some of the
components of the sanctions policy are a discussion of the significance of noncompliance,
examples of noncompliance, and a sliding scale of discipline based on the severity of the
act of noncompliance.

The implementation specification requires CEs to “implement procedures to regularly
review records of information system activity, such as audit logs, access reports, and
security incident tracking reports’ (CMS 2007a). Today's information systems have the
ability to track and record a multitude of user activities. but unless specific measures are
enacted by the organization to review these tracking progeny, security violations could go
unnoticed. This implementation specification advises CEs to consider not only the
technical abilities of their systems to create audit logs and reports, but also to address the
nontechnical use of these tools through policy and procedures.

<!-- PDF page 265 -->

SOCUTILy Up }ICET

Assigned security responsibility is the second administrative safeguard standard detailed
in 45 CFR 164.308(a)(2). This standard requires CEs to “identify the security official who
is responsible for the development and implementation of the policies and procedures
required by this subpart [the Security Rule] for the entity” (45 CFR 164.308(a)(2)). CEs
must establish who in their organization is responsible for compliance with the Security
Rule requirements. This position is similar in scope and responsibility to that of the
privacy officer required by the HIPAA Privacy Rule. CEs may (but are not required to)
appoint the same individual to fill the role of both the privacy and the security officer.

Workforce Security Standard

Workforce security is the third administrative safeguard standard and has three associated
addressable implementation specifications (45 CFR 164.308(a)(3)). This standard
requires the organization to ensure that those with a legitimate need to access information
are able to do so, at the same time ensuring that those workforce members who do not
have a legitimate need for that information are prevented from gaining access.

e The first implementation specification for this standard is authorization and
supervision, which speaks to the unique needs of an organization based on size,
function, and structure. and spells out how each organization must determine each
workforce member's level of access.

¢ The second implementation specification, workforce clearance procedures, states that
CEs must “implement procedures to determine that the access of a workforce
member to electronic protected health information is appropriate’ (45 CFR
164.308(a)(3)).

e The third implementation specification in this section is termination procedures,
which challenges CEs to implement appropriate methods to ensure workforce
members’ access privileges are removed when they terminate employment (willingly
or unwillingly).

This implementation specification also outlines the need to ensure changes in employee
scope and function be addressed by policy and procedures that facilitate timely revisions
to access level as indicated by position changes.

The workforce of an organization poses a particular risk in regard to security due to the
ability of employees to access PHI and the innate nature of people's desire to know.
Organizations address this risk with new employee orientation, policies and procedures,
employee handbooks. continuing education, and monitoring and follow-up. Although all
of these are carried out in healthcare organizations, there continue to be instances of
violations of the Security Rule.

The types of data breaches listed here are just a few examples of the kinds of breaches
that are commonly made by employees working in a healthcare facility.

« An employee might have inappropriately accessed thousands of patients’ health
records as determined by an internal audit. There was no indication that the
information was disclosed to a third party or used for malicious purposes, such as
identity theft. The employee was terminated per hospital policy.

¢ Patient information was taken by a former employee when leaving employment from
the facility. The affected patients were notified.

e A health system employee accessed patient records inconsistent with her job
functions, using the information to file claims with other employees’ health insurance
companies. Affected individuals were notified and the employee was terminated.

<!-- PDF page 266 -->

* rourteen employees Of 4 Clinic inappropriately accesseG a Weil-KNOWN patient s
records. All employees were investigated to determine their role and level of
participation in accessing the information and all were disciplined, with some
terminated from employment.

« Avendor’s employee accessed patient information unrelated to his job duties.

¢ A hospital employee was found to have hospital documents with patient information
in his home. The employee used the patient information to apply for credit cards.

These information breaches represent a few of the many ways that members of the
healthcare workforce are a leading cause of PHI breaches. These workers have access to
the EHR systems to meet the obligations of their job but that does not give them the right
to access information on all patients and certainly not to use the PHI for personal gain.
The workforce security safeguard is a crucial component for achieving compliance with
the Security Rule.

Information Access Management Standard
The fourth administrative safeguard standard is the information access management
standard (45 CFR 164.308(a)(4)). This standard works in tandem with 45 CFR 164.308(a)
(3) to uphold the basic security tenet of restricting access to only those who need it to
perform their jobs. However, this standard specifically calls out a required
implementation specification for isolating healthcare clearinghouse functions to ensure
that clearinghouses that are part of a larger organization have their own policies and
procedures to segregate ePHI access from unauthorized access by the larger organization.
Two addressable implementation specifications for access authorization and access
establishment and modification are also included in the information access management
standard. In terms of access authorization, the previous workforce security standards
established workforce member rights to access information; the access authorization
implementation specification addresses the policies and procedures for granting access to
ePHI. Parallels are also drawn between the workforce security implementation
specifications and the authorization, and access establishment and modification
implementation specification. This implementation specification is, “Implement policies
and procedures that, based upon the entity's access authorization policies, establish,
document, review, and modify a user’s right of access to a workstation, transaction,
program, or process” (45 CFR 164.308(a)(4)).

Security Awareness and Training Standard
The fifth administrative safeguard standard requires CEs to “implement a security
awareness and training program for all members of its workforce (including
management)” (45 CFR 164.308(a)(5)). Four addressable implementation specifications
support this standard and provide ample flexibility for CEs to meet both the intent and
spirit of this standard. This standard requires all existing workforce members to receive
security training and periodic retraining as indicated by changing conditions and training
for new staff. All training must be documented. For instance, the security training can be
offered online. but the training system must have a user authentication mechanism so that
the system can be certain that the person who receives the training is the same as the one
being claimed. Quizzes can be offered at the end of the training to evaluate the
knowledge of the trainees. Once staff members have successfully completed the training.
a certificate of completion can be generated and stored in their account and a central
database for future reference if needed.

Security reminders, protection from malicious software (malware), login monitoring,
and password management are the four addressable implementation specifications. Each
of these addressable implementation specifications has a single requirement (if reasonable

<!-- PDF page 267 -->

ance appropriate for ine Vf), OUT The Vf may choose from many options tO meet tie
requirement. For instance, in the security reminder implementation specification, the
requirement mandates the CE to implement periodic security updates. The organization
can use print, electronic, or face-to-face reminders as the method to achieve this mandate.
Security awareness and training specific to a workforce member's role in protecting the
CE’s information assets from potential damage resulting from malicious software is
addressable. Monitoring system logins is used to help detect and prevent unauthorized
access to information and includes such techniques as locking out users who enter their
login name incorrectly more than once. In the password protection implementation
specification, CEs must have appropriate policies and procedures in place to create,
change. and safeguard passwords.

Security Incident Procedures Standard

The security incident procedures standard states that CEs must “implement policies and
procedures to address security incidents’ (45 CFR 164.308(a)(6)). The numerous
preceding standards are all foundational supports that enable the achievement of this
standard. Response and reporting is the single required implementation specification that
states CEs must “identify and respond to suspected or known security incidents: mitigate,
to the extent practicable. harmful effects of security incidents that are known to the
covered entity; and document security incidents and their outcomes” (45 CFR 164.308(a)
(6)). Examples of security incidents include such things as lost or stolen passwords,
information system virus attacks, and theft of electronic media storage devices.

Contingency Plan Standard

The contingency plan standard is central to being able to ensure availability of data. This
standard requires CEs to “establish (and implement as needed) policies and procedures
for responding to an emergency or other occurrence (for example, fire. vandalism, system
failure, and natural disaster) that damages systems that contain electronic protected health
information” (45 CFR 164.308(a)(7)).

This standard is supported by three required and two addressable implementation
specifications. The required data backup plan implementation specification requires CEs
to “establish and implement procedures to create and maintain retrievable exact copies of
electronic protected health information” (45 CFR 164.308 (a)(7)). To meet this
implementation specification, organizations have to document what data needs to be
backed up. and must understand the sources of all of those data. The disaster recovery
plan implementation specification is also required and mandates CEs to “establish (and
implement as needed) procedures to restore any loss of data” (45 CFR 164.308 (a)(7)).
For the development of such a plan, a facility must determine the potential means of loss
for their specific facility and location. Fire. water, and system destruction losses might be
common among most organizations but loss due to tornadoes and hurricanes would be
more specific to the geographic area. The required emergency mode operation plan
implementation specification demands that CEs “establish (and implement as needed)
procedures to enable continuation of critical business processes for protection of the
security of electronic protected health information while operating in emergency mode”
(45 CFR 164.308(a)(7)). The critical business processes must be identified as a first step
before the procedures can be developed.

Testing and revisions procedures are the first of the two addressable implementation
specifications in this section. Where this implementation specification is reasonable and
appropriate for a CE, it must “implement procedures for periodic testing and revision of
contingency plans” (45 CFR 164.308(a)(7)). This implementation specification applies to
data backup plans, disaster recovery plans, and emergency mode operations. Many
factors could influence the frequency and comprehensiveness of the testing and revisions

<!-- PDF page 268 -->

procecures. 9ome OF these factors ifciuce the Offanizations size. aS Well as tie
availability of financial and human resources. Application and data criticality analysis is
the second addressable implementation specification falling under this standard. When
this implementation specification is deemed reasonable and appropriate for the specific
CE, then it must “assess the relative criticality of specific applications and data in support
of other contingency plan components” (45 CFR 164.308(a)(7)). In essence, this
specification compels organizations to truly understand the value of their systems and to
balance recovery and management efforts to the criticality level of each system in the
organization. Procedures must also be in place for assessing the systems as new ones are
added or any other changes are made in the normal operations of the systems.

Evaluation Standard

The eighth standard of the administrative safeguards is referred to as the “evaluation™
standard (45 CFR 164.308(a)(8)). This standard is singular in requirement and has no
supporting implementation specifications. It requires CEs to

perform a periodic technical and nontechnical evaluation, based initially upon the
standards implemented under this rule and subsequently, in response to
environmental or operations changes affecting the security of electronic protected
health information, that establishes the extent to which an entity's security policies
and procedures meet the requirements of this subpart of the Security Rule. (45
CFR 164.308(a)(8))

The constant advances in technology and the growing use of new technologies are just
two reasons demonstrating the need for this standard. An ongoing evaluation process is
most likely to meet the spirit of this regulation, but the complexity of integrated health
information technology often limits such an approach. The evaluation standard recognizes
the limitations organizations may face in using an ongoing evaluation tool and supports
alternative approaches provided they meet the intent of this standard.

Business Associate Contracts and Other Arrangements Standard

45 CFR 164.308(b)(1) is the final standard in the administrative safeguards section of the
Security Rule: it addresses Business Associates, and it specifically discusses business
associate contracts and other arrangements standards. By definition, a BA is. according to
the HIPAA Privacy Rule, (1) an individual (or group) who is not a member of a CE’s
workforce but who helps the CE in the performance of various functions involving the
use or disclosure of individually identifiable health information, or (2) a person or
organization other than a member of a CE’s workforce that performs functions or
activities on behalf of or affecting a CE that involve the use or disclosure of individually
identifiable health information (AHIMA 2017).

In January 2013, a final omnibus rule went into effect to provide greater protections for
patient information than were in the original HIPAA of 1996 (OCR 2016a). The changes
were, in part, to address items from the American Recovery and Reinvestment Act
(ARRA) of 2009 and the Genetic Information Nondiscrimination Act (GINA) of 2008.
One of the four final rules was to “make business associates of covered entities directly
liable for compliance with certain of the HIPAA Privacy and Security Rules’
requirements’ (OCR 2016a). The final rule modified BAs to include health information
organizations (HIO). e-prescribing gateways. and other persons who facilitate data
transmissions, as well as vendors of personal health records.

Specific items that were addressed included that BAs must

¢ Follow the Security Rule for ePHI.

<!-- PDF page 269 -->

© fave Ousifess associate agreements (OAS) Wilh Ulem suoconitactors, Who must
also follow the security rule for ePHI. CEs do not have BAAs with these
subcontractors.

© Obtain authorization prior to marketing (AHIMA 2013).

There is much implied under the first item regarding following the Security Rule. This
means that the BAs must follow all of the requirements of the rule just as the CEs do.
They will need to have their security procedures in place, assess them, have BAAs with
their subcontractors, and report breaches or potential breaches of information, to name a
few of their new responsibilities.

Check Your Understanding 11.1

Answer the following questions.
1. An inherent weakness or absence of a safeguard that could be exploited by a threat is
a
a. Security incident
b. Breach
c. Vulnerability
d. Threat
2. The Security Rule safeguards are to address:
a. All ePHI
b. All patient records, paper and electronic
c. The records being exchanged electronically
d. Workforce working with patient records
3. Which one of the following is an administrative safeguard action?
a. Facility access control
b. Documentation retention guidelines
c. Maintenance record
d. Media reuse
4. The data backup plan requires that organizations
a. Know what data needs to be backed up and sources of those data
b. Create nightly data backup procedures
c. Use off-site storage
d. Act in accordance with the contingency plan
5. Which of the following is not a requirement of risk analysis?
a. A full evaluation of the methods
b. A full evaluation of the operational practices
c. A full evaluation of the policies
d. A full evaluation of the standard process
Indicate whether each of the following is true or false.
6. The Security Rule specifies the methods for conducting the required risk analysis.
7.The required implementation specification for the security incident procedures
standard is response and reporting.
8. Addressable implementation specifications are optional for the facility to implement.

9. In a security risk analysis, the entity does not have to be concerned with the external
sources of ePHI.

<!-- PDF page 270 -->

Physical sareguaras otandaaras

The Security Rule defines physical safeguards as “physical measures. policies, and
procedures to protect a covered entity’s electronic information systems and related
buildings and equipment, from natural and environmental hazards. and unauthorized
intrusion’ (CMS 2007b). These standards are far reaching. as they require CEs to
consider all physical access to the organization’s ePHI. Like the administrative safeguards
standards. the physical safeguards standards also have addressable and required
implementation specifications. Where a CE deems an implementation specification to be
reasonable and appropriate for their organization, they must then fulfill the addressable or
required specifications.

Facility Access Control Standard

The facility access control standard requires CEs to “Implement policies and procedures
to limit physical access to its electronic information systems and the facility or facilities
in which they are housed, while ensuring that properly authorized access is allowed” (45
CFR 164.310(a)(1)). Important to this discussion is an understanding of what the term
“facility” means. For the purposes of the Security Rule, the definition of facility is “the
physical premises and the interior and exterior of a building” (45 CFR 164.310(a)(1)).
The four addressable implementation specifications for this section of the rule are
contingency operations, security plan, access control and validation procedures, and
maintenance records.

The contingency operation addressable implementation specification requires CEs to
“establish (and implement as needed) procedures that allow facility access in support of
restoration of lost data under the disaster recovery plan and emergency mode operations
plan in the event of an emergency” (45 CFR 164.310(a)(1)). Contingency operations are
complex and will vary from organization to organization, with the intent being that CEs
have the flexibility to determine the best approach for their given situation.

The facility security plan is the second addressable implementation specification under
this standard. The intent of this implementation specification is that the facility security
plan is to document the use of access controls. The CE is required to “implement policies
and procedures to safeguard the facility and the equipment therein from unauthorized
physical access, tampering. and theft’ (45 CFR 164.310(a)(1)). To meet this
implementation specification, organizations should consider methods such as lock-and-
key controls, security tagging equipment. using video cameras for surveillance.
monitoring identification badges, and the use of human workforce to perform facility
security checks.

The third addressable implementation specification associated with this standard is
access controls and validation procedures. This specification indicates that CEs must
“implement procedures to control and validate a person’s access to facilities based on
their role or function, including visitor control, and control of access to software
programs for testing or revision” (45 CFR 164.310(a)(1)). The characteristics of the CE
(for example, size) could influence some of the decisions made regarding this
specification. For example, in large facilities, badge access might be visually confirmed
for every workforce member every day. In smaller organizations where the staff is small,
identification badge access confirmation might not be a daily activity because.
presumably, everyone knows the workforce members by face. In addition to workforce
members, CEs must evaluate practices to control and limit visitor access to information.
For instance, the computer screens used by healthcare providers (such as nurses and
doctors) in a hospital are placed so that they face off the hallway. This implementation
specification requires CEs to document the rationale for how they reach their security
decisions.

<!-- PDF page 271 -->

Vidintenance recores are Mie final implementation specitication if Wis section. ifs
specification states that CEs must “implement policies and procedures to document
repairs and modifications to the physical components of a facility which are related to
security (for example. hardware, walls, doors and locks)” (45 CFR 164.310(a)(1)). Again,
environmental (facility size, location, and so on) factors can influence how an
organization makes its decisions for this specification. Manual logs might be appropriate
in some cases and more sophisticated controls might be appropriate in other cases.

Workstation Use Standard
The workstation use standard functions without additional implementation specifications.
To meet this standard, the CE must

Implement policies and procedures that specify the proper functions to be
performed, the manner in which those functions are to be performed. and the
physical attributes of the surroundings of a specific workstation or class of
workstation that can access electronic protected health information. (45 CFR
164.310(b))

An important note is that this standard applies not only to workstations located
physically in the facility. It applies at a much broader level to workforce members using
workstations off-site to complete their work activities. At a minimum, any safeguards that
are required in the office must also be required off-site. An example of this kind of
safeguard are timeouts or logouts that break the system connection if the workstation
remains idle for a specified period of time, for instance, 10 minutes.

Workstation Security Standard

The workstation security standard requires CEs to “implement physical safeguards for all
workstations that access electronic protected health information, to restrict access to
authorized users” (45 CFR 164.310(c)). This standard differs from the previous
workstation use standard that addresses policies and procedures for how workstations
should be used and protected. The workstation security standard addresses how
workstations are to be physically protected from unauthorized access.

Device and Media Controls Standard

The device and media controls standard states that CEs are to “implement policies and
procedures that govern the receipt and removal of hardware and electronic media that
contain electronic protected health information, into and out of a facility, and the
movement of these items within the facility” (45 CFR 164.310(d)(1)). Here electronic
media are defined as “electronic storage material on which data is or may be recorded
electronically, including, for example, devices in computers (hard drives) and any
removable/transportable digital memory medium, such as magnetic tape or disk, optical
disk, or digital memory card or transmission media used to exchange information already
in electronic storage media” (45 CFR 160.103).

A major consideration for organizations trying to meet this standard is the need to
understand what all their information resources are and where they all lie. This often
leads to the need for establishing an effective systems inventory method. Not only do
organizations need to document their existing and new systems, they must also track
movement of components of each system as well as track system and system component
obsolescence and replacement. Two addressable and two required implementation
specifications support this standard. The two addressable specifications are accountability
and data backup and storage. The required specifications are disposal and media reuse.

The required disposal implementation specification states that CEs must “implement
policies and procedures to address the final disposition of electronic protected health

<!-- PDF page 272 -->

iormation, ana or the marGware or eciectronic media On which if 1s stored (tl) Urn
164.310(d)(2)). There are multiple methods that can be used to make ePHI unusable or
unreadable. The Security Rule specifically mentions degaussing as one of those methods,
but stops short of requiring degaussing as the preferred method for rendering data
unreadable or unusable when a CE wishes to dispose of electronic media that contains
ePHI.

The required media reuse implementation specification states that CEs must
“implement procedures for removal of electronic protected health information from
electronic media before the media are made available for re-use” (45 CFR 164.310(d)(2)).
This implementation specification is applicable to both internal and external reuse of
media scenarios and requires organizations to develop policies and procedures to address
media reuse.

The addressable accountability implementation specification states that the CE must
“maintain a record of the movements of hardware and electronic media and any person
responsible therefore” (45 CFR 164.310(d)(2)). This implementation specification
presents a growing challenge in many healthcare organizations where mobile technology
is increasing in use, increasing in cost, increasing in data storage, and decreasing in size.
The decreasing size factor creates an increased risk due to the opportunity for
concealment and theft. The flipside to this discussion is the value it offers in terms of user
convenience. Like so many concepts addressed by HIPAA, organizations must devise
methods to ensure an appropriate balance of protection and access or use. This
addressable implementation specification speaks again to the need for inventorying and
tracking of electronic media.

Data backup and storage is the final addressable implementation specification for this
standard. Under this implementation specification, the CE must “create a retrievable,
exact copy of electronic protected health information, when needed, before movement of
equipment” (45 CFR 164.310(d)(2)). This implementation specification parallels the data
backup plan for the contingency plan standard in the administrative safeguards section of
the rule. As such, both components of the rule are often fulfilled with a combined policy
and procedure that meets the requirements of both sections.

Technical Safeguards Standards

As technological advances occur, they often bring with them new security challenges.
The conundrum of duality of interests again presents itself here. Advancing technology
leads to great opportunity, but at the same time increases organizational risk. Balancing
these two facets to capitalize on the benefits and reduce the risks is often at the center of
both the HIPAA Privacy and Security Rules. Therefore, there are technical safeguards in
the Security Rule.

The Security Rule defines technical safeguards as “the technology and the policy and
procedures for its use that protect electronic protected health information and control
access to it’ (45 CFR 164.304). In keeping with the flexibility. scalability, and
technological neutrality concepts of meeting the Security Rule requirements, CEs must
determine which security measures and technologies are reasonable and appropriate for
implementation in its organization (CMS 2007c).

Access Control Standard

The access control standard directs CEs to “implement technical policies and procedures
for electronic information systems that maintain electronic protected health information
to allow access only to those persons or software programs that have been granted access
rights as specified in §164.308(a)(4) [information access management]” (45 CFR 164.312

<!-- PDF page 273 -->

(a)\i)). VT importance mere is te concept tat access controls should be appropriate for
the role and function of the workforce member. Two required and two addressable
implementation specifications are included in this standard.

The required unique user identification implementation specification states that CEs
must “assign a unique name and/or number for identifying and tracking user identity” (45
CFR 164.312(a)(1)). Unique identification methods allow for the user’s actions to be
monitored and serve as the method of enforcing accountability of user actions.

The second required implementation specification is referred to as the emergency
access procedure. This specification states that CEs must “establish (and implement as
needed) procedures for obtaining necessary electronic protected health information
during an emergency” (45 CFR 164.312(a)(1)). This description, at face value, conveys
the importance of ensuring availability of information as needed to perform one’s role in
emergency situations. From a technology standpoint. many systems have a “break the
glass” method that allows users to access data that they may not otherwise be allowed to
access. The users are alerted in advance that their actions are being monitored, giving
them an opportunity to halt their actions, if inappropriate.

Automatic logout is the first addressable implementation specification, which states
that CEs must “implement electronic procedures that terminate an electronic session after
a predetermined time of inactivity” (45 CFR 164.312(a)(1)). This concept is probably not
foreign to readers, as it is commonly used in many types of information systems,
healthcare and otherwise.

Encryption and decryption constitute the final addressable implementation
specification. Where this implementation specification is a reasonable and appropriate
safeguard for a CE, the CE must “implement a mechanism to encrypt and decrypt
electronic protected health information” (45 CFR 164.312(a)(1)). Encryption is a
technical method that reduces access and viewing of ePHI by unauthorized users. It is
defined as “the use of an algorithmic process to transform data into a form in which there
is a low probability of assigning meaning without use of a confidential process or key”
(45 CFR 164.304). To perform encryption, one needs to have three items: the data to be
encrypted, the chosen encryption algorithm, and an encryption key corresponding to the
encryption algorithm. After the data are encrypted, the meaning of the message is not
obvious without decryption, which is the reverse process of encryption. There are
different encryption algorithms using different keys. Their protection strength, or the
difficulty (in terms of time and efforts) in figuring out the meaning of the message
without knowing the key for decryption, are different. The Security Rule does not have
specific requirements about encryption algorithms, but in practice, strong encryption
algorithms (for example, Advanced Encryption Standard, or AES, with a 256-bit key) are
typically used in health information systems to protect ePHI.

Audit Control Standard

The audit control standard is singular in focus and requires CEs to “implement hardware.
software, and/or procedural mechanisms that record and examine activity in information
systems that contain or use electronic protected health information” (45 CFR 164.312(b)).
This standard recognizes that. regardless of the controls put into place to prevent
unauthorized access, there must be a way to track and record user activities in the system.
Such tracking can be used to monitor intentional and unintentional actions taken by users
to access ePHI.

Integrity Standard
The integrity standard is supported by one addressable implementation specification. The
integrity standard states that CEs must “implement policies and procedures to protect

<!-- PDF page 274 -->

erectromic protected Nealin intormation from improper diteration of Gestruction (st Urn
164.312(c)(1)). This standard is intended to ensure data integrity, which is defined as the
extent to which healthcare data are complete, accurate, consistent, and timely: it is a
security principle that keeps information from being modified or otherwise corrupted
either maliciously or accidentally. Ultimately, data integrity supports high-quality
healthcare, and the effect of compromised data integrity can be significant. For these
reasons, organizations must take steps to ensure data are not improperly altered or
destroyed. The addressable implementation specification mechanisms to authenticate
ePHI requires CEs to “implement electronic mechanisms to corroborate that electronic
protected health information has not been altered or destroyed in an unauthorized
manner’ (45 CFR 164.312(c)(1)).

Person or Entity Authentication Standard

The person or entity authentication standard requires CEs to “implement procedures to
verify that a person or entity seeking access to electronic protected health information is
the one claimed” (45 CFR 164.312(d)). Simply put, this standard seeks to ensure that
organizations put methods in place to verify that users are who they claim they are.
Passwords, passphrases, smart cards, tokens, and biometrics (for example. fingerprints)
are some of the many methods used in healthcare settings to confirm user identity. To
strengthen authentication, in recent years, multifactor authentication has been widely
adopted in healthcare. For instance, after the username and password are entered, the user
is required to enter a one-time passcode generated on a mobile device. such as a
smartphone.

Transmission Security Standard

The transmission security standard recognizes the potential risk involved with data in
transit and requires CEs to “implement technical security measures to guard against
unauthorized access to electronic protected health information that is being transmitted
over an electronic communications network” (45 CFR 164.312(e)(1)). Two addressable
implementation specifications are associated with this standard.

The integrity controls implementation specification directs CEs to “implement security
measures to ensure that electronically transmitted electronic protected health information
is not improperly modified without detection until disposed of* (45 CFR 164.312(e)(1)).
Specifically covered in this implementation specification is the assurance that ePHI is not
improperly modified during transmission. To detect whether ePHI has been modified
during the transmission, one approach is to use a hash function, which would generate
different hash values if two data files have one single-bit difference.

The encryption addressable implementation specification states that CEs must
“implement a mechanism to encrypt electronic protected health information whenever
deemed appropriate” (45 CFR 164.312(e)(1)). Encryption converts the original message
into an encoded or unreadable message. When decrypted, the message retums to its
original state and can be read by the recipient. If a sender uses one algorithm (for
example AES) to perform encryption, the receiver must use the corresponding decryption
algorithm (AES) and the correct key to perform the desired decryption. In some
encryption/decryption algorithms. the same key is used by both processes. In some
algorithms, the encryption and decryption keys are different.

To meet the requirements for transmission security, transmitted ePHI that has been
inappropriately altered is detected and destroyed, and ePHI is encrypted where necessary.
The following are a few examples of how ePHI can be inappropriately made available to
unauthorized individuals:

<!-- PDF page 275 -->

* sm unericryptec portal Nard crive containing patient information Was stolen fom a
hospital.

e A hospital employee created an unencrypted, not password-protected patient list on
the employee's personal laptop to help with her job of cataloguing records.

¢ Information was compromised for 8,800 members of a health plan when an email
including PHI was inadvertently sent to an incorrect email address. The PHI was not
encrypted.

The potential for breaches with transmission of PHI are wide and varied. In addition to
the technical requirements to protect against this kind of breach, policies, procedures, and
employee education are very important.

Confidentiality, Integrity, and Availability

The HIPAA Security Rule seeks to uphold confidentiality. integrity, and availability of 2:

data. The previously discussed administrative. physical, and technical safeguards also
require and recommend methods to ensure confidentiality. integrity, and availability of
data.

Confidentiality

Confidentiality is “a legal and ethical concept that establishes the healthcare provider's
responsibility for protecting health records and other personal and private information
from unauthorized use or disclosure” (AHIMA 2017, 34). In the context of the Security
Rule. confidentiality means that ePHI is accessible only by authorized people and
processes. Encryption is the typical way to protect the confidentiality of ePHI.

Integrity

Maintaining data integrity is central to the Security Rule. Under the Rule. integrity
means that ePHI is not altered or destroyed in an unauthorized manner. With continuing
advancements in technology and electronic data management come additional legal
obligations for ensuring data integrity. In addition to Security Rule requirements,
concepts such as e-discovery that implore organizations to establish and follow methods
to ensure integrity are becoming commonplace in healthcare organizations.

Availability

Equally as important as protecting ePHI from unauthorized users is the concept of
ensuring that it can be accessed as needed by authorized users. Availability refers to “the
property that data or information is accessible and useable upon demand by an authorized
person” (CFR 45 164.304). That is, patient information must be available for treatment
and other vital uses. Encompassed in the concept of availability are many of the
previously discussed safeguards, such as the data backup and storage specification. The
wide adoption of cloud-based services can improve ePHI availability as well.

Penalties and Enforcement

Penalties and enforcement were addressed in the original HIPAA bill but have changed
over time. The determination of penalties is complex depending on the kind of violation:
whether it was an inadvertent release of information, neglectful, or done knowingly:
whether it was a primary or subsequent violation; and whether there was negligence in
correcting known policies and procedures that led to violations. The history of the
enforcement is complex due to the numerous changes of the agencies responsible:

<!-- PDF page 276 -->

however, the cupiication of enors has been recogsnized ane responsivity stteamuinec as
a result.

The Office for Civil Rights

The Office for Civil Rights (OCR) is currently the enforcement agency for the HIPAA
Privacy and Security Rule. Since April 14, 2003, the Privacy Rule has been enforced by
the OCR. The Security Rule was enforced by the Centers for Medicare and Medicaid
Services (CMS) from its effective date of April 20. 2005. through July 26, 2009. Since
that time, the Security Rule has been enforced by the OCR as well. The OCR must
investigate all reported violations and appropriately initiate investigations for cause in
absence of a reported violation.

Civil Penalties

The Privacy and Security Rules both outline various penalties for violations. Civil
penalties are generally fines or money damages used to sanction violators. The Final
Rule for HIPAA modified civil penalty enforcement language in both the Privacy and
Security Rules by outlining a tiered structure of enforcement guidelines. The tiered
method specifies a minimum to maximum penalty range based on the specific category of
violation.

The four main categories of civil violations escalate in nature and start at the bottom
rung with violations where the individual did not know (or through reasonable diligence
would not have known) that he or she violated HIPAA, and range to the fourth and final
category. which is reserved for those who violate HIPAA through willful neglect and do
not correct the violation pattern. The civil monetary penalties prior to February 18, 2009,
were restricted penalties of not more than $100 per violation, or not in excess of $25,000
for identical violations during a calendar year. The amount of civil monetary penalties has
been adjusted multiple times since February 18, 2009. From 2022, HIPAA violations are
subject to penalties of up to $60,226 per violation and up to $1,806,757 per calendar year
for multiple violations of the same HIPAA provision. If one organization has violations of
multiple HIPAA provisions occurring over multiple years. the penalties can be much
higher than $1.8 million (HHS 2021).

Criminal Penalties

If the OCR reviews a complaint and determines that it qualifies as a criminal violation,
the case is referred to the Department of Justice (DOJ). In 2005, the DOJ clarified that
criminal violation enforcement is applicable to both individuals and CEs. When criminal
penalties are appropriate, the OCR works in conjunction with the DOJ to pursue possible
violators. Criminal penalties can include imprisonment of 1 to 10 years, a fine, or both,
plus possible restitution of monies received. When the breach of PHI is found to be a
HIPAA violation, the criminal violations vary by cause beginning with (1) reasonable
cause or possibly being unaware of the violation, and continuing with (2) acquiring PHI
by false pretenses, and (3) obtaining the PHI for personal gain or malicious intent, which
has the most severe penalties (45 CFR 160.404).

Enforcement Activities to Date

The HIPAA Enforcement Rule is found at 45 CFR 160, subparts C, D, and E. This rule
spells out the authority of the OCR as previously described. The complaint process is
fully outlined on the OCR website and presents the process from initial complaint
through referral. investigation, and resolution. After investigation, resolutions range from
the OCR finding no violation to obtaining corrective action to the issuance of formal
findings of violation. In addition, reported violations could be found unenforceable due to

<!-- PDF page 277 -->

technical issues SUCn a5 NOt filing the Complaint Witiin tie required time trame., tile entity
not being considered a CE, or the incident as described not violating the rules.

In 2020, there were 26.530 complaints filed with the OCR. Among those complaints. a
large portion of them (19,826; 74.7 percent) were resolved after intake and review. OCR
closed these cases without further investigation. This might happen, for example, when
the breached data do not have ePHI included, or the entity that violated the HIPAA rules
is not a CE or BA. For 5.091 complaints, OCR provided technical assistance to the CE.
BA, and complainant through early intervention by OCR investigators. There was no
further investigation on these complaints, either. The remaining 1,613 complaints were
investigated. Of those. in 661 cases it was determined that no violation occurred. OCR
provided post-investigational technical assistance to 80 entities, and required 872 entities
to make changes according to HIPAA regulations. The situation in recent years was
similar to that in 2020 (HHS 2020).

The following case study is an example of an issue with the HIPAA Privacy and
Security Rules. The outcome of this case was a resolution agreement, a contract between
HHS and the covered entity outlining obligations to be met, such as the development of
policies and procedures or required staff training. plus the required reporting to HHS for a
specified period of time.

Case Study: HIPAA Privacy and Security

Rule Violation

In violation of the HIPAA Privacy and Security Rules, two entities within a
healthcare system, home health services and hospice services, had several
instances over about a seven-month period where backup tapes, optical
disks, and laptops were left unattended and eventually lost or stolen. All of
the devices contained unencrypted ePHI on more than 386,000 patients. The
healthcare organization responded to state notification laws and to the HHS
with more than 30 complaints submitted as a result. Working together, OCR
and CMS focused the investigation on the organization's failure to implement
policies and procedures to safeguard this information. The HHS entered into
a resolution agreement with the organization to settle the violation. It was
agreed that the CE would pay a $100,000 resolution amount (due to
cooperation, this resolution amount was in lieu of a civil monetary penalty
that could have been much more) and implement a robust corrective action
plan. This plan included revising policies and procedures for physical and
technical safeguards (encryption), governing off-site transport and storage of
the electronic media that contained PHI, training workforce on the
safeguards, conducting routine audits and site visits of facilities within the
organization, and submitting the required compliance reports to HHS for
three years.

This case is an example of a situation where a resolution agreement is
suitable. In the majority of compliance issues investigated, there is one
facility with one type of breach involved and one major corrective action
imposed. In this case there were two different entities with several different
types of data storage devices involved. There were several different
corrective actions including a payment to be made and a comprehensive
corrective action plan with numerous items to be accomplished over a period
of time. The required compliance reports assured compliance and

<!-- PDF page 278 -->

GULCUUTIGUIILY.

Breach Notification

In January 2013, the Final Rule on breach notifications went into effect. The Final Rule is
based on the original HIPAA rules and supplants an interim final rule published in 2009.
It fulfills provisions of the HITECH Act and strengthens privacy and security protection
of PHI. The Final Rule increased patients’ privacy protections, provides patients with new
rights regarding their health information, and increases the ability for enforcement of the
law to protect PHI (OCR 2013).

The rule requires CEs and BAs to report breaches of “unsecured protected health
information. Unsecured protected health information is protected health information that
has not been rendered unusable, unreadable. or indecipherable to unauthorized
individuals through the use of a technology or methodology” (ARRA 2009). Protecting
health information from unauthorized use is accomplished by using methods that will
make it unusable, unreadable, or indecipherable (HHS 2016). NIST has issued a series of
special publications that address encryption of data at rest and in motion as well as
destruction of both electronic and nonelectronic media. These special publications are
numbered in the 800 series and can be located on the NIST website (NIST 2016).

Reporting requirements for breach mandate notification to the individual whose
information was breached, and in the case of breaches of more than 500 individuals”
information, to the media and the Secretary of HHS. There are three exceptions:

e The first exception is applicable when a workforce member unintentionally acquires,
uses, or discloses PHI while acting under the authority of a CE or BA.

e The second exception is applicable when an authorized workforce member
inadvertently discloses PHI to another authorized workforce member within the same
CE or BA setting.

e The final exception is applicable when the CE or BA who made an inadvertent
disclosure has reason to believe that the recipient of the PHI would not have been
able to retain the information. For example. if the provider called a patient with a
common name to discuss laboratory results, they might dial the wrong phone
number. Although they might discuss “John Smith’s™ lab results, as long as no hard-
copy results were sent to the wrong patient, it is reasonable to believe that the wrong
John Smith could not keep the information.

Risk Assessment

CEs and BAs must have procedures in place to conduct a risk analysis. This is done to
assess the potential risks and areas of vulnerability to the security of the PHI just as is
required for the privacy aspect of HIPAA. It is important to identify and correct those
things that might threaten the confidentiality, integrity, and availability of the information.
Failure to conduct such an audit could be detrimental in the event of an audit or
investigation of a complaint.

Check Your Understanding 11.2

Answer the following questions.
1. Asystems inventory does not include
a. Existing and new systems
b. Movement of components of each system

<!-- PDF page 279 -->

c. iTacking system ane system component obsolescence
d. Training records for employees to be able to use the systems
2. The technology and the policies and procedures for its use that protect electronic
protected health information and control access to it are
a. Administrative safeguards
b. Technical safeguards
c. Physical safeguards
d. Integrity controls
3. The integrity standard protects
a. From unauthorized access
b. From unauthorized use
c. From improper transmission of data
d. From improper alteration or destruction
4. Which of the following is not a resolution to HIPAA violations?
a. No violation found
b. Obtaining corrective action
c. Issuance of formal findings of violation
d. No investigation required
Indicate whether each of the following is true or false.
5. When encrypted information is decrypted, it is in a different format than the original
state.

6. Maintaining access to ePHI is less important than the protection of ePHI.

7. The difference between the levels of civil penalties has to do with whether the CE
knew or should have known that a violation occurred.

Medical Identity Theft and Red Flag Rules

Health information serves many functions, the most important of which is patient care.
However, health information serves many other functions. The legal considerations for
health information extend beyond privacy, security, and the legal EHR. The legal
considerations now include the responsibility of providers to protect against medical
identity theft, consider legal liability related to medical malpractice in light of EHR use,
and incorporate disaster planning and preparedness. The first two issues are relatively
new and the third requires new and different ways of thinking, but they are vitally
important in the evolving world of health information technology and EHRs. This section
discusses the challenges and recommendations for addressing each of these.

Medical Identity Theft

Medical identity theft occurs when personal information (such as name, Social Security
number, or Medicare number) is taken without the patient's knowledge to obtain medical
care, buy drugs, or submit fake billings to Medicare in the name of the patient. Medical
identity theft can disrupt a person’s life, damage credit rating, and waste and
inappropriately use taxpayer dollars. The damage can also alter treatment or even be life
threatening to a victim of identity theft if the wrong information subsequently ends up in
the patient's health records (HHS. Health IT 2015).

There are implications for the patient when health records are accessed and modified,
credit accounts are created. and credit scores are accessed and changed. There are also
consequences for the third-party payers related to their payment for services, drugs. and
equipment. There are costs that the facility or provider must bear associated with follow-

<!-- PDF page 280 -->

Up fo Tesolve Claims and receive the appropriate payment. ine patient heaith information
must also be rectified so there will be complete and correct information on each patient
for continuity of care and to alleviate issues in releasing PHI when information on the
wrong person is combined with that of the patient.

Instances that would not be considered identify theft are where health information on
the wrong patient was inadvertently put in the incorrect record. When the financial
information on a patient is used to purchase nonmedical items and services, this is not
considered medical identity theft. The key factors for a situation to be medical identity
theft are that a form of a patient’s identification is taken without the patient’s knowledge
and the identification is then used to obtain some sort of medical services.

In addition to the financial implications of medical identity theft, the theft carries the
very real possibility that the incorrect information could be used in the delivery of patient
care, putting patients at risk. This can occur if critical medical conditions, procedures,
medications, allergies, and other information are either omitted from the record or
wrongfully included. This would occur, for example, when a medical report of the
perpetrator is filed in the health record of a patient and the report indicates the blood type
to be different than that of the victim of the identity theft. This might not be noticed for
some time, if ever, because the erroneous report would have the patient’s name and other
identifying information filed among reports with the same identifying information.
Unfortunately, victims of identity theft could find themselves unable to access their
records because some providers will refuse to release the records containing another
patient's information—even if the other patient broke the law.

Red Flag Rules

In response to increasing identity theft, often used for financial gain. the Federal Trade
Commission (FTC), Department of the Treasury, Federal Reserve System, Federal
Deposit Insurance Corporation, and the National Credit Union Administration
simultaneously issued regulations known as the Red Flag Rules in November 2007 (King
and Williams 2008). These rules require creditor and financial institutions to implement
an Identity Theft Prevention Program (King and Williams 2008). The portion of these
tules that apply to healthcare organizations are contained in 16 CFR 681, under the
enforcement authority of the FTC (Springer 2009). The red flags that are addressed in the
tules are the potential patterns, practices, or specific activities indicating the possibility of
identity theft (FTC 2013). Examples of red flags include inconsistencies in documents
(driver's license and insurance card), documents that appear to be altered, and not having
more than one form of ID (insurance card but no other form of ID).

First, healthcare organizations must understand whether they are subject to the Red
Flag Rules. Healthcare providers may be subject to the Red Flag Rules if they (1) meet
the definition of creditor under the Fair Credit Reporting Act; or (2) use consumer credit
reports, subjecting them to the Address Discrepancy Rule (Springer 2009). A healthcare
creditor would include any organization that allows for payment on medical services
provided to a patient after those services were provided or over a period of installment
payments (King and Williams 2008). This includes most healthcare organizations,
especially hospitals. Fortunately, the Red Flag Rules include guidelines to assist in the
development of an identity theft prevention program:

1. Identify Covered Accounts: Most patient accounts and billing records qualify as
covered accounts because they contain information sufficient to enable identity theft
if lost or stolen.

2. Identify Relevant Red Flags: A red flag is a pattern or practice of specific activity
that indicates the possible existence of identity theft. Red flags can include alerts,

<!-- PDF page 281 -->

notifications, Or Ofer Warnings MWlat might be received from consumer report
agencies or other service providers: suspicious documents such as identification
cards or other documents that are inconsistent or appear to be falsified: other
suspicious information such as odd changes of address; or other unusual use of or
other suspicious activity related to a given account.

3. Detect Red Flags: Organizations must develop reasonable approaches for detecting
potential red flags. This requires that organizations determine what information and
documentation will be required of patients. Many now require both an insurance card
and a photo identification card such as a driver’s license. Additionally, organizations
must establish policies and procedures. This is quite important because liability
increases if the workforce either cannot or does not follow the policies and
procedures. Thus, the policies and procedures should support the detection of red
flags in a feasible way.

4. Respond to Red Flags: An adequate response to red flags includes prevention and
mitigation via monitoring covered accounts, contacting patients or consumers if
needed, changing passwords and security codes, handling accounts carefully, or
notifying law enforcement. These responses will, of necessity, be context-dependent
and often require judgment on the part of the healthcare organizations. For example,
what will the organization do if the patient cannot produce all the identification
required or the identification presented has discrepancies?

5. Oversee the Program: As with all operations, the identity theft prevention program
falls under the purview of the board of directors, trustees, or the designated member
of management.

6. Train Employees: The workforce, especially those responsible for creating.
maintaining, and administering patient accounts, must be trained in all aspects of
identity theft prevention.

7. Oversee Service Provider Arrangements: The healthcare organization must take steps
to ensure that any service providers granted access to covered accounts carry out the
identity theft prevention program.

8. Approve the Identity Theft Prevention Program: The board of directors or
appropriate committee must review and approve the identity theft prevention
program.

9. Provide Reports and Periodic Updates to the Identity Theft Prevention Program: A
written report on the status of the program, service provider arrangements, any
significant incidents, and recommendations for any needed changes should be
included in the annual report. (King and Williams 2008)

Organizations that have already implemented the Red Flag Rules report finding
increases in attempted and successful identity theft (Keith 2010). Unfortunately, they
report that it is difficult to detect red flags at the time identity theft is being perpetrated,
although they do try. Some have implemented special designations in their registration
pathways so that all employees can identify records of victims. perpetrators, or those with
suspicious activity. Yet, most medical identity theft is still detected when the bill is issued
(Keith 2010).

Operational Recommendations

The obligations of health informatics (HI) and HIM professionals related to medical
identity theft fall into three general areas. The first is to urge and educate consumers to
adopt preventive measures such as these:

<!-- PDF page 282 -->

The second area is establishing organizational methods to prevent and detect medical
identity theft. Some of these methods include the following.

The third medical identity theft area where HIM professionals have an obligation to
assist is related to the data in the patient record: this is particularly important. The steps
an HIM professional can help with include the following:

OxeTcising Caution When shating persona: ane health information With providers
Monitoring the Explanation of Benefits (EOB) they receive from insurance
companies

Maintaining copies of healthcare records

Monitoring credit reports and history documents for unexpected medical charges or
liens

Protecting all health insurance and financial information (AHIMA e-HIM Work
Group on Medical Identity Theft 2008).

Conducting and acting on an information security risk analysis on an annual basis
Ensuring background checks are performed for employees and BAs when hiring.
especially for work in high-risk areas

Establishing patient identification verification processes that are compliant with the

HIPAA Security Rule, but are also feasible for high-throughput areas with significant
time demands

Minimizing the use of Social Security numbers for identification, suppressing them
when possible and. when not, displaying only the last four or six digits of the
numbers

Implementing policies and procedures that safeguard the privacy and security of
individually identifiable health information, in compliance with applicable HIPAA
and other federal and state regulations

Creating an alerting and identity theft response plan if any suspicious activity is
discovered

Implementing ongoing staff training programs to ensure all employees with access to
identifiable patient information can assist in preventing identity theft (AHIMA e-
HIM Work Group on Medical Identity Theft 2008).

Drafting policies and procedures to ensure victims of medical identity theft are not
denied access to their patient records

Establishing mechanisms to correct inaccurate information in patient records, which
includes assisting victims in identifying those who might possess inaccurate records
by providing a full accounting of disclosures

Staying abreast of medical identity theft—related legislation and regulations
Providing victims of medical identity theft with a checklist of actions and resources.
These are some examples of action items included in the checklist:

Review credit reports. correct them, and place a Fraud Alert on them.

For stolen passports, contact the US Department of State.

Request an accounting of disclosures of medical records.

Review health records to assure that information has been corrected prior to
seeking healthcare (AHIMA e-HIM Work Group on Medical Identity Theft
2008).

oo 0 0

<!-- PDF page 283 -->

-Viecdical identity Uleit and financial: identity theit Cause signilicant prodiems for
consumers, insurers, and providers at a minimum. It is important that all possible steps be
taken to both prevent medical identity theft and mitigate or minimize the effects of
medical identity theft once it occurs.

Disaster Preparedness

Hurricanes, tornadoes, flooding, earthquakes, and man-made disasters such as terrorist
attacks and mass shootings cannot, unfortunately, be ignored by HI and information
professionals. HI and HIM professionals have two very important roles related to disaster
preparedness: (1) ensure the protection of the organization’s information assets, and (2)
ensure the information functions will continue in the event of a natural or man-made
disaster affecting the entire organization. These two roles can be separated because the
first can occur without the second, but they are related. The first role of protecting the
information assets needs to be done in all situations, including those that might not
technically be termed a disaster, such as attacks by hackers or technical system failure
due to network or software malfunctions. Because this role focuses largely on protecting
the information assets. it is largely under the purview of the HIM and IT departments.
The second role crosses all departments and functions in the organization and, although
HIM and IT are expected to meet the organizational needs, it is extremely collaborative in
nature.

Protecting Information Assets

Protection of organizational information assets is a part of the HIPAA Security Rule.
Although the technical requirements of the Security Rule seem fairly straightforward, the
information security team must prepare thoroughly, thinking outside of the box,
envisioning worst-case scenarios or trying to imagine how a technically savvy person
could do harm to the organization via the different installed information systems. NIST
has published guides to help organizations, including the federal government. prepare
contingency plans for information systems operations. NIST Special Publication 800-34
Rev. 1, “Contingency Planning Guide for Federal Information Systems,” gives guidance
and provides multiple templates for developing disaster plans for information services.
NIST Special Publication 800-30. Rev. 1, “Guide for Conducting Risk Assessments.” can
also help with information asset protection planning. These and additional NIST guidance
can be found at http://csre.nist.gow/publications. Several examples of risks follow to
illustrate the possibilities.

Significant risks to information systems that might put the organization at risk include
hackers attacking computers that control medical equipment and facilities that are on
networks with weak security, or significant downtime due to a massive system failure.
For example, the heating. ventilation, and air conditioning system for a medical center
had been set up to be accessed remotely by an outside company that managed the system
(Gupta 2011). Hackers attempted to use this poorly secured computer to gain access to
other systems. After investigation by law enforcement, it was discovered that the system
had been attacked previously more than 10 times (Gupta 2011). In that same vein, another
healthcare system experienced a worst-case scenario when the geographic area where
their data system was located suffered a massive loss of power (Conn 2012). Because it
was not where the organization itself was located, operations in the organization needed
to continue unimpeded. Unfortunately, the backup generators only worked for a short
time (Conn 2012).

IT and HIM personnel must prepare for these and other potential threats to their
systems with the initial step of a business impact analysis (BIA). Here a BIA is one

<!-- PDF page 284 -->

metioc for evaluating ane prioritizing tie risks tO Meip make Cecisions [O Dest adaress tie
risks. Concepts important to a BIA are the recovery point objective (RPO) and the
recovery time objective (RTO; Ranajee 2012). The RPO represents the length of time
that you can operate without a particular application. The RTO is the maximum amount
of time tolerable for data loss and capture (Ranajee 2012). The goal of the BIA is to
identify any gaps in the current recovery capability and to develop a strategy for meeting
the identified RTO and RPO. The following steps should be taken and the following
questions should be asked:

1. Identify the minimal resources required to maintain business operations. What are
essential operations and what is required to keep them running? What might be out of
sight downstream that needs to be considered?

2. Determine the business recovery objectives and assumptions. How much downtime
and loss of data can each department sustain? How are the data received and
processed by each department?

3. Establish the order of priority for restoration of business functions. What are the key
patient care departments? What are the IT applications that support these critical
operations?

4. Estimate the operational, financial, and reputational impact due to loss of data.
Although IT and HIM can provide data and information regarding these impacts, it is
more appropriate for executives with input from the board of directors or trustees to
make the final estimations and decisions (Ranajee 2012). Table 11.1 illustrates a
matrix for conducting a BIA. This tool is used to identify the risk level and prioritize
the potential threats identified.

Table 11.1. Information security threat analysis quadrant

Low risk to operations | High risk to operations

Low probability of occurring | Green Orange

High probability of occurring | Yellow Red

The colors used are similar to what is used in a heat map to show temperatures
geographically. with red representing the hottest, then orange, yellow, and green
representing the coolest. Items that fall into the red or orange quadrants should be
handled first. Those that fall into the yellow and green quadrants should still be addressed
but are a lower priority.

Once the BIA and prioritization have been accomplished, many decisions remain to be
made, such as the type and location of backup data facilities. There are usually three
different types of facilities:

1. A hot site is for critical applications and operations, which can be online within
hours. This option is the most expensive.

2.A warm site provides basic infrastructure, but takes time. possibly a week. to
activate. Obviously, this is less expensive.

3. At a cold site, equipment must be brought in. but the site is powered and secure.

This type of facility is much less expensive, but could take up to a month to
operationalize (Ranajee 2012).

Requirements such as HIPAA security regulations, BAAs, and so forth continue to
pertain. Additionally, the backup data center should be located in a low-risk geographic
location (that is, not in an earthquake or hurricane zone), and should have multiple layers

<!-- PDF page 285 -->

Of physical security such 4s Olomelrics, Mantraps. Video momtoring, ane so on, expansion
capabilities: and an established history of uptime and redundancy (Ranajee 2012).

Protecting the various patient care and other critical systems, some of which might not
have been considered (such as HVAC systems). is the first step to health information
disaster preparedness. These systems can be attacked or compromised in situations that
do not necessarily include natural or man-made larger disasters and must be planned for
accordingly.

In recent years, cloud-based information services and mobile devices have been widely
used in healthcare facilities. These facilities do not need to maintain their own servers and
the associated network systems. The information is always available as long as there is
power and internet access, as the cloud-based services, by their nature, are distributed in
multiple geographical locations, which are unlikely to be affected by the same disaster at
the same time. On the other hand, cloud-based services also have their own drawbacks.
For instance, because the data are distributed in multiple places, the availability of the
data is very good, but these multiple places involve different countries, making the
enforcement of HIPAA Privacy and Security Rules highly problematic.

Continuity of Information Services

Keeping operations going during an external disaster, whether an act of nature or man-
made crisis, is required. Although disasters often result in some type of gap in services, a
significant failure to plan could be considered negligence in certain circumstances. This
section offers recommendations for organization-wide information services disaster
recovery planning (DRP). For the purposes of this book, DRP for organizational
information services is focused on the recovery from physical disasters, including some
elements usually included as a part of business continuity planning (BCP). BCP
includes the recovery and use of the technology as in DRP, as well as the ability of the
organization to continue the processes required for ongoing business operations.
Sometimes BCP requires operational procedures in the absence of IT.

Overview of Disaster Planning

Disaster planning can occur at many different levels. especially in a healthcare
organization. It can occur for the entire organization, but departments can also plan for
disaster, as can the entire community, which could be dependent on that healthcare
organization. In conjunction with many different levels of planning. the components of
preparedness, planning. response, and recovery are involved in disaster planning.

One of the strategies learned after major disasters in the United States is that the
workplace should help its workforce with their individual disaster planning. Given that
the disaster plan for any organization often rests with the workforce, the organization
might want to ensure that its “essential” personnel have a personal disaster plan in place.
For example, in an earthquake zone, do the different family members know how they are
supposed to communicate if an earthquake occurs? In a hurricane or flood zone have
employees thought through when, where, and how their families would evacuate? If
power is lost, does the employee have a generator or a backup plan? One study reported
that persons who feel their family might be at risk would be less likely to report to work
(Beaton et al. 2008).

Naturally, healthcare organizations must have a disaster plan; however, within the
organization the plans may exist at different levels. Unfortunately, even the best planning
does not make hospitals immune from significant problems. Following Hurricane Sandy
in 2012, challenges were reported with infrastructure failures related to electricity and
communication and with community collaboration over resources to include fuel,
transportation, hospitals beds. and public shelters (HHS Office of Inspector General

<!-- PDF page 286 -->

<Vil). Likewise, -viercy fiospitai im Joplin, iviissourl, Was unpreparec for te tota
destruction of its facility during a 2011 tornado (Braun 2012). The bottom line from an
organizational perspective on planning is that it is almost impossible to truly envision the
worst case unless it is total destruction. Therefore, planning must be comprehensive and
cannot presume continued electricity, operating generators, or other “niceties.”
Community-level planning at the town, city, county, state, or national level relies
heavily on the quality of the planning done at the lower levels, especially for hospitals
and healthcare organizations. It is imperative that those doing the planning and carrying
out the plan remember that the nature of disasters is dynamic and in flux, requiring
constant adjustment and, ultimately, learning from previous disasters (Beaton et al. 2008).

Considerations for Disaster Planning

This section explores the different components of disaster planning, especially related to
information system and information process continuity. The four generally accepted
components are planning (or mitigation or prevention), preparedness, response, and
recovery (Smith and Macdonald 2006; Beaton et al. 2008: Reynolds and Tamanaha 2010:
Gibson et al. 2012). The first two components must be accomplished prior to the disaster,
with the third constituting the response to the disaster, and the fourth including an
analysis of how well the organization performed during the disaster. Each is examined in
turn.

Planning

Sometimes called planning. mitigation, or prevention, the first step in the process is to
involve all stakeholders so that understanding, agreement, and consensus can be reached
regarding the goals for the disaster plan under development (Beaton et al. 2008). In the
hospital this would include the executives, but also the frontline workers and key
representatives from all business units or functional areas. A good place to start is with
the goal of the disaster plan. The BIA is an excellent tool for understanding what is
needed to achieve the goals. For example, continuing full operations with admissions still
being accepted is quite a different goal than the orderly shutdown of operations. Neither
is better or worse than the other, but will be dependent on the mission or business focus
of the healthcare organization. Generally. acute-care hospitals with emergency
departments must continue operations, whereas a clinic or specialty hospital might be
able to discontinue clinical operations.

The second step for the planning process is to conduct a risk assessment or hazard
vulnerability assessment (HVA: Herzig 2010). This involves identifying persons.
situations, or events that pose a particular danger or are particularly vulnerable (Beaton
et al. 2008). For example, newborns and the elderly are more vulnerable to environmental
changes or extremes. Thus, it would be important to consider the needs of special
populations such as these in the disaster plan.

These two steps are really the prep work for the disaster plan, ensuring that all of the
necessary parties are involved and special situations that might change the plan are
identified.

Preparedness

The next step is preparedness. This largely entails determining how the different risks that
have been identified will be handled. Risks can be removed, reduced, assigned, or
accepted (Nelson 2008). The preparedness component includes several facets.

1. Developing the plan

2. Organizing to carry out the plan
3. Training

<!-- PDF page 287 -->

+. acquiring equipment

5. Testing or disaster drills
6. Evaluating

7. Improving

The development of the plan requires significant input from information technology or
systems because the success of the healthcare organization’s disaster plan will be
dependent on communication during the disaster. The plan should be concise, well-
written, and easy to read. It should use generic job titles instead of names, and define the
command structure and responsibilities (Herzig 2010).

Recommendations that have been learned and shared by organizations that have
survived other disasters should be included in the plan. First and foremost is the
importance of communication. Specifically, many organizations will have a telephone
tree in place for contacting employees in case of emergency. However, those who have
tried to communicate via telephone have found that it often does not work. Fortunately.
texting often does work because it requires much less bandwidth than maintaining an
open line for a call (Harrison et al. 2008: Herzig 2010). In one disaster report. a flood
severely displaced staff. The organization put information including emergency contact
information on its website; however. this had not been a part of the communication plan
so people did not know to check there (Anonymous 2011). Another important part of the
plan organization is to ensure that roles and responsibilities are clear. Everyone should
understand at least their initial tasks when disaster strikes (Beaton et al. 2008).

Training is a very essential part of preparedness. As shared in the previous paragraph. if
staff are not trained for the ultimate communication method, it can be rendered
ineffective. One reference maintains that all staff should know the following:

¢ Where the disaster plan is located

e Which staff members are essential and should be contacted
e Emergency contact details for all staff members

e Evacuation procedures for their department or work location
© The location of any disaster records in the hospital

¢ How to access any electronic lists of patient details that exist. (Smith and Macdonald
2006)

Equipment acquisition for preparedness can include everything. Examples of these
considerations are determining where, when, and how a hot backup of the EHR will
operate: ensuring that adequate emergency documents are available in selected storage
sites; ensuring solar-powered batteries are purchased and available for cell phones or
other communication devices if necessary; and ensuring adequate water and food are
available for patients and essential staff in an emergency (Beaton et al. 2008). Because
these decisions for additional equipment or supply acquisition could involve considerable
expense, they are usually made at the executive or higher levels.

Healthcare facilities are required to conduct training, disaster drills, and other exercises
to maintain their accreditation (Beaton et al. 2008). These exercises and drills often reveal
weaknesses or other deficiencies that can then be addressed in the disaster plan. Any
backup systems or remote storage or anything not used day-to-day should be tested to
ensure it works as planned.

Ongoing evaluation of the disaster plan is essential. At a minimum the plan should be
reviewed annually or more often if significant changes to operations or information
systems are made. Changes, including new clinical processes or equipment, are easy to

<!-- PDF page 288 -->

implement without consiceration given tO Gisaster prepareaness. VI course, the main
reason for evaluation is to continue to improve the disaster plan and preparedness.

Although organizations must go through the planning and preparedness components,
they do it in the hopes that they will never have to experience the next two phases,
response and recovery.

Response and Recovery

Activation of the disaster plan can be chaotic due to the nature of the disaster that has
occurred, but a comprehensive plan and adequate training will expedite the response.
When a disaster actually occurs, it is not likely to unfold exactly as anticipated and
planned for in a number of ways, such as intensity, destruction and collateral damages,
disruption of services, and number and types of patients affected. For example, a plan for
a tornado would include the potential for large numbers of injured to be treated at the
hospital, but it is unknown who these people might be. The medical needs of those
injured from an elementary school would be quite different than those of the injured from
a long-term care facility. Such a situation would require a quick analysis of the
circumstances to determine what adjustments are required to carry out the plan.
Flexibility, ingenuity, and rapid decision-making are required to address the needs as
presented. An example of adjusting to meet the needs in a disaster as they unfolded
occurred after a 2013 tornado in Moore, Oklahoma. The storm arose quickly. allowing for
little warning. It was classified as an EF-5 tornado up to two miles wide, with winds over
200 mph. More than 240,000 structures were damaged or destroyed, including two
elementary schools and the only hospital in the community (NIST Engineering
Laboratory 2014). Tornadoes are a known risk in this geographic area and significant
planning and preparation is done to prepare for them; however, the intensity and type of
destruction could not have been anticipated, nor could the fact that the hospital would be
a part of the destruction. Other healthcare facilities in the area had to quickly be engaged
to accommodate the number of injured, which included a large number of elementary
school children, and a communication plan had to be established to communicate with
their parents. Following the initial response phase immediately after the tornado,
preparation began to provide long-term safety and appropriate care for the residents
without a hospital in the immediate area. Having a disaster plan was important for this
event to facilitate the response to such an occurrence, but that tornado was a prime
example of when flexibility, ingenuity, and problem solving is vital when an actual
disaster occurs.

Once past the response to a crisis, it is important to use recovery to lear from the
experience. It is also important to pay attention to the psychosocial effects of a disaster on
the workforce. Once the worst of the crisis passes, people can experience posttraumatic
stress or depression as they lear how to cope with changed circumstances, sometimes in
both their personal and their work lives.

Case Study: Ransomware

Hackers often penetrate a CE’s network and get access to ePHI by
exploiting known vulnerabilities. After they get access the ePHI, the hackers
often encrypt the ePHI to hold it for ransom. This is called a ransomware
attack. The Internet Crime Complaint Center at the Federal Bureau of
Investigation reported that there were at least 649 ransomware attacks on
critical infrastructure organizations between June and December 2021.
Among all critical infrastructure sectors, the healthcare and public health

<!-- PDF page 289 -->

SelW! Was HIG WUlSt GHeUleU. TI Well IFO IGHISUIIWaIo GUGUAS Il
healthcare and public health sector in that period of time. Although hackers
used many methods to access victim networks, the most common attack
vectors in 2021 were phishing emails. The full implementation of the HIPAA
Security Rule can help prevent the introduction of ransomware. OCR issues
a guideline to help CEs and BAs better understand and respond to the threat
of ransomware (OCR 2016b).

Using the knowledge you learn from this chapter, can you come up with
some prevention actions to avoid ransomware attacks? You may check your
list again the ransomware guide part 1: Ransomware prevention best
practices created by the Cybersecurity & Infrastructure Security Agency:
https://www.cisa.gov/stopransomware/ransomware-guide

Case Study: Telehealth

Telehealth allows your doctor to provide care to you when you cannot be in
the doctor’s office in person. It has been available for many years. However,
most people still used to go to the doctor’s office and receive care, even if
the telehealth option was available to them. Less than one percent of
healthcare visits were conducted via telehealth before 2020. Since 2020, the
COVID-19 pandemic has had a dramatic effect on telehealth visits because
of lockdowns, travel restrictions, social distance requirements, and masking
policies. Almost all hospitals and doctor's offices started to offer telehealth
visits to their patients. The CMS and insurance companies also dramatically
expanded telehealth services to wider geographic locations and across state
lines. This made more healthcare services available to patients during the
pandemic. On the other hand, because most hospitals and doctor’s offices
had never offered telehealth services to their patients before the pandemic
and they had to ramp up to provide the telehealth services in a very short
period of time, some chose to use readily available but not HIPAA-compliant
video conferencing systems to deliver their healthcare services. That was a
risky action and a violation of the HIPAA Security Rule.

Further readings: Go to https://healthitsecurity.com/ and search for
telehealth, and read some recent articles related to telehealth practices

Chapter 11 Review Exercises

Answer the following questions.
1. Which of the following is not considered to be identity theft?
a. Using information accessed in a patient chart to receive medical care
b. Information inadvertently put in the wrong patient's chart
c. Medical care solicited using insurance information obtained from another's
insurance card
d. Using patient identification information to buy drugs

2. Red flags can include:
a. Original unaltered documents (insurance card, driver's license)

<!-- PDF page 290 -->

0. inconsistent aGcress OF Ofer imormation on Gocuments
c. Two forms of valid ID
d. Consistent birthdates on all documents
3. Which organization(s) issued the regulations for Red Flag Rules for healthcare?
a. Federal Trade Commission
b. Department of Treasury
c. Federal Reserve System
d. HHS
4.One method for evaluating and prioritizing risks related to the protection of
organizational information is:
a. Business impact analysis
b. Recovery point objective
c. Recovery time objective
d. Disaster preparedness
5. Which of the following is not a required element of a security risk safeguard?
a. The means of data collection for the organization
b. Documentation of potential threats
c. Assessment of the current security measures
d. Acontingency plan
Indicate whether the following statement is true or false
6. Other than the fact that it occurs in a healthcare facility. medical identity theft is to
the same as financial identity theft.
Discussion
7. Discuss the process for a security risk analysis.
8. What would you consider in preparing a comprehensive disaster plan?
9. Identify one recent natural disaster and determine its impact to the healthcare system
in the corresponding region.
10. Identify one recent ransomware attack on ePHI and determine the attack vectors used
in the attack and the damage to the corresponding healthcare facility.

=a

45 CFR 160.18: Compliance date. 2013.

45 CFR 160.103: Definitions. 2013.

45 CFR 160.404: Amount of a civil money penalty. 2013.

45 CFR 164.302: Applicability. 2013.

45 CFR 164.304: Definitions. 2013.

45 CFR 164.306: Security standards: General rules.

45 CFR 164.306(d)(3): Security standards: General rules: Implementation specifications.

45 CFR 164.306(e): Security standards: General rules: Maintenance.

45 CFR 164.308(a): Administrative safeguards. 2013.

45 CFR 164.308(a)(1): Administrative safeguards. 2013.

45 CFR 164.308(a)(1)(i): Administrative safeguards: Standard: Security Management
Process.

45 CFR 164.308(a)(1)(i1)(A): Administrative safeguards: Implementation Specification:
Risk analysis. 2013.

<!-- PDF page 291 -->

42 UPR 104.5U5(a)Ui UL )LA)-(5): AGmuinistrative sateguards: implementation
Specification: Risk Analysis (required), Implementation Specification: Risk
Management (required).

45 CFR 164.308(a)(2): Administrative safeguards: Standard: Assigned security
responsibility. 2013.

45 CFR 164.308(a)(3): Administrative safeguards. 2013.

45 CFR 164.308(a)(4): Administrative safeguards. 2013.

45 CFR 164.308(a)(5): Administrative safeguards. 2013.

45 CFR 164.308(a)(5)(i): Administrative safeguards: Standard: Security Awareness and
Training.

45 CFR 164.308(a)(5)(ii)(A): Administrative safeguards: Implementation Specification:
Security Reminders (addressable).

45 CFR 164.308(a)(6): Administrative safeguards. 2013.

45 CFR 164.308(a)(7): Administrative safeguards. 2013.

45 CFR 164.308(a)(8): Administrative safeguards: Standard: Evaluation. 2013.

45 CFR 164.308(b)(1): Administrative safeguards: Business associate contracts and
other arrangements. 2013.

45 CFR 164.310: Physical safeguards. 2013.

45 CFR 164.310(a)(1): Physical safeguards: Standard: Facility access controls. 2013.

45 CFR 164.310(b): Physical safeguards: Standard: Workstation use. 2013.

45 CFR 164.310(c): Physical safeguards: Standard: Workstation security. 2013.

45 CFR 164.310(d)(1): Physical safeguards: Standard: Device and media controls. 2013.

45 CFR 164.312(a)(1): Technical safeguards: Standard: Access Control.2013

45 CFR 164.312(b): Technical safeguards: Standard: Audit controls. 2013.

45 CFR 164.312(c)(1): Technical safeguards: Standard: Integrity. 2013.

45 CFR 164.312(d): Technical safeguards: Standard: Person or entity authentication.
2013.

45 CFR 164.312(e)(1): Technical safeguards: Standard: Transmission security. 2013.

45 CFR 164.014: Organizational requirements. 2013.

45 CFR 164.016: Policies and procedures and documentation requirements. 2013.

45 CFR 164.402: Definitions. 2013.

AHIMA. 2013. Analysis of modifications to the HIPAA Privacy, Security,
Enforcement, and Breach Notification Rules under the Health Information
Technology for Economic and Clinical Health Act and the Genetic Information
Nondiscrimination Act: Other modifications to the HIPAA Rules. * http://library.ah
ima.org/xpedio/groups/public/documents/ahima/bok1_050067.pdf.

AHIMA. 2017. Pocket Glossary for Health Information Management and
Technology, 5th ed. Chicago: AHIMA Press.

AHIMA e-HIM Work Group on Medical Identity Theft. 2008. Mitigating medical
identity. Journal of AHIMA 79(7):63-69.

American Recovery and Reinvestment Act of 2009. Public Law 111-5. https://www.gpo.
gov/fdsys/pkg/PLAW-111publ5/content-detail html.

Anonymous. 2011. All IRBs should prepare for possible disaster interruptions. IRB
Adpisor 11(11):109-111.

Beaton, R., E. Bridges. M. K. Salazar, M. W. Oberle, A. Stergachis, J. Thompson, and P.
Butterfield. 2008. Ecological model of disaster management. AAOHN Journal

<!-- PDF page 292 -->

JOULL Sis /d.

Braun, J. 2012. HIPAA rules stay in place during disaster—Address privacy and security
issues in plans. Hospital Access Management (August 2):1—2.

Centers for Medicare and Medicaid Services (CMS). 2007a. “HIPAA Security Series—
Security Standards: Administrative Safeguards.” https:/www-hhs. gov/sites/default/fil
es/ocr/privacy/hipaa/administrative/securityrule/adminsafeguards pdf.

Centers for Medicare and Medicaid Services (CMS). 2007b. “HIPAA Security Series—
Security Standards: Physical Safeguards.” https:/www-hhs gov/sites/default/files/ocr/
privacy/hipaa/administrative/securityrule/physsafeguards.pdf .

Centers for Medicare and Medicaid Services (CMS). 2007c. “HIPAA Security Series—
Security Standards: Technical Safeguards.” https://www_hhs. gov/sites/default/files/oc
/privacy/hipaa/administrative/securityrule/techsafeguards pdf .

Conn, J. 2012. Bracing for a crash. Modern Healthcare 42(20):32-33.

Department of Health and Human Services (HHS). 2016. HIPAA Enforcement. Health
Information Privacy. http://www_bhs.gov/hipaa/for-professionals/compliance-enforc
ement.

Department of Health and Human Services (HHS), HealthIT. 2015. Guide to Privacy
and Security of Electronic Health Information. Washington, DC: HHS.

Department of Health and Human Services (HHS), Office of Inspector General. 2015.
The Response to Superstorm Sandy Highlights the Importance of Recovery
Planning for Child Care Nationwide. Washington. DC: HHS.

Department of Health and Human Services (HHS). 2020. “Enforcement results by year.”
https://www_hhs. gov/hipaa/for-professionals/compliance-enforcement/data‘enforceme
nt-results-by-year/index html -

Department of Health and Human Services (HHS). 2021. Adjustment of civil monetary
penalties for inflation and the annual civil monetary penalties inflation adjustment for
2021. Federal Register 86(217).

Federal Trade Commission (FTC). 2013. Fighting Identity Theft with the Red Flags
Rule: A How-To Guide for Business. Washington, DC: FTC. https://www_ftc.gow/tips

iness .

Gibson, P.. F. Theadore, and J. Jellison. 2012. The common ground preparedness
framework: A comprehensive description of public health emergency preparedness.
American Journal of Public Health 102(4):633—642. doi:10.2105/AJPH.2011.30054
6.

Gupta, A. 2011. Hackers. breaches. and other threats to elect. Health Data
Management 19(9):3.

Harrison, J. P., R.A. Harrison, and M. Smith. 2008. Role of information technology in
disaster medical response. Health Care Manager 27(4):307-313.

Herzig. T. W., ed. 2010. Information Security in Healthcare: Managing Risk.
Chicago: HIMSS.

Keith, B. 2010. Catch fraud upfront: Medical identity theft is on the rise: It’s time to
revamp your processes. Hospital Access Management 29(5):49-51.

King, P., and R. L. Williams. 2008. Red Flag Compliance for Healthcare Providers:
Protecting Ourselves and Our Patients from Identity Theft. Chicago: American
Health Lawyers Association and HIMSS.

<!-- PDF page 293 -->

iNational institute of stancards and iechnology UNio1). <UUS. special Publication sUU-
66: A n introductory resource guide for implementing the Health Insurance
Portability and Accountability Act (HIPAA) Security Rule.” http://nvlpubs.nist.go
v/nistpubs/Legacy/SP/nistspecialpublication800-66r1 pdf.

National Institute of Standards and Technology (NIST). 2016. “Publications Series 800-
66: An introductory resource guide for implementing the Health Insurance
Portability and Accountability Act.” http://nvipubs nist. gov/nistpubs/Legacy/SP/nist
specialpublication800-66rl pdf.

National Institute of Standards and Technology (NIST) Engineering Laboratory. 2014.
“Tornado, Moore, Oklahoma.” http:/'www_nist. gov/el/disasterstudies/weather/moore

tornado_2013.cfm.

National Institute of Standards and Technology (NIST). 2022. NIST National
Vulnerability Database. https://nvd.nist.gov.

Nelson, S. B. 2008. Information management during mass casualty events . . . Includes
discussion. Respiratory Care 53(2):232-238.

Office for Civil Rights. Department of Health and Human Services (OCR). 2010.
“Guidance on risk analysis requirements under the HIPAA Security Rule.” http://w
ww.hhs. gov/ocr/privacy/hipaa/administrative/securityrule/rafinal guidancepdf pdf.

Office for Civil Rights, Department of Health and Human Services (OCR). 2013.
Modifications to the HIPAA Rules. Federal Register 78(17):5566—5702.

Office for Civil Rights, Department of Health and Human Services (OCR). 2016a.
“Health information privacy, Breach Notification Rule.” http://www.hhs.gov/hipa
a/for-professionals/breach-notification/index html.

Office for Civil Rights. Department of Health and Human Services. 2016b. “HIPAA
security guidance: Ransomware.” https://www_hhs. gow/sites/default files‘Ransomwa
reFactSheet.pdf?language=es.

Office for Civil Rights. Department of Health and Human Services (OCR). 2021. Fall
2021 Cybersecurity Newsletter. https://www_hbhs. gov/hipaa/for-professionals/securit
y/guidance/cybersecurity-newsletter-fall-2021/index.html -

Office for Civil Rights, Department of Health and Human Services (OCR) 2022a.
Breach portal. https://ocrportal hhs.gov/ocr/breach/breach_report jsf.

Office for Civil Rights. Department of Health and Human Services. (OCR). 2022b.
Quarter 1 2022 Cybersecurity Newsletter. https://www.bhs. gov/hipaa for-profession
als/security/guidance/cybersecurity-newsletter-first-quarter-2022/index html .

Ranajee, N. 2012. Best practices in healthcare disaster recovery planning. Health
Management Technology 33(5):22-24.

Reynolds, P., and I. Tamanaha. 2010. Disaster information specialist pilot project:
NLMDIMRC. Medical Reference Services Quarterly 29(4):394—404. doi:10.1080/0
2763869.2010.518929.

Smith, E., and R. Macdonald. 2006. Managing health information during disasters.
Health Information Management Journal 35(2):8—13.

Springer, R. 2009. Medical identity theft—Red flag and address discrepancy
requirements. Plastic Surgical Nursing 29(2):131—134. doi: 10.1097/01.PSN.000035
6874.56338 2c.

<!-- PDF page 294 -->

_ Ll _

Amesh, A., M. Watson, N. Boeri, K. Minton, R. Morhard, and E. Toner. 2014. Absorbing
citywide patient surge during Hurricane Sandy: A case study in accommodating
multiple hospital evacuations. Annals of Emergency Medicine. https://www.jointco
mmission. org/assets/1/6/Hurricaine_ Sandy Hospital Evacs_adalja2014.

Belfort, R. 2009. “HITECH raises the stakes on HIPAA compliance.” https://www.man
att.com/insights/newsletters/health-update/client-alert-%%0c2 %a0hitech-raises-the-stake
s-on-hipaa-coht .

Brocato, L., S. Emery, and J. McDavid. 2011. Keeping compliant: Managing rising risk
in physician practices. Journal of AHIMA 82(11):32-35.

Cybersecurity and Infrastructure Security Agency (CISA), National Cyber Awareness
System. 2022. “Alerts.” https://us-cert.cisa.gov/ncas/alerts.

Cybersecurity and Infrastructure Security Agency (CISA), National Cyber Awareness
System. 2022. “Bulletins.” https://us-cert.cisa.gow/ncas/bulletins.

Dinh, A. 2008. HIPAA security compliance—What comes next? Journal of Health
Care Compliance 10(3):37-39.

Health Information Technology for Economic and Clinical Health (HITECH) Act.
Public Law 111-5.

Health IT Security, https://healthitsecurity.com/topic/healthcare-cyber-security.

HIPAA Journal, https://www_hipaajournal.com/.

Hoffman, S., and A. Podgurski. 2009. E-health hazards: Provider liability and electronic
health record systems. Berkeley Technology Law Journal 24(4):1523-1582.

Neal, D. 2011. Choosing an electronic health records system: Professional liability
considerations. Innovations in Clinical Neuroscience 8(6):43.

Rhinehart-Thompson, L. A. 2008. Raising awareness of medical identity theft: For
consumers, prevention starts with guarding, monitoring health information. Journal
of AHIMA 79(10):74-75. 81.

Schiff, G. D., and D. W. Bates. 2010. Can electronic clinical documentation help prevent
diagnostic errors? New England Journal of Medicine 362(12):1066—1069. doi: 10.1
056/NEJMp0911734.

Scott, R. L. 2006. Physicians’ Reliance on Electronic Health Records. Houston, TX:
University of Houston.

Sullivan, J. 2004. HIPAA: A Practical Guide to the Privacy and Security of Health
Data. Chicago: American Bar Association.

Vigoda, M. 2008. e-Record, e-Liability: Addressing medico-legal issues in electronic
records. Journal of AHIMA 79(10):48-52.

Virapongse, A.. D. W. Bates, P. Shi, C. A. Jenter, L.A. Volk. K. Kleinman, L. Sato, and
S.R. Simon. 2008. Electronic health records and malpractice claims in office
practice. Archives of Internal Medicine 168(21):2362—2367. doi:10.1001/archinte.1
68.21.2362.

Verizon. 2020. “Data breach investigations report.” https://enterprise.verizon.com/resour
ces/reports/2020/2020-data-breach-investigations-report.pdf.
