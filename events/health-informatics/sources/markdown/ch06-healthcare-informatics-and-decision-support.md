# Chapter 6: Healthcare Informatics and Decision Support

Source: https://archive.org/details/introduction-to-health-informatics-third-edition-ahima/page/n233/mode/2up

PDF pages: 120–141 (22). Text recovered by OCR (tesseract) because the PDF's own text layer is scrambled; expect recognition errors.

<!-- PDF page 120 -->

Chapter

Healthcare Informatics and Decision Su rt

Learning Objectives

¢ Interpret the use of decision support systems (DSSs) in healthcare settings

¢ Compare and contrast the potential and limitations of DSSs in research

e Use data visualization processes to facilitate decision-making

e Analyze the trends that demonstrate quality, safety, and effectiveness of patient
care using statistical analysis of healthcare data

e Evaluate administrative reports using department software tools

—<——

Clinical analytics

Clinical decision support system (CDSS)
Computer-assisted coding (CAC)
Computerized provider order entry (CPOE)
C-suite

Data analytics

Decision support system (DSS)
Electronic patient portals

HL7 FHIR®

Knowledge management (KM)

Natural language processing (NLP)
Unintended consequences

Decisions are a part of daily living. Through repetition, rules, and regulations for safety
and well-being. along with ongoing input from our environment, humans automatically
respond to situations and make instant decisions. Ignoring warnings can result in being
harmed. For example, if the gas light comes on while driving a car, that tells the driver to

<!-- PDF page 121 -->

Tetue:. A Ted Ol) eht might Mean severe engine Gamage couic occur if te Wiggering
cause is not addressed immediately. Traffic lights flash warnings for when to walk, when
to stop walking, or when to go (green), slow down (yellow), and stop (red). which
prevent pedestrians and motorists from being harmed. Additionally, laws and regulations
must be followed to avoid penalties. In a complex, changing environment, decisions must
be adapted to environmental changes, and those environmental adaptations could affect
future decisions.

In healthcare, which system is complex and constantly adapting to external and internal
forces, making decisions may be instantaneous, such as the decision to perform
cardiopulmonary resuscitation (CPR) that relies on automatic responses and trusted
clinical protocols. or might involve long-term healthcare solutions with multiple factors
that need human interaction and electronic data interpretation. Furthermore, the role of
electronic resources in guiding the human decision-making process is evolving with the
development of new applications that enable improvements in patient safety and in the
provisioning of quality healthcare.

In this chapter, we examine how the healthcare environment and healthcare
organizations are affected by the administrative and clinical electronic decision support
systems (DSSs).

In general, a DSS is a computer-based system: It gathers data from various sources and
assists in providing structure to the data by “using various analytical models and visual
tools in order to facilitate and improve the ultimate outcome in decision-making tasks
associated with nonroutine and nonrepetitive problems’ (AHIMA 2017). In an
administrative decision support system, it supports organizational decisions using data
sources that could include reimbursement, utilization of services. and aggregate patient
sociological data. Similarly. a clinical decision support system (CDSS) can include
alerts in the electronic health record (EHR), such as an allergy to medications, reminders
for preventive healthcare services, and links for providers to find references or order sets
to assists clinicians in making patient care decisions (Sandefer 2020). Here, the order sets
are part of computerized provider order entry, which appropriately groups medical orders
to increase the efficiency of ordering through reducing variations in the ordering process
and encouraging compliance with the best practices (Payne et al. 2003 and Zhang et al.
2018).

The increased use of CDSSs has improved the quality of patient care. For example.the
vast functions of CDSSs can include. but not limited to, alarm systems, diagnostics,
prescription, and drug control; and these functions can manifest as computerized
reminders, alters, order sets. computerized guidelines, and patient data reports (Kabene
2010 and Sutton et al. 2020).

To meet meaningful use, the “Five Rights” concept is a best framework to follow to
implement CDSS options in practice:

1. Right information

2. To the right person

3. In the right intervention format

4. Through the right channel

5. At the right time in the workflow (Osheroff et al. 2012 and CDC 2022).

The challenge to a healthcare organization is to analyze any computerized system to
determine how these five components can be provided. Therefore. each organization
needs to define the architectural components of their system and determine the
interoperability of their software programs to provide the “five nights” for their CDSS. At
the same time, interoperability requires a consensus on the standards that organizations

<!-- PDF page 122 -->

Wil Use tO exchange ciectromic Cala Will Oler Uisoos. ine Vpenvl’s consomium is a4
multi-institutional, collaborative effort to develop open-source, standard CDSS tools and
resources that support HL7 FHIR (OpenCDS 2022). HL7 FHIR (Fast Healthcare
Interoperability Resources) is one standard framework created by the Health Level Seven
International organization (HL7) for the exchange, sharing, integration, and retrieval of
electronic health information to support clinical practice and the health services
management (HL7 2022). Many clinical and administrative problems can be solved with
FHIR components in many contexts, such as phone apps, the cloud. and EHR-based data
sharing.

Knowledge Management

This section presents Knowledge Management (KM) systems. It is a dynamic way to
transform discrete electronic health data into easily distributed information to provide
context for decision-making (O’Dell 2020). In the ever-changing healthcare system, the
focus is on the ability of healthcare organizations to enhance the quality of patient care.
The use of KM systems to support decisions at many levels in the healthcare organization
is essential. Understanding how to extract. or “mine.” the patient data from databases.
data stores, and discrete electronic health documentation is key to providing feedback to
improve patient care. Additionally, data can be derived from evidence-based knowledge
or data extracted from data.

KM subsystem functions include the evaluation of organizational needs (at high levels
or discrete department, clinical levels), processing appropriate information gathered
based on the needs of an individual or the organization, mining the data, and
disseminating the data as processed information. For instance, individual patients can
mine their information through patient portals that allow patients to graph their lab results
over time. When visiting a primary care provider, that information can be discussed for a
better understanding of a persistent problem (such as repeated, unexplained urinary tract
infections). A researcher may mine systems of data collected from questionnaires such as
Centers for Medicare and Medicaid Services (CMS) Quality Assurance and Practice
Improvement surveys of patients with end stage renal disease (ESRD) (CMS 2016).
Financial administrators may wish to use these same data to analyze claims for those with
ESRD.

<!-- PDF page 123 -->

Social Context (structures, values, preferences)
Production

collection, generation,
synthesis, identification
also

codification,

storage,
Packaging,
coordination

integration, evaluation,
reflection,
sustainability

Refinement <¢ Use

distribution, sharing, application, adaptation

Figure 6.1. Aconceptual knowledge management framework in healthcare
> Expand/collapse Extended Description

Source: Lau 2004, 3.

A model of KM was utilized to determine that

a. “a knowledge artifact, that is. codified knowledge is in a format that is insufficient

for fully effective knowledge use by practices (e.g., digital medical records):

b. anumber of interdependent processes are necessary to manage knowledge:

c. there are social and technical dimensions to these processes as a result of knowledge

being tacit (e.g.. that knowledge conveyed in apprenticeships relationships) and
being explicit (e.g. objects such as procedure manuals):

d. action emanates from the tacit dimension of knowledge and KM processes engaged

in pursuit of organization’s mission”. (Orzano et al. 2008)

Figure 6.1 is one conceptual model illustrating KM’s inherent complexity. This
includes the interdependencies of human relationships, which are essential to the success
of any program. This model relies on human resources to collaborate and build systems
that meet organizational performance expectations. Applied to any healthcare
environment, it demonstrates an effective means to improve the quality of healthcare by
accessing every employee and system in the organization. It reflects the importance of
relationships, trust, and practice (social context) while expecting accessible technology
and systems to generate needed information for decision-making.

Check Your Understanding 6.1

Answer the following questions.

1. Decision Support Systems provide:
a. the source data for decision making decisions
b. support to the electronic health record in aggregating data page 145
c. structure to the data by using various analytical models and visual tools
d. are key in the meaningful use of information

2. An example of Clinical Decision Support Systems includes:
a. allergy alerts
b. reminders routine preventive care services

<!-- PDF page 124 -->

Cc. MMs to references for provicer Use
d. allergy alters, reminders that preventive care service are due. and links to
references for provider use
3.A tool to capture and disseminate electronic information for use in decisions at
multiple levels throughout the organization:
a. Decision Support Systems
b. Knowledge Management Systems
c. Clinical Decision Support Systems
d. Data Mining
4. The social issues involved with knowledge management are:
a. Structures
b. Values
c. Preferences
d. structures, values. and preferences
5. The function of an electronic decision support system (DSS) can be best described
as:
a. supporting decisions for patients
b. supporting a healthcare organization with both administrative decisions and
clinical decisions
c. supporting OpenCDS consortium with administrative decisions
d. Providing clinical decisions for clinicians

Administrative Decision Support Systems

Not all decisions in healthcare immediately affect the patient's safety or the quality of
care delivered, but they do affect the patient's encounter with the healthcare system. For
example. the process of coding a diagnosis for reimbursement affects the patient. In the
most advanced systems. a code could be generated from natural language processing
(NLP) technology systems. which are sophisticated technology that “converts human
language (structured or unstructured) into data that can be translated then manipulated by
computer systems’ (AHIMA 2017). Through NLP, a computer would be able to
understand the contents of documents. including the contextual nuances of the language
within the documents, and be able to accurately extract information from the documents
as well as categorize and organize the documents themselves. Leveraged by NLP.
computer-assisted coding (CAC) has dramatically changed medical coding processes.
CAC is “the process of extracting and translating dictated and then transcribed free-text
data (or dictated and then computer-generated discrete data) into ICD and CPT with
menu-driven prompts evaluation and management codes for billing and coding purposes”
(AHIMA 2017). For example, from a patient’s chart, CAC can select medical diagnosis,
procedure and phrases to match the ICD and CPT codes. However, the critical analysis of
a coding specialist is still needed to review the medical record to validate a final decision
for medical claims. Reminders and alerts about correct coding procedures also provide
clues for decision-making for the coder. Reminders to choose more specific codes, alerts
that certain codes cannot be utilized for the principal diagnosis, and other reminders have
increased the reliability and accuracy of coded data.

Decision support tools like NLP. reminders, and alerts are a part of the many
administrative DSSs that affect the information processing workflow. These alerts
inform patients that their claims are processed and advise healthcare organizations that
the claims will be paid. Informatics professionals rely on DSSs that can assist in daily

<!-- PDF page 125 -->

Operations. inrougn ciectronic portais, provicers Cam senda reminders tO Neip tie
organization make value-based healthcare decisions. The reminders are built from the
laws, rules, regulations, internal policy and procedures, and accreditation standards that
healthcare organizations must follow. These tools for completing quantitative and
qualitative analysis on an electronic record assist the health information specialist in
completing these processes.

The C-suite includes executive management. such as the chief operating officer (COO)
or chief information officer (CIO), as well as department managers and public health
agencies. C-suite members rely on data collected and analyzed to make decisions about
managing current programs. developing new programs. providing public information for
patient safety improvement, and increasing overall healthcare quality. DSSs provide
financial as well as clinical information for administrative decision-making. Reliance on
DSS and other systems, like data warehouses and national repositories, has the potential
to inform administrators of opportunities to improve efficiency and effectiveness in
healthcare, which affects the quality of healthcare for patients. Electronically generated
reports and dashboards provide textual information as well as visual displays of specific
data from the data warehouses. The more electronically readable or structured the data
are, the greater the usability for decisions. Administrators will rely on employees who can
mine and statistically interpret the metadata, databases, and repositories that are rich
informatics tools. This use of statistical analysis of data to make business decisions is
called data analytics (White 2020). Similarly, clinical analytics is mining discrete
patient healthcare data such as laboratory results, medication, genetics, or population
health data to make clinical decisions or to aid in translating data for research or further
healthcare treatment.

The information available to the public provides consumers with the material necessary
to make intelligent decisions about where to seek healthcare organizations or individual
clinicians who will meet their standards for care or will be covered by their healthcare
insurers. Websites, such as HealthGrades (http://www-healthgrades.com’), the Leapfrog
Group ( http://www leapfroggroup.org/). and Hospital Compare
(https://www.medicare.gov/care-compare’) provide consumers with comparable
information on hospitals and physicians. Social media websites, such as Facebook and
Twitter, provide more direct person-to-person evaluations of healthcare experiences.

Electronic patient portals provide access to personal health information and may be
available through the patient's healthcare organization. These portals provide patients
with opportunities to view exam and treatment results and alerts for preventive care.
Figure 6.2 shows an example of these types of reminders from the Veterans Health
Administration Blue Button portal. Patients will need training on how to access their
portals to facilitate patient engagement and make them aware of their responsibility in
their own care. Determining if a patient has access to a computer. a mobile application, or
other technology will be important to patient outcomes because these tools can provide
alerts for the patients. Electronic communication systems must protect patients’ rights to
privacy that are compliant with all federal Health Insurance Portability and
Accountability Act (HIPAA) regulations, state rules, and laws. Moreover, the importance
of looking at organization-wide information systems as a way to provide meaningful
information and enhance patient safety is imperative to ensure healthcare quality and
safety.

Figure 6.2. Example of preventive care information from Veterans Health
Administration HealtheVet Blue Button portal

VA Wellness Reminders

<!-- PDF page 126 -->

Source:

Last Updated: 01 Aug 2017 @ 1329

Sorted By: Name (Ascending)

Learn more about these Wellness Reminders by visiting My HealtheVet. Please contact your
health care team with any questions about your VA Wellness Reminders.

Wellness Reminder Due Date Last Completed Location
Colon Cancer Screening 01 Oct 2022 | 01 Oct 2012 Portland OR VAMC
Influenza Vaccine DUE NOW UNKNOWN Portland OR VAMC
Pneumonia Vaccine DUE NOW UNKNOWN Portland OR VAMC
Influenza Vaccine DUE NOW UNKNOWN Spokane WA VAMC
Pneumonia Vaccine DUE NOW UNKNOWN Spokane WA VAMC
Colon Cancer Screening DUE NOW UNKNOWN Spokane WA VAMC
Colon Cancer Screening DUE NOW UNKNOWN WHITE CITY VAMC
Influenza Vaccine DUE NOW UNKNOWN WHITE CITY VAMC
Pneumonia Vaccine DUE NOW UNKNOWN WHITE CITY VAMC

Source: Adapted from Blue Button, Veterans Health Administration, 2021.
http://www.va.gov/BLUEBUTTON/docs/mhv_MHVTESTVETERAN_20170808_0
937.pdf

Case Study: Patient Engagement

Patient engagement has been shown to increase compliance with
medication schedules and reduce missed office visits, which improves
clinical outcomes. Patient portals, mobile applications, and other electronic
and web-based tools are being studied for associations with increased
patient engagement. This case study describes how a patient portal system
facilitated patient engagement and medical compliance, while providing an
easy, free way for patients to refill medications and obtain and update copies
of their medical records.

Two retired US Army veterans use VA Blue Button to maintain up-to-date
copies of their medical records and communicate with their physician's
office. They also use the system for online prescription refills and secure
messaging to providers. The veterans especially like the ability to view,
download, and print their medical information to have this documentation
ready in case of a medical emergency. Another benefit of the system is that
they are less likely to forget to refill their medications or go to appointments
due to the system’s reminders and the user-friendly interface. In their
opinion, the best feature is the cost, which is free to veterans.

This case study illustrates a success story for a patient portal serving a
large audience of veterans, including many retired and physically challenged
individuals. It provides online access to up-to-date copies of the patients’
records, which is essential in case of an emergency. Organizations wishing
to create their own portal should use the VA Blue Button system as a model.
System developers should study the usability and security features.

<!-- PDF page 127 -->

(VVUIe’. AUPE HOT Peter oul 2 it)

Check Your Understanding 6.2

Answer the following questions.
1. A technology that converts human language (structured and Unstructured) into data
that can be translated and manipulated by computer systems is:
a. Natural Language Processing
b. Speech Recognition Software
c. Data Transfer
d. Decision Support Systems
2. Data analytics is:
a. statistical analysis software programs
b. data mining discrete data sets
c. use of statistical analysis of data to make business decisions
d. the quality initiatives to assure quality in data access via DSSs
3. Which data is usually not included clinical analytics:
a. Medication
b. Genetics
c. Patient’s payment
d. Laboratory results
4. An example of administrative DSSs elements includes:
a. Natural language processing
b. Reminders and alerts about correct coding procedures
c. Alerts that certain codes cannot be utilized for principal diagnosis
d. All of above
5. The use of CAC has eliminated the coding specialist positions.
a. True
b. False

Clinical Decision Support Systems to Improve

Safety and Quality of Patient Healthcare

Electronic health record (EHR) vendors and healthcare IT teams continue to build
reminders and alerts that are intended to support the goals of patient safety and quality of
healthcare. The health record is the primary communication tool for a healthcare team.
Using CDSS tools to improve documentation in the health record is intended to improve
patient safety and overall quality of healthcare. Alerting a clinician of a potential
medication interaction or a nurse of a missed medication administration will contribute to
the care of the patient. Additionally, a CDSS can aid a healthcare provider in making
decisions about treatment that can be used for an individual. In one example. a CDSS
provided patient education while evaluating the severity of head injuries has explained
decision treatments to patients while potentially reducing unnecessary high-cost CT scans
for minor head injuries (Melnick et al. 2017).

Regarding the quality of CDSSs, the Standards and Interoperability Framework within
the Office of the National Coordinator for Health Information Technology (ONC)
orchestrates input from both public and private sectors to ensure the technical standards

<!-- PDF page 128 -->

ane specifications are if piace (WANY <Vio). in COuaboTalion With Veriters for iviecicare
and Medicaid Services (CMS), they are continuing to integrate CDSS standards with
electronic quality measurement standards (eCQI 2022) ). They have developed a use case
for CDSS business rules and a use case for CDSS support guidance. These use cases are
now part of the rule Voluntary 2015 Edition Electronic Health Record (EHR)
Certification Criteria: Interoperability Updates and Regulatory Improvements (45 CFR
170 (a)(10)). They also offer a Clinical Quality Framework (CQF) that provide tools and
guidance to “facilitate the harmonization of standards for CDDS and electronic clinical
quality measures (eCQM) use in clinical quality improvement” (CQF 2022). Up-to-date
information on clinical protocols and disease management can be incorporated into
EHRs, often reflected by alert systems. CDSSs are viewed as applications that directly
affect patient care and patient safety.

Disparity in Access to Information for CDSSs

One goal of a CDSS is to eliminate provider bias for care. For instance, if a provider
believes that a patient will not comply with medical management based on age, race.
sexual preference. or other characteristics. information about options for treatment or
medications may be withheld from them. A system-wide EHR can be used to objectively
determine a patient’s need for services. Alerts sent to patients and providers
simultaneously based on clinical protocols and electronic data extraction could reduce
bias. In developing these systems, however, patient literacy needs to be considered
because low literacy levels could mean that patients are not understanding their treatment
plan as presented by the physician or the nurse.

Providing patients with information related to their healthcare diagnoses contributes to
improved care (Lopez et al. 2011). Regulatory agencies are now recommending the use of
health information technology (HIT) systems and chronic disease management to aid in
addressing disparities. For example. as the LGBTQIA+ communities have become more
open, it is critical for the needs of patients from these communities to be understood by
the healthcare systems serving them. The National Academy of Medicine (NAM) is part
of the leadership working to decrease this disparity affecting the LGBTQIA+
communities (Lowry 2020). One movement is to increase the number of choices for
gender self-identification in demographic data. In 2015, the University of California in
Riverside had gender choices of Male. Female, Trans Male/Trans Man, Trans
Female/Trans Woman, Gender Queer/Gender Nonconforming. or Different Identity (CBS
News 2015), and now the NAM calls for further steps to standardize questions used to
collect sex, gender, and sexual orientation data (Lowry 2022).

Finding the best way to communicate with a patient is essential to the selection of
CDSSs that meet everyone’s needs for information. Not all patients will have computers,
apps on their mobile devices, or other technology to respond to alerts. Healthcare
organizations that seek ways to engage patients in their healthcare should develop
strategies that reduce discrimination or disparities based on lack of electronic technology
availability (Gold et al. 2015; Tieu et al. 2015). The body of research that examines ways
to engage patients continues to grow. The Office of the National Coordinator for Health
Information Technology provides ongoing. easily accessible guidance to patients and
healthcare organizations (ONC 2018).

The Joint Commission (JC) encourages focused efforts in areas where significant
health disparities occur (Haider and Pronovost 2011). Disparities in healthcare continue to
plague healthcare delivery systems and negatively affect patient safety and quality of
care. Although equity in healthcare delivery has been emphasized in national reports and
guidelines from the National Academy of Medicine, Agency for Healthcare Research and
Quality (AHRQ), the US Department of Health and Human Service Office of Minority

<!-- PDF page 129 -->

ficaitn, he Few institute, ane the National Lidrary OF -viecicine (-Niuvi), if is evident tat
this ongoing divide needs to be reduced (Serchen et al. 2021)

Many factors in health information technology can influence ongoing patient care. for
example. the disparity in access to information for CDSSs noted above. . In an area where
consumers are encouraged to access their EHR. it is imperative that the tools for doing
this will be available. If an alert system is in place. it is only as good as the access to the
system. As decision support tool access for one community is improved, the potential for
increased patient safety and quality of healthcare for others improves as well.

The CDSSs need strong leadership and executive management directives to develop
strong, inclusive, patient-focused systems that also influence the efficiency and
effectiveness of resources. Also key to the advancement of a stellar CDSS is the inclusion
of clinician champions to lead the process. However, clinicians are not the only
practitioners who need to be included. Any department utilizing an electronic clinical
system, such as pharmacy, radiology, or nursing. must be part of a dynamic team to lead
the organization to a successful system. End users of the system that need to be involved
include health information management (HIM) administrators. quality assurance
administrators (and individuals within the department who manage quality assurance).
and patients.

Research about Decision Support Systems

Research on the use of DSSs should be examined to understand how their implementation
and uses can support or be a barrier to the effective use of DSSs. Therefore, informaticists
involved in DSSs will want to explore the plethora of articles in this area. Below are a
few examples of the use of decision support tools (DSS or CDSS).

Long-Term Care

CDSSs can be used in acute- or non-acute-care settings. For example, a CDSS tool in the
On-Time Quality Improvement program, namely the Pressure Ulcer Prevention (On-Time
PrU). sought to design a program “to leverage the knowledge of certified nursing
assistant (CNA) staff and promote proactive care coordination and planning using IT
(Hudak and Sharkey 2011). At-risk residents were reported on a Trigger Summary, which
identified known risk criteria such as nutrition, bowel incontinence, weight, and Foley
catheter use. The On-Time PrU focused on quality improvement processes. An important
part of this CDSS tool was the integration of nursing home’s existing long term care IT
software and the vendor software into the typical workflow of those caring for the patient
(Hudak and Sharkey 2011). Further development of CDSS tools like the On-Time PrU
will benefit patient care quality, safety, and satisfaction, while reducing the healthcare
costs in this environment.

Mental Health Care
To increase patient involvement in their care. a community mental health clinic compared
the use of an electronic DSS to set goals with patients during care planning to promote
shared decision-making and greater awareness. The result showed that case managers
who used the system were more satisfied than those who did not, while the client
satisfaction in the process did not improve with the DSS (Woltmann et al. 2011). The
result of this study illustrates that although a DSS can contribute to easing an operational
function like goal setting in mental health settings. it does not necessarily have the same
effect on patient satisfaction with their care. In this case, management might need to
determine if the DSS is appropriate for use or engage more patient input to improve the
tool.

In another mental health study, EHR-based tools were used to screen for bipolar
disorder in patients with depression (Gill et al. 2012). A screening instrument from the

<!-- PDF page 130 -->

Wore friecaith Vreanization (Wri) Vomposite international 11aesnostic interview \Wii/i)
was used as a clinical decision support tool embedded into the EHR to assist clinicians.
When a patient diagnosed with depression was seen at an office visit, the screening tool
automatically displayed for use. They found that EHR-based tools were useful for
screening and management of bipolar disorder for patients with depression in primary
care offices (Gill et al. 2012).

Mobile technology might allow for greater patient engagement. As evidenced by one
study, some success was noted with improved patient engagement with an automated
telephonic assessment system for remote monitoring of bilingual diabetic patients with
depression from low-income areas (Ramirez et al. 2016).

Genomics and Personalized Medicine

The need for CDSS in genomics and personalized medicine is growing. The use of CDSS
is complicated when protocols change for treatment, and the knowledge is not uniformly
communicated. The need for national and intemational data repositories of knowledge
content is inevitable to facilitate data integration and mining. The use of standard
languages, such as Health Level 7 (HL7), the Systemized Nomenclature for Medicine
(SNOMED), Logical Observation Identifiers Names and Codes (LOINC), Unified
Medical Language System (UMLS), and others. continues to be of importance in this area
to facilitate data merge. organization, and analysis. Additionally, how the information is
collected so that it can be retrieved uniformly is of concern; for example, whether the
patient data is collected from self-report or standardized tools. Furthermore, current
national and international informatics standards to support the national CDSSs might
conflict because different frameworks may have been tailored for specific clinical
conditions. Many organizations have worked collaboratively to reduce the conflicts to
promote the exchange of healthcare information and support a national infrastructure.
Government agencies, such as the ONC, the AHRQ. the Veterans Health Administration,
and the US Department of Health and Human Services, along with many
nongovernmental agencies, have been seeking to improve the secure exchange of health
information to improve patient safety and reduce healthcare costs. The need for standards
continues to be a high priority for all stakeholder organizations.

It is useful to visualize the use of CDSS in various treatment areas. In one retrospective
study, an enterprise-level CDSS was utilized to mine more than 800 patient records for
signs of sepsis (Amland and Hahn-Cover 2019). The goal was to reduce the time between
diagnosis and treatment for sepsis because delayed treatment can cause fatalities. The
CDSS correctly classified 92 percent of the sepsis cases (Amand and Hahn-Cover 2019).
In personalized medicine (NHGRI 2022), mining techniques are being refined to examine
the association between patient traits and patient response to non-small-cell lung cancer,
which can inform clinicians of the most promising treatment course (Kureshi et al. 2016).
To increase HIV screening, a customized electronic record screen was used with a suite of
CDSS tools to help emergency department physicians obtain consent for and process HIV
tests for adults (McGuire and Moore 2016). In the second year of the HIV pilot program.
97 percent of the targeted patients were being tested. In another example, personalized
healthcare for Type 2 diabetics over 60 years was effectively managed utilizing a CDSS
that sent diet and exercise messages to cell phones and a website (Lim et al. 2016). One
agency that is driving the CDSS use is the AHRQ. They support the use of patient-
centered outcomes and CDSSs by developing CDSS tools and funding research (AHRQ
2016).

Specific skill sets are important for working with researchers to translate personalized
and genomic information into meaningful information. Figure 6.3 presents skills that are

<!-- PDF page 131 -->

identities as important. Wontinuing 0 Gevelop SKiUSs if research Will impact tle filvi ane
HI professional’s advancement in projects that relate specifically to decision support.

Computer-Assisted Coding in All Healthcare Settings

Computer-assisted coding (CAC) started as a way to help clinical coders manage their
data complexity, but now it has grown into a technology solution that provide benefits
across the healthcare system (Healthcare IT News, 2021). For example, NLP has created
advances in extracting key information that can be used to identify possible codes. Code
numbers are used as secondary data for the revenue management cycle and data mining
for registries, research studies, and administrative planning purposes. And accurate
coding not only influences the capture of reimbursable claims. but also affects the entire
use of informatics for those secondary purposes.

CAC DSSs need to be designed so that the designated record set to be used for coding
diagnoses and procedures can be clearly utilized. This calls for a system that can track
when appropriate documentation is entered into the electronic system (EHR). Additional
tools such as this will assist in the coding process, which lessens the need for physician
queries. A CAC total package will include decision support tools of reminders and alerts
that will contribute to meeting the government regulations related to the meaningful use
of EHRs (Bronnert et al. 2011). Overall, this report suggests that CAC can function to
support the coding process in the following ways:

e Streamline the coding workflow

© Support clinical documentation improvement programs

¢ Facilitate data mining

¢ Create problem lists for physician review and validation

¢ Provide Recovery Audit Contractor (RAC) audit trails (Bronnert et al. 2011)

An important focus of CAC is the reduction in compliance risk because of the KM
tools embedded in the system. Built-in fraudulent billing alerts. for instance. assure
managers that misrepresentation for financial purposes is reduced or eliminated.
Encoding systems will provide a multitude of resources and references that provide up-to-
date coding changes and appropriate application of the current and future payment and
reimbursement models.

Unintended Consequences of Clinical Decision

Support Systems

When change occurs, such as reengineering a workflow or introducing a new technology,
one cannot anticipate all repercussions that might occur from it. For many clinicians, HI
professionals, workflow managers. and patients, human-computer interactions have been
smooth after implementation of an EHR, whereas others have struggled with the change
process. Also, there are unanticipated and undesirable issues or problems, which are often
described as unintended consequences of implementation (Ash et al. 2007). For
example, electronic systems, and the humans who interact with them, are not error free,
and new systems could inadvertently introduce new documentation errors,
communication issues, and a dependence on the system that is unrealistic. One area that
might not be considered is the shift in power, control, and autonomy affecting the
provider—patient relationship.

<!-- PDF page 132 -->

EIQGurle 8.9. ONS 1Ol MINE PrOleSsiOlldls Hl We POSE-Genonie Cia

Current Skills to Apply

e Policy and procedure development for managing patient health
information to ensure its accuracy, integrity, privacy, and security
(including investigating and resolving problems that may arise in the
development of phenotype and genotype databases that involve
breaches of patient information)

« Knowledge of EHR database systems design and their maintenance

e Knowledge of forms design, computer input screens, and clinical
documentation tools and guidelines

e Knowledge of implementing industry standards for data sharing and
interoperability

« Developing standardized healthcare data sets

e Knowledge of coding and classification systems

« Experience with organizational compliance to laws, rules, and
regulations for licensure and accrediting agencies

« Knowledge of maintaining a master patient index and master client index

¢ Developing policies and procedures for release of medical information

Skills to Develop

Statistics for data analysis, including calculus-based probability and
statistics; statistical programming languages (SAS, S-Plus, R)
Information science

Computer science

« Knowledge of genetics

Source: Mendoza 2010.

In a preliminary study of computerized provider order entry (CPOE). unintended
consequences affecting clinicians during early implementation of the EHR were reported
(Ash et al. 2007). This qualitative research demonstrated the impact of the change in
workflow and frustrations that impeded successful CPOE implementations; furthermore,
it revealed a widespread of the unintended consequences of CPOE in five studied
hospitals (Ash et al. 2007). The AHRQ, tasked with research to improve the quality of
patient care, published a publicly available Unintended Consequences Guide (Jones et al.
2011). The Unintended Consequences Guide uses the framework in figure 6.4 to illustrate

the variety of issues that must be considered related to unintended consequences, as well
as the iterative nature of the process, which is never truly finished.

As discussed previously, alert systems, patient bias, issues of patient engagement and
connectivity to information, and basic human resistance to change will continue to
perplex those analyzing data into usable information to make changes in the safety and
quality of healthcare. The ever-changing dynamic nature of healthcare is consistent, and
unintended consequences are to be expected.

<!-- PDF page 133 -->

Work Environment
 Policies/Priorities

* Workflows

« Hierarchies

EHR (As Designed) EHR (As Used)
¢ Decision Support « Workarounds

¢ CPOE «Unintended
¢ Interfaces, etc. Consequences

Infrastructure
¢ Other IT
« Physical Layout

Figure 6.4. ITSA framework
» Expand/collapse Extended Description

Source: Jones et al. 2013.

Check Your Understanding 6.3

Answer the following questions.

1. Working around alerts:
a. can cause legal ramifications
b. should require physician documentation of action in response decision support
c. is related to the definition of the legal health record
d. all of the above

2. ONC provides ongoing guidance and is easily accessible to patients and healthcare

organizations.

a. True
b. False

3. Potential consequences of implementing new DSSs affect:
a. individual autonomy
b. workflow
c. clinical decisions
d. all of the above

4. Disparity in healthcare cannot be improved with DSS.
a. True
b. False

<!-- PDF page 134 -->

Quality
As exemplified in the above section “Unintended Consequences of Clinical Decision
Support Systems”, the unintended consequences of CPOE implementation can affect the
quality of healthcare; furthermore, workflow and electronic system issues can seriously
and negatively affect quality of care when implementing new electronic systems. The
importance of analyzing workflow prior to, during, and after implementation cannot be
emphasized enough. As researchers study the implementation of a system, it is essential
to consider the precise timeliness of needed information. Reflecting on current practice
(what works and what does not), human relationships (trust and effective
communication), and the infrastructure of systems and human resources helps in
completing a successful implementation.

What continues to plague DSSs is the ability to have just-in-time information so
decisions critical to patient care can be made in a timely manner. Determining who can
turn alerts “off and on” and what happens when a clinician ignores an alert are other
details that need to be determined. It is not only important to involve clinicians, IT
professionals, quality professionals, and others in the process of determining the policies
and procedures for the facilities, it is also imperative to involve legal counsel in this
process. Some organizations have implemented CDSS committees to assist with setting
up alerts, reviewing their effectiveness, reviewing issues, and ultimately ensuring the
most effective CDSS (Kuperman et al. 2005).

One of the areas that tends to be difficult to establish for some healthcare organizations
is the definition of the legal health record and the implications of ignoring or working
around alerts. For example. if metadata is allowed in discovery, subpoenaed, and found
admissible in a court of law, the decisions made to ignore alerts may find new legal
ramifications: The court system needs to decide if and how the lack of alerts, the content
of DSS, and ignoring or working around alerts have affected the quality of care of a
patient. As court decisions are made related to these issues, the power and autonomy
concerns will be affected. In a practice brief on defining the legal health record, AHIMA
states,

At a minimum the EHR should include documentation of the clinician’s actions in
response to decision support. This documentation is evidence of the clinician’s
decision to follow or disregard decision support. The organization should define
the extent of exception documentation required (e.g.. what no documentation
means). (AHIMA 2011)

For HI and HIM professionals, knowledge about the legal system, the legal health
record, and access to metadata are needed when DSSs and CDSSs are developed and
utilized. Knowledge of laws, regulations, rules, and accreditation standards is essential to
protect the safety of the patient and the healthcare organization.

The State of the Art

Although there has been significant progress in the use of CDSS, several barriers to
adoption remain. A government report on CDSS design noted barriers to achieving
efficient CDSS usage that included issues with inconsistent terminology. missing codes
for data, low adoption of built-in order sets, poor user interface design, too many
nonspecific alerts. and lagging system updates, which necessitated workarounds. The
report also recommended establishing committees to validate data quality,
appropriateness of order sets. rules for alerts, and screen layout (HHS 2011). Data in the
CDSS must be complete and accurately coded or the alerts and reminders will not be
triggered. Related report emphasized planning information workflow and the five CDSS

<!-- PDF page 135 -->

ignts Ulat are Mgnt intommation., peopie, format, Channel. and Workhow (Wasylewicz
et al. 2018).

When designing and testing CDSS systems, informatics must address potential
healthcare IT safety issues that can result from poorly designed and implemented systems
(National Quality Forum [NQF] 2016). For example, too many alerts will result in a
clinician ignoring or disabling the alert systems (NQF 2016). CDSS content should be
updated on a schedule and as needed when new information, such as drug interactions.
becomes available. Quality measures must be developed and used to monitor the
appropriateness of built-in orders. In tum, built-in orders set usability and must be
examined with order sets updated or removed as necessary (NQF 2016). Guidance for
safe CDSS use can be derived from the ONC’s Safety Assurance Factors for EHR
Resilience (SAFER) guidance, which advocates downtime policies, standard coding of
data, clinician involvement, and regular reviews of system logic and rules (HHS 2018).

A remaining concern for HI professionals, clinicians, IT professionals, and others is the
intention of those using the DSS. For example. consider a hard stop alert intended to stop
a clinician from ordering two medications that will interact. Savvy clinicians might find
ways to override the alert, which may be warranted by their intimate knowledge of the
patient's current health situation. The art of medicine demands that the clinician have the
independence to think critically about treatment. However, protecting the integrity of the
legal health record by enforcing basic policies and procedures about tools such as alerts is
essential. Clearly documenting who has the rights and responsibility to change alert tools
further protects the facility. Conducting quality audits of alert overrides, for instance, can
provide information that affects patient safety.

In the future, the CDSSs may be affected by

© Social risks—Well-trained informatics personnel need. multidisciplinary leadership
requirements. CDSS policies and procedures evolving

e Technical risks—System interface interoperability, system upgrades. and
maintenance must be scheduled

e Coding changes—Coded data in the system need frequent updates, legacy data must
also be preserved for reporting. and allergies must be up to date across systems

e Patient identification—Challenging with data from multiple systems needing to be
reconciled in CDSS (Sutton et al. 2020).

DSSs, whether clinical or administrative, call for creative individuals to continue
development and manage the knowledge needed to keep current. This is time intensive
and costly. Large academic hospitals. government facilities such as the Veterans Affairs
Medical Centers, and large healthcare enterprises have traditionally taken the lead in
development, research, and evaluation of systems. The benefits of the collective work
provide smaller healthcare systems with the hope for accessing DSSs that will also
enhance their administrative and patient safety goals.

Chapter 6 Review Exercises

Answer the following questions.
1. Computer-assisted coding can function to support the coding process in the following
ways except:
a. Streamline the coding workflow
b. Create problem lists for physician review and validation
c. Support clinical documentation improvement programs

<!-- PDF page 136 -->

@. Al OF above

2. All decisions made in the delivery of healthcare require careful study and may take
time and require much study.
a. True
b. False
3. The use of electronic systems to support human decision making requires a change in
mindset for this process to be trusted.
a. True
b. False
4. “Rights” must be given through the electronic health record to allow the DSS/CDSS
to access the data needed for the data analysis performed by the system.
a. True
b. False
5. All decisions in healthcare immediately affect the patient’s safety or the quality of
care delivered.
a. True
b. False
6. Patient portals provide access to a patient's individual health information
a. True
b. False
7. One reason for disparity in access to patient information in CDSSs is the patient's
lack of technology to use to gain access.
a. True
b. False
8.A Computer Assisted Coding (CAC) total package does not contribute to the
meaningful use activities but does support quality coding.
a. True
b. False
9. A focus of Computer Assisted Coding (CAC) is to reduce compliance risk.
a. True
b. False
Discussion
10. Discuss the use of DSSs in healthcare settings.
11. Compare and contrast the potential and limitations of DSSs in research.
12. Identify data visualization processes to facilitate decision-making.
13. Acoding manager for a large hospital has been given an annual administrative report
generated by a CDSS describing coding productivity for the year. How should the
coding manager evaluate the report using department software and other tools?

<=3—__—_

45 CFR 170(a)(10). 2015. “Voluntary 2015 Edition Electronic Health Record (EHR)
Certification Criteria; Interoperability Updates and Regulatory Improvements.” http
s://www.law.comell.edu/cfr/text/45/part-170/subpart-C.

Agency for Health Research and Quality (AHRQ). 2016. “Health information
technology—Best practices transforming quality, safety and efficiency.” https://heal

<!-- PDF page 137 -->

thit_anrg. gov abrq-Tuncec-projects/ Clinical-Gecision-support-ccs.

AHIMA. 2011. Fundamentals of the legal health record and designated record set.
Journal of AHIMA 82(2). http://library.ahima.org/xpedio/groups/public/documents/a
hima/bok1_048604 hcsp?dDocName=bok1_048604 .

AHIMA. 2017 Pocket Glossary for Health Information Management and
Technology. 5th ed. Chicago: AHIMA Press.

Amland, R. C., and K. E. Hahn-Cover. 2019. Clinical decision support for early
recognition of sepsis. American Journal of Medical Quality Vol. 34(5) 494—

501. -https://doi.org/10.1177/1062860619873225..

Ash. J., D. Sittig, E. Poon, K. Guappone, E. Campbell, and R. Dyskstra. 2007. The
extent and importance of unintended consequences related to computerized provider
order entry. Journal of the American Medical Informatics Association 14(4):415—
423. doi:10.1197/jamia.M2373.

Bronnert, J., B. Cassidy, S. Eichenwald-Maki, H. Eminger, J. Flanagan. M. Morsch, K.
Peterson, K. Phibbs, P Resnick, R. Schichilone, and G. Smith. 2011. CAC 2010-11:
Industry Outlook and Resources Report. Chicago: AHIMA.

Campbell, R. J. 2013. The five nghts of clinical decision support: CDS tools helpful for
meeting meaningful use. Journal of AHIMA 84(10):42-47.

CBS News. 2015. “California colleges will now ask students to pick from 6 genders.”
https://ucrtoday.ucr.edu/30352.

CDC. 2022. “What Is Clinical Decision Support”. https://www.cde. gov/opioids/healthca
re-admins/ehr/clinical-decision-support.html.

Centers for Medicare and Medicaid Services (CMS). 2016. “End State Renal Disease
(ESRF) center.” https://www.cms. gov/Center/Special-Topic/End-Stage-Renal-Disease
-ESRD-Center html.

CQF. 2022. Clinical Quality Framework. https://ecqi.healthit. gov/toolcqf.

Department of Health and Human Services, Office of the National Coordinator. 2011.
“Decision support evaluation tools clinical decision support design.” https://www—he
althit. gow/sites/default/files/cds/3_5_5 decision support evaluation tools.pdf.

Department of Health and Human Services, Office of the National Coordinator. 2018.
“Safety Assurance Factors for EHR Resilience (SAFER) guides.” https://www-healthi
tgov/topic/safety/safer-guides.

eCQI. 2022. Electronic Clinical Quality Improvement (eCQI) Resource Center. https://e
cqihealthit. gow/.

Gill, J., Y. X. Chen, A. Grimes, and M. Klinkman. 2012. Using health record—based tools
to screen for bipolar disorder in primary care patients with depression. Journal of
American Board of Family Medicine 25:283—290. doi:10.3122/jabfm.2012.03.1102
17.

Gold, M., M. Hossian, and A. Manqum. 2015. Consumer engagement in health IT:
Distinguishing rhetoric from reality eGEMS 3(1):1190. doi: 10.13063%2F2327-921
4.1190.

Haider, A.. and P. Pronovost. 2011. Health information technology and the collection of
race, ethnicity, and language data to reduce disparities in quality of care. The Joint
Commission Journal on Quality and Patient Safety 37(10):435-436.

Healthcare IT News. 2021. “The growing benefits of computer-assisted coding
technology”. https:/www_healthcareitnews.com/news/anz/growing-benefits-computer

<!-- PDF page 138 -->

-assistéd-coding-technology.

HL7. 2022. “About HL7.” https://www-hl7.org/about’.

HL7. 2022. “FHIR implementation standards.” http://www.hl7.org/implement/standards/
fhir/summary html.

Hudak, S., and S. Sharkey. 2011. California Healthcare Foundation. Trendspotting:
How IT Triggers Better Care in Nursing Homes. https://www.chcf.org/wp-content/
uploads/2017/12/PDF-TrendspottingTriggersBetterCareNursingHomes.pdf .

Jones. S. S.,R. Koppel, M. S. Ridgely, T. E. Palen, S. Wu, and M. I. Harrison. 2011.
Guide to Reducing Unintended Consequences of Electronic Health Records.
Prepared by RAND Corporation under Contract No. HHSA290200600017 1,
Task Order #5. Rockville. MD: Agency for Healthcare Research and Quality. https://
healthit.ahrq. gov/sites/default/files/docs/publication/ guide-to-reducing-unintended-co
nsequences-of-electronic-health-records.pdf .

Kabene SM. Healthcare and the Effect of Technology: Developments, Challenges and
Advancements. 2010. Medical Information Science Reference (First edition).

Kuperman, G. J., R. Diamente, V. Khatu, T. Chan-Kraushar, P. Stetson, A. Boyer, and M.
Cooper. 2005. AMIA Annual Symposium Proceedings 415-419.

Kureshi, N., S$. S. Abidi, and C. Blouin. 2016. A predictive model for personalized
therapeutic interventions in non-small-cell lung cancer . IEEE Journal of
Biomedical Health Informatics 20(1):424—431. doi:10.1109/JBHI.2014.2377517.

Lau, F. 2004. Toward a conceptual knowledge management framework in health.
Perspectives in Health Information Management 1:8.

Lowry, M. 2020. Understanding the Well-Being of LGBTQI+ Populations. https://www.
nationalacademies.org/news/2020/07/understanding-the-well-being-of-lgbtqi-populati
ons.

Lowry, M. 2022. NIH Should Standardize Questions Used to Collect Sex, Gender, and
Sexual Orientation Data in Studies and Surveys. https://www.nationalacademies.org/n
ews/2022/03/nih-should-standardize-questions-used-to-collect-sex-gender-and-sexual
-orientation-data-in-studies-and-surveys-says-new-report .

Lim, S., S. M. Kang. K. M. Kim, J. H. Moon, S. H. Choi, H. Hwang, H. S. Jung, K. 8.
Park. J. O. Ryu, and H. C. Jang. 2016. Multifactorial intervention in diabetes care
using real-time monitoring and tailored feedback in type 2 diabetes. Acta Diabetol
53(2):189-198. doi:10.1007/s00592-015-0754-8.

Lopez, L., A. Green, A. Tan-McGrory, R. King, and J. Betancourt. 2011. Bridging the
digital divide in healthcare: The role of health information technology in addressing
racial and ethnic disparities. The Joint Commission Journal on Quality and Patient
Safety 37(10):437-445.

McGuire, R., and E. Moore. 2016. Using a configurable EMR and decision support tools
to promote process integration for routine HIV screening in the emergency
department. Journal of the American Medical Informatics Association 23(2):396—
401. doi:10.1093/jamia/ocv031.

Mendoza, M. C. B. 2010. HIM and the path to personalized medicine: Opportunities in
the post-genomic era. Journal of AHIMA 81(11):38-42.

Melnick, E. R.. E. Hess, G. Guo, M. Breslin, K. Lopez. A. Pavlo, F. Abujarad, F.
Powsner, and L. Post. 2017. Patient-centered decision support: Formative usability
evaluation of integrated clinical decision support with a patient decision aid for minor

<!-- PDF page 139 -->

head injury in the emergency Gepartment. Journal of Medical internet Nesearchn.
19(5):e174. doi: 10.2196/jmir.7846.

Mera, M., C. Gonzalez, and D. M. Lopez. 2014. Towards an Intelligent Decision
Support System for Public Health Surveillance—A Qualitative Analysis of
Information Needs. Amsterdam: IOS Press.

National Human Genome Research Institute (NHGRI). 2022. “Personalized Medicine.~
https://www. genome. gov/genetics-glossary/Personalized-Medicine.

National Library of Medicine (NLM). 2016. “Health literacy and cultural competence.”
https://www.nlm_nih. gow/hsrinfo/health_literacy.html.

National Quality Forum (NQF). 2016. “Identification and prioritization of HIT patient
safety measures.” http://www. qualityforum.org/Publications/2016/02/Identification_a
nd_Prioritization_of HIT Patient _Safety_Measures.aspx .

O'Dell, R. M. 2020. Clinical Quality Management. In Health Information
Management Concepts Principles, and Practices, 6th ed., edited by P. Oachs and
A. Watters. Chicago: AHIMA Press.

Office of the National Coordinator for Health Information Technology (ONC). 2019.

Standards & Interoperability (S&I) Framework. https://www-healthit. gov/topic/interoper
ability/standards-interoperability-si-framework.

Office of the National Coordinator for Health Information Technology (ONC). 2015.
“What is eHealth Exchange?” https://www_healthit. gov/faq/what-ehealth-exchange.

Office of the National Coordinator for Health Information Technology (ONC). 2018.
“Patient education and engagement.” https://www_healthit. gow topic/patient-educati
on-and-engagement.

OpenCDS. 2022. https://www.opencds.org/.

Orzano, J.A..C.R. McInemey, D. Scharf, A. F. Tallia, and B. F. Crabtree. 2008. A
knowledge management model: Implications for enhancing quality in healthcare.
Journal of the American Society for Information Science and Technology
59(3):489-505.

Osheroff, J. A, J. M. Teich, D. Levick, L. Saldana, F. T. Velasco, D. F. Sittig, K. M.
Rogers, and R.A. Jenders. 2012. Improving Outcomes with Clinical Decision
Support: An Implementer’s Guide, 2nd ed. Chicago: HIMSS.

Payne, T. H.. P. J. Hoey, P. Nichol, and C. Lovis. 2003. Preparation and use of
preconstructed orders, order sets, and order menus in a computerized provider order
entry system. Journal of the American Medical Informatics Association.
10(4):322-9. doi: 10.1197/jamia.M1090.

Peterson, H. 2014. “US Department of Veterans Affairs: The Blue Button is literally a

i * http://www.va. gov/health’/newsfeatures/2014/september/the-blue-button-is

y-a-life-saver.asp.

Plain Language Action and Information Network. 2011. “Federal Plain Language
guidelines.” https://www.plainlanguage.gov/.

Ramirez, M., S. Wu, H. Jin, K. Ell, S. Gross-Schulman, L. Myerchin Sklaroff, and J.
Guterman. 2016. Automated remote monitoring of depression: Acceptance among
low-income patients in diabetes disease management. JMIR Mental Health 3(1):e6.

Rapporteur, L. M. 2013. Health Literacy: Improving Health, Health Systems, and
Health Policy Around the World—Workshop Summary. Washington, DC: National
Academies Press.

<!-- PDF page 140 -->

sanceter, NN. 2ULU. Mieaith information iechnologies. in fealih information
Management Concepts Principles, and Practices, 6th ed., edited by P. Oachs and
A. Watters. Chicago: AHIMA Press.

Serchen, J., R. Doherty, O. Atig, D. Hilden, and the Health and Public Policy Committee
of the American College of Physicians. 2021. A comprehensive policy framework to
understand and address disparities and discrimination in health and health care:

A policy paper from the American College of Physicians. Annals of Internal
Medicine. 174(4):529-532. doi: 10.7326/M20-7219.

Sutton, R.T., D. Pincock, D. C. Baumgart, D. C. Sadowski, R. N. Fedorak, and
K_L. Kroeker. An overview of clinical decision support systems: benefits. risks. and
strategies for success. 2020. NPJ Digit Med. 3:17. doi: 10.1038/s41746-020-0221-y.

Tieu, L.. U. Sarkar, D. Schillinger, J. D. Ralston, N. Ratanawongsa, R. Pasick, and C.
Lyles 2015. Barriers and facilitators to online portal use among patients and
caregivers in a safety net health care system: A qualitative study. Journal of Medical
Internet Research 3(17). doi:10.2196/jmir.4847.

Veterans Health Administration. 2016. “Blue Button.” http://www.va.gov/bluebutton’.

Wasylewicz, A. T. M., and A. M. J. W. Scheepers-Hoeks. Clinical Decision Support
Systems. 2018 Dec 22. In: Kubben P. Dumontier M, Dekker A, editors. Fundamentals
of Clinical Data Science [Internet]. Cham (CH): Springer: 2019. Chapter 11.
Available from: https://www-.ncbi.nlm_nih.gov/books/NBK543516/ doi: 10.1007/978-
3-319-99713-1_11.

White, S. 2020. Healthcare Data Analytics. In Health Information Management
Concepts Principles, and Practices, 6th ed., edited by P. Oachs and A. Watters.
Chicago: AHIMA Press.

Woltmann, E., $. Wilkniss, A. Teachout, G. McHugo, and R. Drake. 2011. Trial of an
electronic decision support system to facilitate shared decision making in community
mental health. Psychiatric Services 62(1). http://ps.psychiatryonline.org/doi/abs/10.1
176/ps.62.1.pss6201_0054.

Zhang, Y., R. Trepp, W. Wang. J. Luna, D. Vawdrey, and V. Tiase. 2018. Developing and
maintaining clinical decision support using clinical knowledge and machine learning:
the case of order sets. Journal of the American Medical Informatics Association.
25(11):1547-1551.doi: 10.1093/jamia/ocy099.

:

ADDITIONAL RESOURCES

Agency for Healthcare Research and Quality (AHRQ). 2021. National Healthcare
Quality and Disparities Reports. https://www.ahrg.gov/research findings/nhqrdr/nhq
dr21/index.html.

Ahmadian. L., M. van Engen-Verheul, F. Bakhshi-Raiez, N. Peek, R. Comet, and N. F.
de Keizer. 2011. The role of standardized data and terminological systems in
computerized clinical decision support systems: Literature review and survey.
International Journal of Medical Informatics 80(2):81—93. doi:10.1016/5.ijmedinf.

Beeler, P. E., E. J. Orav, D. L. Seger, P. C. Dykes, and D. W. Bates. 2016. Provider
variation in responses to warnings: Do the same providers run stop signs repeatedly?

<!-- PDF page 141 -->

Journal of the American Medical informatics ASSOctation 25\€1 )-€F5—F78. Gori. 1
093/jamia/ocv117.

Berner, E. S. 2002. Ethical and legal issues in the use of clinical decision support
systems. Journal of Health Information Management 16:4.

Berner, E. 2009. Clinical Decision Support Systems: State of the Art. Publication No.
09-0069-EF. Rockville. MD: Agency for Healthcare Research and Quality.

Campbell, E., D. Sittig. K. Guappone, R. Dykstra, and J. Ash. 2007. Overdependence on
technology: An unintended consequence of computerized provider order entry. AMIA
Annual Symposium Proceedings 9:94-98.

Food and Drug Administration Safety and Innovation Act of 2012. Public Law 112-144.

Fossum, M., G. Alexander, M. Ehnfors, and A. Ehrenberg. 2011. Effects ofa
computerized decision support system on pressure ulcers and malnutrition in nursing
homes for the elderly. International Journal of Medical Informatics 80:607-617.
doi:10: 1016/j.ijmedinf.2011.06.009.

Han, Y. Y., J. A. Carcillo, S. T. Venkataraman, R. S. B. Clark, S$. Watson, T. C. Nguyen,
H. Bayir, and R.A. Orr. 2005. Unexpected increased mortality after implementation
of a commercially sold computerized physician order entry system. Pediatrics
116(6):1506-1512.

Kaplan, B. 2001. Evaluating informatics applications: Clinical decision support systems
literature review. International Journal of Medical Informatics 64(1):15-37.

Kawamoto, K., D. Lobach, H. Willard, and G. Ginsburg. 2009. A national clinical
decision support infrastructure to enable the widespread and consistent practice of
genomic and personalized medicine. BMC Medical Informatics and Decision
Making 9:17. doi:10:1186/1472-6947-9-17.

Kesselheim, A. S., K. Cresswell, S. Phansalkar. D. W. Bates, and A. Sheikh. 2011.
Analysis and commentary: Clinical decision support systems could be modified to
reduce “alert fatigue” while still minimizing the risk of litigation. Health Affairs
30:122310-122317.

Kohn, L. T., J. M. Corrigan, and M. S. Donaldson. 2001. Crossing the Quality Chasm:
A New Health System for the 21st Century. Washington, DC: Committee on
Quality of Health Care in America, Institute of Medicine.

Leamed Hand, J. The T.J. Hooper, 60 F.2d 737, 740 (2d Cir. 1932).
