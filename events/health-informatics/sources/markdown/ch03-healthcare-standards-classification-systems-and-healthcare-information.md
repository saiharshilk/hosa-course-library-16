# Chapter 3: Healthcare Standards, Classification Systems, and Healthcare Information Exchange

Source: https://archive.org/details/introduction-to-health-informatics-third-edition-ahima/page/n233/mode/2up

PDF pages: 37–72 (36). Text recovered by OCR (tesseract) because the PDF's own text layer is scrambled; expect recognition errors.

<!-- PDF page 37 -->

Chapter

Healthcare Standards, Classification Systems, and Healthcare
Information Exchange

By Dilhari DeAlmeida, PhD, RHIA, and Andi Saptono, PhD

Learning Objectives

e Identify and compare the major data sets, classification systems. clinical
terminologies, and other standards utilized for secondary data use

¢ Interpret health information exchange concepts
¢ Identify the benefits of being able to exchange information across health entities
¢ Explain the benefits of interoperability for population and public health

=<

Accountable Care Organization (ACO)

Aggregated HIE

Classification system

Cooperative HIO

Data segmentation

Federated HIE

Health information exchange (HIE)

Health information exchange organization (HIO)

Healthcare code sets

Healthcare Common Procedure Coding System (HCPCS)

International Classification of Diseases, 10th revision, Clinical Modification (ICD-
10-CM)

International Classification of Diseases, 10th revision, Procedure Coding System
(ICD-10-PCS)

Linearization

Logical Observation Identifiers Names and Codes (LOINC)

<!-- PDF page 38 -->

WIOLLGIILY

No consent model

Opt-in model

Opt-in with restrictions model
Opt-out model

Opt-out with exceptions model
Population health

Private HIO

Public health

Public HIO

RxNorm

SNOMED CT

Standards

Terminology

Vocabulary

Healthcare data is becoming more and more prevalent among consumers as we start
collecting, analyzing and disseminating it for different purposes. Public health reporting.
reimbursement, and quality improvement are purposes for collecting healthcare data.
However, there are many other areas that could use healthcare data for improving quality
practices or provided better patient care or improving patient experiences. Such examples
include provider certification or accreditation: disease management: determining best
ptactices or clinical guidelines: detecting financial fraud: monitoring patient compliance:
and identifying candidates for clinical trials or using electronic health record (EHR) data
for clinical trials. In fact, one of the phrases often heard is “collect once, use many” to
describe healthcare data that are collected for patient care purposes and then used to meet
a myriad of additional requirements. Organizations describe “big data” to convey the
message that the widespread implementation of health information technology (HIT) has
resulted in extraordinarily large and detailed databases being made available for
secondary data use.

Because healthcare is a very complex business, there are many concepts and ideas that
must be accessed, combined, manipulated. and shared. Healthcare information systems
use standards to describe these concepts and ideas in the form of vocabularies.
terminologies, and classification systems. A vocabulary is a dictionary of terms: that is.
words and phrases with their meanings. A terminology is a set of terms representing a
system of concepts, usually around a specific domain such as healthcare. Finally. a
classification system arranges or organizes like or related entities (Giannangelo 2015).
This section explores code sets, classification systems. clinical terminologies, and other
data set standards important to health informatics (HI) and the interoperability of health
information. The process of sharing important health information is also discussed from
the perspective of the exchange process itself. also known as health information
exchange. or more popularly known as HIE. and the perspective of the entity that
manages and ensures the success of the exchange, also known as the health information
exchange organization. or HIO.

Healthcare Code Sets

Healthcare code sets are defined as “any set of codes used for encoding data elements,
such as tables of terms, medical concepts, medical diagnostic codes, or medical procedure

<!-- PDF page 39 -->

coGes WirAan iz70). ifs very Oroae Gelinition ericompasses a wide alfay Of Cillerent
data types from demographics such as race, ethnicity, state, and country to very detailed
clinical data elements such as clinical findings. procedures, or laboratory results. It is
important for the array of code sets to be standardized so that data can be easily shared
between organizations.

To move forward the standardization effort, the Health Information Technology
Advisory Committee (HITAC) was established by the 21st Century Cures Act. This
committee focuses on setting forth standards for the formation and use of federal advisory
committees. HITAC recommends policies, standards, implementation specifications, and
certification criteria relating to the implementation of a health information technology
infrastructure to the National Coordinator for Health Information Technology (ONC n.d.).
Nationally and locally, it aims to advance the electronic access, exchange, and use of
health information for providers. HITAC unifies the roles of. and replaces, the Health
Information Technology Policy Committee and the Health Information Technology
Standards Committee that were in existence before the enactment of the 21st Century
Cures Act. The 21st Century Cures Act discusses the importance of patient's access to the
EHR data. In other words. if a patient request data, the Cures Act prohibits providers.
health information exchange networks or facilities from preventing the access of that
data. As you can imagine, this is quite complex process and there is still a lot of confusion
surrounding what are best practices and how best to handle individual patient requests.

Classification Systems

As part of the standardization in healthcare, adopting a well-defined, formal system that
controls the vocabulary of data would allow terms to be used consistently across
healthcare. This is the purpose of classification systems. which makes it easier for
healthcare entities and providers to share information with each other. Classification
systems have a wide range of uses in healthcare, including the collection and reporting of
public health data: the design and administration of healthcare reimbursement systems:
and the development and use of quality measures and other performance measures.

International Classification of Diseases

The standard classification system for epidemiology, population health, and clinical
systems in the US, and many other nations, is the International Classification of Diseases
(ICD) (WHO 2022). The ICD system is used by clinicians, researchers, insurance
companies, and other agencies to classify diseases and health conditions using data
extracted from health records, death certificates, and other treatment and vital documents
(WHO 2022). Once the diseases are classified, the data can be stored and transmitted
electronically for coding, billing, reimbursement. quality management. and research.
Additionally, the World Health Organization (WHO) receives ICD data from many
countries that they aggregate to compile mortality and morbidity statistics (WHO 2022).
Thus. ICD is used for health trend analysis globally.

Mandatory reporting of death statistics is another use of ICD data. In fact, the ICD
system was originally developed by the WHO for mortality reporting; that is, for
reporting the cause of death on death certificates (CDC 2016). The mortality data are
stored in the National Vital Statistics System and are used to present the characteristics of
those dying in the US, determine life expectancy, and compare mortality trends with other
countries. For example, the life expectancy for the US population in 2020 was 77.0 years,
a decrease of 1.8 years from 2019. The age-adjusted death rate increased by 16.8 percent
from 715.2 deaths per 100,000 standard population in 2019 to 835.4 in 2020. Having ICD

<!-- PDF page 40 -->

Gata Capturec on te patient recorGs Was one of the reasons as tO NOW We are adie [oO
capture the above statistics.

Additionally, with the collection of ICD coded data, healthcare professionals are able to
establish and identify important public health trends that are key in many different public
health administration efforts, such as creating and implementing new policies, resourse
allocations. and education and training of medical staff. Some examples to this effect
include the following findings from 2020:

e Nine of the top 10 leading causes of death remained the same as in 2019, with heart
disease and cancer remaining as the two leading causes and COVID-19 in third
place.

e The infant mortality rate decreased by 2.9 percent in 2020 with a new record low of
541.9 infant deaths per 100,000 live births.

e Almost 20,000 infants died in the United States in 2020. The five leading causes of
infant death for each year is identified from capturing these types of medical codes.

ICD-10
Currently, the 10" revision of ICD is used in the US while WHO has implemented the
11" revision along with approximately 35 countries adopting it. On October 1, 2015, the
United States began using the International Classification of Diseases, Tenth Revision,
Clinical Modification (ICD-10-CM) for reporting diagnoses, inpatient procedures and
services in all healthcare settings, and deaths. Similarly, the International Classification
of Diseases, Tenth Revision, Procedure Coding System (ICD-10-PCS) provides codes
for all procedures performed on inpatients. Using ICD-10-CM and ICD-10-PCS enables
greater comparability between the US and other countries and, within the US, between
patient mortality and morbidity codes.

ICD-10-CM includes a total of 21 chapters and a maximum of seven characters per
code (see figure 3.1); the inclusion of alphabetic characters as the initial character for all

codes and as a seventh character code extension when applicable: and the use of a
placeholder X when necessary. Within ICD-10-CM. factors influencing health status and
extemal causes are listed in the main classification; the sense organs and nervous system
disorders are separated: injuries are grouped by body part: the excludes notes have been
moved to the beginning of each chapter: and postoperative complications are in the
procedure-specific body system chapters.

<!-- PDF page 41 -->

ete XXX xX

Category

Etiology, anatomic
site

Extension

Figure 3.41. Format of ICD-10-CM
» Expand/collapse Extended Description

The move to ICD-10-CM was a huge transition in the US. When compared to earlier
versions. ICD-10 is more specific and granular. However, this increased specificity
requires more precise documentation to ensure that medical record coders can accurately
assign the correct codes. After the transition, clinical documentation specialists were
finding gaps in documentation that made it difficult to accurately assign ICD-10 codes
(Tompkins 2016). Problem areas where coders need greater documentation specific are
laterality (which side of the body), location, drug and substance abuse, and disease
manifestations type, acuity, and stage (Tompkins 2016). Physician education and
increased physician engagement are needed.

The Centers for Medicare and Medicaid Services (CMS) contracted with 3M Health
Information Systems to develop ICD-10-PCS, a procedural coding system for inpatient
procedure reporting in the United States. ICD-10-PCS has a seven-character
alphanumeric structure, with each character having many different possible values, as the
letters and numbers are mixed throughout the code. The first character can either be
alphabetic or numeric. The digits 0 through 9 and the letters A through H, J through N,
and P through Z are used. Letters O and I are omitted to avoid confusion with 0 and 1.
Figure 3.2 shows the meaning of each of the seven characters from section to body
system to root (or main) operation to body part to approach to device to qualifier.

To assist the transition from ICD-9 to ICD-10-CM, CMS collaborated with the CDC to
generate General Equivalency Mappings (GEMs) for translating ICD-9-CM codes into
ICD-10-CM/PCS codes (Bowman et al. 2016). The GEMs users include payers,
programmers. researchers. and informatics professionals. GEMs are useful for
retrospective data analysis and long-term studies involving data collected from both
classification systems (Bowman et al. 2016).

Depending on public health needs, WHO and affiliated countries routinely monitor for
the appropriateness of the implementation of the ICD codes in each country and are able
to add or modify codes depending on certain situations. The recent COVID-19 pandemic
was one such example where healthcare providers needed to add new codes to the
classification system. At the start of the global pandemic, there was a need for
documentation of the signs. symptoms, diagnosis, and procedures of the diseases. In the
US, from January 1 to March 31, 2020, code B97.29 (other coronavirus as the cause of
diseases classified elsewhere) was used. As of April 1, 2020, code U07.1 (2019 Novel

<!-- PDF page 42 -->

Voronavirus, VV Vils-12) 18 Used TO TeCcorG UAV il /- io insteac. ine Writ’ 1s Continually
monitoring and adding new codes as needed.

1 2 3 4 5 6 7
Section Root Approach Qualifier
Operation
Body Body Device
System Part

Figure 3.2. Meaning of characters for medical and surgical procedures
> Expand/collapse Extended Description

ICD-11

The present revision of the ICD, the 11th, was published on January 1, 2022, by the WHO
in Geneva. ICD-11 promises substantial improvements over historical rendering,
embracing a tripartite structure.

1. An ontological core in partnership with the Systemized Nomenclature of Medicine
(SNOMED)

2. A foundation layer of richly interlinked concepts with explicit preferred terms, fully
specified terms, synonyms, definitions, and detailed attributes.

3. Several linearization deriving from the Foundation Layer that will resemble the
traditional mutually exclusive and exhaustive coding structure of historical ICD
tabular versions. A linearization is “a subset of the ICD-11 foundation component,
that is

© fit for a particular purpose: reporting mortality, morbidity. or other uses
© jointly exhaustive of the ICD universe (foundation component)
© composed of entities that are mutually exclusive of each other

The most important linearization will be the standard derivative used for morbidity
coding in hospitals and clinical care. A proper and much smaller subset of this
linearization will be used for mortality coding. Distinct from these will be specific
linearization for primary care, low-resource delivery environments in developing
countries, and various specialty derivatives such as neurology, cancer, or psychiatry.
Finally, the historical pattern of nations creating their own national modifications, such as
the American ICD-10-CM (where the CM is the US Clinical Modification), can
correspondingly be accommodated by nations invoking their own derivatives from the
Foundation Layer of ICD-11, the advantage being that because all linearization derive
from the Foundation Layer, establishing linkages and mapping between and among
virtually all linearization—morbidity, mortality, specialty, primary care, or national
derivations—can be achieved by mapping through the Foundation Layer in a hub and
spoke model, rather than creating point-to-point mappings among the permutations.

An additional feature of ICD-11 will be its use of post-coordination to avoid the
excessive repetition evident in ICD-10-CM for many injury patterns. For example. each
injury has a separate code for initial encounter, subsequent encounter, and sequela. Post-
coordination means that the terms with modifiers are created as they are needed rather

<!-- PDF page 43 -->

Man faving Wie Geveiopers Of le cCiassilicaion Wy tO conmceive Of all possibie
permutations for inclusion. Parameters such as severity, stage, detailed anatomy, acuity,
or topography (for example, laterality, anterior, distal, and so on), can be rendered using
post-coordination rather than creating hundreds of precoordinated terms for each of the
combinations on such dimensions. Nevertheless, to maintain longitudinal continuity with
historical versions of ICDs, the ICD-11 mortality linearization will retain the approximate
level of pre-coordination evident in ICD-10.

The developers of ICD-11 recognize that post-coordination presents the possibility of
multiple ways to code the same concept. An example would be post-coordinating a
disease and severity when a precoordinated version of disease by severity might already
exist. To avoid violating the requirement that a statistical classification must have
mutually exclusive categories (to avoid counting the same things twice or separately in
different categories), ICD-11 introduces a body of “sanctioning rules” that are intended
be computationally executed, not manually practiced, because there will likely be many
thousands of such rules. An example of such a sanctioning rule might be mapping a post-
coordinated expression of renal failure and a severity code to its corresponding
precoordinated version.

An interesting speculation, as one proposal to eliminate an expansion of national
modifications, is to consider that some modes of pre-coordination would be required or
prohibited as a set of restrictions. For example, the US might require the post-
coordination of laterality where appropriate. Building on the notion that national
modifications of ICD may become simply various linearization derived from the
Foundation Layer of ICD-11, a country’s transition to ICD-11 can be facilitated by
rendering their current system. such as ICD-10-CM in the United States, as a linearization
of the ICD-11 Foundation Layer (this is technically straightforward), and simply evolving
that linearization to become incrementally closer to the standard ICD-11 Morbidity
Linearization over time. This provides a nondisruptive pathway for graceful adoption of
the new revision without the abrupt transformation witnessed around ICD-10-CM
adoption in the US today.

The present revision process of the ICD, the 12th, is under way at the WHO in Geneva.

Clinical Terminologies

It is implausible that a single terminology or classification can or should function as the
only reference set for all the complexities of clinical information. Laboratory or genomic
data are not well suited to representation in any version of the ICD, even the ever-
versatile ICD-11. Thus, many purpose-specific terminologies are widely used today. The
more common terminologies used are presented below.

Healthcare Common Procedure Coding System

The Healthcare Common Procedure Coding System (HCPCS) consists of two levels
or systems. Level I is the Current Procedural Terminology (CPT), a large, well-curated
catalog of clinical and surgical procedures maintained by the American Medical
Association (AMA) as a proprietary and copyrighted resource. Its primary purpose is to
enable the classification of resource categories for reimbursement, although it has levels
of detail and granularity that support its reuse for secondary analyses. such as quality
improvement or comparative effectiveness research. Although comprehensive, it is
lacking for coherent overall structure, hierarchy, or conceptual organization, rendering its
facile adoption for secondary use sometimes challenging.

<!-- PDF page 44 -->

Level ii of the rir» 15 maintained OY UVic. Uivio Creates ane aomiunisters te Level
Il HCPCS codes as alphanumeric identifiers for products, supplies, and services not
included in CPT. The codes, which consist of a leading alphabetic character followed by
four numbers, are used primarily for claims processing.

SNOMED CT

The Systemized Nomenclature of Medicine (SNOMED) developed by the College of
American Pathologists merged with the Clinical Terms (CT) vocabulary from the United
Kingdom to create SNOMED CT. SNOMED CT is a logically organized and massive
terminology, mostly ordered by a formal description logic, which permits it to benefit
from the classifying reasons developed by computer science and the fields of formal
ontology and logic. Each entry in SNOMED CT contains a concept identifier, a
description that helps define the concept and relationships or attributes for the entry. It has
highly detailed and granular characterization of diseases, findings, symptoms, anatomies,
manifestations. and many related axes. It is the largest, most complex, and comprehensive
terminology about clinical medicine (NLM 2016). Architecturally, it is intended for
representing hierarchies and relationships between concepts (Giannangelo 2015). It can
be used to record smoking status and to update smoking status changes (Giannangelo
2015). Figure 3.3 is an illustration of the multiple granularities available in SNOMED
CT.

SNOMED CT use in the US is growing because it is specified as an
acceptable standard for several Meaningful Use (MU) requirements for entering
structured data into EHRs. Examples include representing patient problem lists,
symptoms, and procedures. It is also recommended, in MU criteria, for encoding lab,
diagnostic, encounter, substance, family health, and medical device data (Giannangelo
2015). SNOMED CT is more easily understood if patient context data are entered into the
system along with the data used for generating the SNOMED CT codes (Nandigam and
Topaz 2016). However, this is time consuming for physicians. An altemative is to define
a commonly used subset of SNOMED CT codes for a given setting and have providers
select the subset codes that match the patient’s problems (Nandigam and Topaz 2016). In
fact, the National Library of Medicine (NLM) has mapping guidelines for SNOMED CT
and ICD-10-CM codes that can assist informatics specialists who are designing electronic
systems (NLM 2016).

<!-- PDF page 45 -->

A Procedure
ISA
Procedure on
lymph node
5
3 ISA a
P=] 2
> , Ei
e Biopsy of 3
3 lymph node =
& o
2 Fy
2 ISA ~
Surgical biopsy
of lymph node
ISA
Excisional biopsy
of lymph node

Figure 3.3. Multiple levels of granularity in SNOMED CT
> Expand/collapse Extended Description

Figure reprinted with permission of the International Health Terminology
Standards Development Organisation (www.ihtsdo.org).

LOINC

Logical Object Identifiers Names and Codes (LOINC) is a dictionary of laboratory
codes and clinical test descriptors. originated by the Regenstrief Institute and funded by
federal support grants as a public resource for the common good. It is publicly usable and
used worldwide without any fees or licenses. Laboratory codes are synthesized from a
six-part naming model: analyze/component (for example, sodium), property (for example,
concentration), timing (for example, a moment or integrated over a defined period).

<!-- PDF page 46 -->

Samipie type (ior example, 01000 serum), scale (lor exallipie, quantitative). anc optionally
method. LOINC has two sections, lab and clinical codes (Oachs 2020). Clinical codes
examples are vital signs, EKG. and cardiac echocardiogram (Oachs 2020). Variations on
this six-part model are also used for clinical measurements (for example, blood pressure)
and clinical scales or survey instruments (for example. the Glasgow Coma Scale).
Selected examples from the LOINC tables are found in figure 3.4.

Figure 3.4. Selected examples from LOINC tables

LOINC Long Common Name CLASS | Class Override
#

6019-4 | Almond IgE Ab [Units/volume] in Serum Allergy Allergy

6020-2 | Alternaria alternata IgE Ab [Units/volume] in Allergy Allergy
Serum

19000-9 | Vancomycin [Susceptibility] ABXBACT | Antibacterial

susceptibility

7059-9 | Vancomycin [Susceptibility] by Gradient strip (E- | ABXBACT | Antibacterial
test) susceptibility

38483-4 | Creatinine [Mass/volume] in Blood Chem Chem

2160-0 | Creatinine [Mass/volume] in Serum or Plasma Chem Chem

35591-7 | Creatinine renal clearance predicted by Chem Chem
Cockcroft-Gault formula

This material contains content from LOINC® (http://loinc.org). The LOINC table,
LOINC codes, and LOINC panels and forms file are copyright © 1995-2022,
Regenstrief Institute, Inc. and the Logical Observation Identifiers Names and
Codes (LOINC) Committee and available at no cost under the license at
http://loinc.org/terms-of-use.

LOINC was originally adopted for Health Level 7 (HL7) clinical messages because
most labs use proprietary test codes and an exchange standard for lab results was needed.
LOINC is now endorsed as the preferred coding for laboratory data, and drug label
section headers (Oachs 2020) as specified by the MU regulations for the US Department
of Health and Human Services (HHS: ONC 2013a). Use of LOINC facilitates data
exchange and interoperability between EHRs and lab systems. However, given the
structure and complexity of LOINC lab codes, converting a lab system’s proprietary
codes into LOINC codes is a substantial undertaking, because additional information will
need to be captured for the six-part model. After the model data are entered into the local
systems, the local lab result codes can be mapped to LOINC codes by using Regenstrief
LOINC Mapping Assistant, a desktop program (Giannangelo 2015).

RxNORM

Another standard for electronic data exchange is RxNorm, a standardized nomenclature
for clinical drugs created and curated by NLM (2016). RxNorm is the MU
recommendation for pharmaceutical names and codes in the United States. To be
certified. EHRs must satisfy the e-prescribing medications vocabulary standard, which
can be accomplished with RxNorm codes (NIST 2016). Additionally. it is used in
pharmacies and drug interaction software such as First Databank and MediSpan (NLM
2016). RxNorm is a relatively sophisticated database that enumerates “orderable drugs”

<!-- PDF page 47 -->

such aS Uflewadle AMOXICiIUIM iadiet, ~-29V mg. and MNKs Hlese tO Mle component
medicines (Amoxicillin), trade name variations, and active ingredients.

Data in RxNorm are standardized from names found in many other drug
nomenclatures, which facilitates interoperability. A typical listing for a drug contains the
ingredients, strength, actions, and dosage forms (NLM 2016). Linkages within the system
can present the drug’s generic and brand names. as well as the active ingredients (Oachs
2020). For example, RxNorm includes the Veteran's Health Administration National Drug
File Reference Terminology used for coding drug actions and usages. The US Food and
Drug Administration’s free Adverse Event Reporting System (FAERS) data for drug
names can be mapped to RxNorm codes (Banda et al. 2016).

HL7

The previous section emphasized terminology, vocabularies, and classifications, but
illustrated only a few. Additionally, there are information model and messaging standards
that provide syntax to complement the raw semantics of controlled terms, or put another
way, the context for the words. A detailed discussion of these standards is beyond the
scope of this chapter but includes simple structures such as HL7 Version 2 bar-delimited
ASCII strings as well as the more elegant Consolidated Clinical Data Architecture
specification more recently emergent from HL7 and destined for use of HIE in a
meaningful manner. This section describes other emerging data and information uses.

The HL7 Clinical Information Modeling Initiative (CIMI) is an international initiative
that is unifying the midlevel modeling of healthcare data structures for representing
clinical observations such as blood pressure measurements (Blobel et al. 2014). One goal
is to facilitate seamless data exchange of medical records and decision support tools by
providing a reference model for informatics developers to use that can be translated in
Unified Metalanguage (UML). a commonly used existing modeling language (Blobel
et al. 2014). HL7 CIMI has been used as one of the healthcare-specific perspectives to
represent data from outcome measurement (Blobel et al. 2022).

To facilitate the creation of clinical information modeling (a product of the HI7 CIMI)
and the subsequent system implementation, clinical information modeling tools (CIMTs)
can be used (Moreno-Conde et al. 2015). For example, domain experts and information
technologists collaborate to define clinical data models for EHRs, which are used to write
the software components that are tested and implemented. Moreno-Conde et al. explored
the level of consensus of the essential requirements for CIM tools by interviewing experts
and synthesizing existing literature. Essential requirements included supporting semantic
interoperability of EHRs. importing and exporting data in XML. supporting version
management, and collaborating when creating CIMs (Moreno-Conde et al. 2015).

In 2015, the HL7 organization developed the latest version of HL7, which sometime is
also considered to be the fourth version of HL7, known as the Fast Healthcare
Interoperability Resources (FHIR). FHIR use a set of resources that can be combined into
systems for mobile phones. cloud-based systems, and EHRs (HL7 2015). Based on
JSON, a data exchange format commonly used in mobile and web development, HL7
FHIR provides a framework to allow agile development of HIE. The standard implements
RESTful web services as the backbone technology to facilitate data transfer between
healthcare entities (HL7 2022).

As of 2022, FHIR has not replaced HL7 or X12 standards. However, CMS is currently
exploring the use of HL7 FHIR for price transparency efforts, including the process in
Advanced Explanation of Benefits. This effort might promote the use of FHIR HL7 to
enable payers to send explanation/educational materials to patients.

<!-- PDF page 48 -->

Check Your Understanding 3.1

Answer the following questions.
1. Which of the following is utilized in the US for reporting the cause of death on death
certificates?
a. ICD-10-CM
b. SNOMED CT
c. LOINC
d. RxNORM

2. Which of the following have a wide range of uses in healthcare, including the
development and use of quality and performance measures?
a. Code sets
b. Classification systems
c. Clinical terminologies
d. Data set standards
3. Which is not a benefit that ICD-10-CM/PCS codes provide?
a. Allowing more comparability
b. Providing additional detail
c. Assisting identification of factors influencing health
d. Require more specific documentation to assign the codes

4. Which of the following would be considered metadata?
a. ICD-10-CM codes
b. Source of the data
c. Trend analysis
d. Data of admission
5. A dictionary of terms is:
a. Vocabulary
b. Terminology
c. Classification system
d. Code set
6. Which sentence does not describe linearization?
a. Linearization allow fitting for a particular purpose, such as reporting mortality,
or morbidity
b. Linearization is jointly exhaustive with the ICD universe (foundation
component)
c. Linearization is composed of entities that are mutually exclusive of each other
d. Linearization is mutually exclusive with ICD-11 foundation component
Provide short answers to the questions below.
7. What is the difference between Classification Systems and Terminologies?

8. Why is the HL7 FHIR considered to be more agile to be used in development?

Health Information Exchange

Healthcare entities commonly exchange information about their patients to ensure
continuity of care. By exchanging health information, healthcare entities can minimize
effort related to gathering information about patient that has been previously conducted in
other healthcare entities while ensuring that the patient’s information is consistent across
care. Health Information Exchange (HIE) is defined as “exchange of health

<!-- PDF page 49 -->

iformation ciectronicaliy between providers ang Olfers With the same ievel or
interoperability, such as labs and pharmacies” (AHIMA 2017). While HIE can happen
directly between entities, in many situations, having an organization facilitates the
exchange can ensure that the information exchanged are fast, consistent, and
comprehensive with as minimal exchange as possible. For example. imagine HIE
between three healthcare entities. With an organization facilitating HIE. a healthcare
entity needs only to exchange the information with the organization instead of conducting
it multiple times with each other entities individually. In practice, the acronym HIE is
commonly used interchangeably for both the process of information exchange and the
organization facilitating the exchange as most information exchange process do need to
go through the organization that facilitates the exchange. Therefore, for the remainder of
this chapter, the acronym HIE will be used interchangeably as well to refer both the
information exchange process itself and the health information organization that
facilitates the exchange of the health information. However, when the discussion focuses
on the business model and structure of the organization, the term Health Information
Exchange Organization (HIO) will be used to help differentiate between the two.

Since its inclusion in the provisions of the Health Information Technology for
Economic and Clinical Health (HITECH) sections of the American Recovery and
Reinvestment Act (ARRA), HIE has become commonplace in the US (Vest and Kash
2016). The legislation is being implemented via the CMS EHR Incentive Program, which
pays providers for their meaningful use of EHR technology. The plan for meaningful use
includes the articulation of three stages so providers can adopt EHRs and increase the
functionality and interoperability of EHRs over time. Stage 1 of meaningful use requires
providers to have the ability to perform HIE (HHS 2010). Initially, Stage 2 of meaningful
use increased the requirements for HIE in multiple ways. Eligible providers needed to
participate in generating and transmitting prescriptions electronically: provide patients
with the online ability to view, download, and transmit their health information; submit
electronic data to immunization registries; and use secure electronic messaging to
communicate with patients on relevant health information (CMS 2012).

In 2015, Stage 2 and 3 requirements were streamlined to address providers’ comments
to remove redundant, duplicative, and topped out measures (CMS 2015b). In the revised
requirement, providers can select the measures for reporting that are a better fit for their
professional needs and, starting in 2015, the reporting period becomes any continuous 90
days period within the calendar year (CMS 2015b). The streamlining includes reduction
to requirements, such as a reduction from 18 objectives to 10 objectives for professionals,
and reduction from 20 objectives to 9 objectives for hospital (CMS 2015a). For stage 3 in
2017 and later, application program interfaces to allow increased data access and public
health reporting are required to allow interoperability (CMS 2015a). Additionally, health
information professionals will need to perform CMS measures reporting.

In 2018, the meaningful use programs were overhauled and renamed as the Promoting
Interoperability Programs, which measure healthcare entities based on performance and
results around interoperability as well as giving patients access to thew data (Federal
Registrar 2018). Stricter compliance approaches, such as using thresholds and check-the-
box measures, were removed from the program to allow more flexibility in implementing
the interoperability functions that fits with the need of care and services as well as the
capacity of the system. Proposal to advance the healthcare interoperability by removing
information blocking was also submitted in March 2019 and is implemented in the 21*
Century Cures Act.

The Office of the National Coordinator for Health Information Technology (ONC)
provided assistance for establishing HIEs with the State Health Information Exchange
Cooperative Agreement Program with the goal of enhancing “states” efforts to rapidly

<!-- PDF page 50 -->

ounce Capacity for exchanging Neaith mormation across Mle fedith Care system oot
within and across states” (ONC, DHHS 2012). In 2020. ONC moved their incentives
from establishing HIEs to support current HIE through sustainability program fundings,
such as the Strengthening the Technical Advancement and Readiness of Public Health
Agencies via Health Information Exchange (STAR HIE). which focuses on reinforcing
state and local HIE infrastructures to give public health agencies access to health data
with additional aim to support communities hit hard by COVID-19. However, as the grant
funding dwindles, HIEs struggle to be sustainable (HealthIT 2020). This section will
discuss HIE: the history, challenges, and clinical and financial benefits; provider and
consumer perceptions, and sustainability.

History of Health Information Exchange

HIE was conceived prior to the HITECH legislation. Networks titled Community Health
Management Information Systems (CHMISs) were first established in 1990 through
grants from the Hartford Foundation (Vest and Gamm 2010). CHMISs focused on the
development of a centralized repository of clinical, demographic, and eligibility data.
However, CHMISs experienced significant obstacles such as cost as CHMIS networks
preceded the advent of widespread, reasonably priced, standards-based high-speed
Internet access. As expensive hardware, software, and network connections were required
for CHMISs, the lack of data standardization was an obstacle, and both patients and
providers expressed privacy concerns (Vest and Gamm 2010).

In 1994, we saw the emergence of Community Health Information Networks (CHINs).
These commercial initiatives focused on financial savings, with little emphasis on the
public health benefits that might accrue. CHINs encountered problems when competitors
limited the data sharing functionality to prevent any perceived loss of competitive
advantage, the ability of vendors to charge fees, and differences in the fees charged
different participants raised questions regarding any financial benefits (Vest and Gamm
2010). The main lesson from CHINs was that the benefits could not be assigned to one
small group (in this instance, providers): instead, they must be spread and shared across
the healthcare industry.

The late 1990s and 2000s saw the rise of the Regional Health Information Organization
(RHIO) in the healthcare industry. RHIOs are the immediate precursor to the HIO. An
RHIO is “a neutral, third-party organization that facilitates information exchange between
providers within a geographical area” - organizations that are founded with no
commercial interest in the use of the healthcare data itself, which would focus in
facilitating information exchange between providers (Vest and Gamm 2010). The
obstacles to RHIO success were in identifying a sustainable business model that allows
them to maintain the technology infrastructure, assuring privacy and security of the data,
while overcoming the issue of competitor distrust. Since many RHIOs and HIOs were
often created through (and operate) from a grant, these same problems exist for HIOs
today when the funding dries up.

Now, however, the HITECH legislation and MU regulations mandate HIE functionality
and its use. Researchers have proposed the following considerations for the continued
development of US HIEs:

« Adopting an improved business model, perhaps with the increased use of quality
incentives

e Acknowledging the public health benefits of health information, which might include
improved registries for chronic conditions and much better method to develop

<!-- PDF page 51 -->

enective prevention anc operational Capaodiiities for cGetecting ane countering
biological threats.

¢ Monitoring HIE activities so both providers and consumers trust that health
information is private and secure

e Setting state borders as the standard geographic unit for HIEs, which now is
operationalized by ONC (Vest and Gamm 2010)

¢ Implementing strategies and features that address barriers to access and value-added
services to forward adoptions of user-initiated HIEs (Rahurkar et al. 2021)

From 2015 to 2017, the CMS Health Information Exchange Objective for EHR
incentive required that a summary of care record be sent by all eligible providers when a
patient is transferred to another provider or care setting (CMS 2015c). The care record
must use certified EHR technology (CEHRT) and must be transmitted for more than 10
percent of patient care transfers or referrals (CMS 2015c). Summary of care documents
must include the current problem, medication, and allergy list. Additional fields are name.
provider, procedure, lab, demographic, and care plan items (CMS 2015b). These
requirements are still valid even after the transformation of the MU program into
Promoting Interoperability Programs in 2018.

Structure and Adoption

HIEs can have different technical and organizational structures, which is why they are
separated from HIOs. Whereas HIEs refer more to the process of interoperability, and
usually focus on the technical aspect of the exchange, HIOs refer to the organization
facilitating the exchange and usually focus on the organizational structures and policies
surrounding the exchange. Given the history, not one superior structure has emerged. It is
reasonable to presume that HIO operations will become standardized in the future:
however, the current industry is still evolving in regard to finding the best HIOs structure
and policies.

Technical Structure
There are two main technological approaches to HIE. The first is an aggregated HIE.
The aggregated HIE combines all of the data into a centralized repository with a master
patient index (MPI) or record locator service. The different HIE participants query, or
send a request to. the repository to obtain demographic. clinical, or other information
(Hess 2011). The aggregated HIE might be preferred by persons or local governments
trying to maximize the public health benefits of HIEs: however, they present greater risks
to the privacy and security of data. All of the data, some of it very detailed and potentially
sensitive, must flow to the centralized repository for aggregation process to be conducted.
The second type of HIE model is a federated HIE. Federated HIEs are designed as
provider-to-provider networks using the internet for connectivity, with no central
repository of data (Hess 2011). A central entity maintains the MPI or record locator
service, which is used to determine where patients have been treated previously and
where their health information might exist. Providers send requests for data information
directly to other providers. This type of arrangement might require an additional step to
retrieve the data (as the data is not stored in a central location); however, given the
distributed maintenance of the data, it is viewed as having stronger privacy and security
protection.

<!-- PDF page 52 -->

VrIganiizatiOnal otructure
The technical structure of the HIE is separate from the organizational structure of the
HIO. HIOs tend to be one of three types: public, cooperative, or private.

Public HIOs are entirely supported by state government agencies or are semi-
independent, with governmental financial backing (Hess 2011). There is some
consideration of HIOs as a public good, such as the road system (Vest and Gamm 2010).
The case for the long-term governmental support of HIOs is, unfortunately, not an easy
one to make. The occurrence of natural disasters supports the public health benefit claims.
Examples include Hurricane Sandy in 2012 at New Jersey where many were relocated for
an extended period of time. Hurricane Sandy also significantly impacted New York City
with hurricane damage to many structures including healthcare facilities, evacuations of
patients and others, and loss of power and public transportation for an extended period of
time affecting millions of people. With many displaced population, public HIOs would
allow health and healthcare data to follow the individuals and still accessible and can be
used even when they are not currently located in their original area of service.

Cooperative HIOs arise when relationships are formed between what are otherwise
competing healthcare providers for the purpose of exchanging information (Hess 2011).
Sometimes these HIOs struggle with financial viability and sometimes they are quite
successful. Often the difference rests on the community or geographic region’s concerns.
For example, hospitals in Austin, Texas, came together to form the Integrated Care
Collaborative (ICC) in 1997. The original goal was to address mutual concerns related to
low-income and uninsured residents excessive use of emergency rooms (ERs) (ICare
2022). Because all the hospitals with ERs within the region could easily see potential
financial advantages. hospital administrations agreed to contribute funds to establish and
maintain the HIO.

The third HIO structure is the private HIO. This type involves a single, integrated
delivery system (IDS) that connects all of the different providers with a healthcare entity.
One example is the Veterans Health Administration (VHA). For years, VHA had
aggregated their patient data: however, as the World War II veterans aged and began
retiring or spending large parts of each year in different regions of the country, the need to
transmit or exchange the data became a high priority (Tsai and Rosenheck 2012. Donahue
2018). Over a decade or more VHA established the data and other standards that allowed
them to be a pioneer in health information exchange. They also undertook efforts to
include non-VHA data from non-VHA providers in their health information exchange
efforts (Tsai and Rosenheck 2012, Donahue 2018). This resulted in the ability to provide
longitudinal picture of veterans’ health record whenever and wherever a veteran receives
care. In 2018, VHA, DOD, and the US Coast Guard began the process of moving all
health-related data to the Genesis system, a new integrated EHR system based on
CERNER’s platform, further strengthening the integration and interoperability of health
data between the three agencies.

Patient’s Consent Option

Additionally, one very important aspect of structure and management for an HIO to be
adopted by patients and consumers is the consent option chosen as part of the HIO. Each
HIO must determine how patients and consumers will consent or not consent to have their
data and information transmitted by, or included in, HIE operations. A white paper
prepared for the Texas Health Services Authority describes five generally accepted
models for defining patient consent to participate in an HIO (Gray 2011). The main points
for each option are described in figure 3.5 below.

<!-- PDF page 53 -->

EIgure v.39. Mai) WNOMMNAUOT CACHANYge COMSEMt OPUOTIS

OPTION

PROS

CONS

No-consent model: does not require
any agreement on the part of the
patient

Unknown: Notice requirements
to patients; interface with an
HIE requiring consent

Easier to administer;
addresses provider
concerns about incomplete
information

Lack of patient control

Opt-out: a predetermined set of data
are automatically included, unless the
patient “opts-out" or denies access to
the information

Automatic inclusion of data
for more complete data for
providers, yet patients can
restrict use

Procedures for
documenting opt-out so
providers know about it
are unclear

Opt-out with exceptions: patient can
choose level of participation

p Selective exclusion of
personal health information
(PHI)

t Limited to certain providers
Limited to exchange for
certain purposes

Much more patient control

Very, very difficult to
implement

Opt-in: patients choose to include
their data in an HIE. Itis an all-in or
all-out choice.

Patient has complete, up-
front control; provides an
opportunity to educate
patients; may provide
better record matching

Obtaining and
communicating consent;
questions as to how
consent be revoked or
withdrawn

Opt-in with restrictions: patient agrees
up front, but can determine which

Patient control up front and
very detailed

Very, very difficult to
manage

data is shared, which providers can
access it, or the purposes for which it
can be accessed.

The first consent model, the no-consent model does not require any agreement on the
part of the patient to participate in an HIE. HIOs that have adopted this model operate in
states that explicitly allow this model via legislation, such as Delaware Health
Information Network Regulations on Use of Clinical Data for Approved Analytic
Purposes (Gray 2011). The major benefit of this option is that providers can be more
certain that any data and information they receive is complete. This ensures they are not
trying to make clinical decisions using incomplete data. However. this consent option
does not mean patients have no rights. The HIOs using this option usually allow patients
to deny access to their data and information even if it is technically included in the HIE.
This is the easiest consent option to administer as patients and consumers must take
action to deny access. Providers must include the fact that they participate in an HIE in
their Health Insurance Portability and Accountability Act (HIPAA) Notice of Privacy
Practices that patients receive at their first visit (Gray 2011). Failure to include the
statement may expose healthcare entities and providers to liability under the HIPAA
Privacy Rule.

Another option is the opt-out model, which allows for a predetermined set of data to
be automatically included in an HIE, but a patient may still deny access to information in
the exchange. This model allows consumers to prevent their data and information from
inclusion in the HIE. Inclusion or exclusion is all or nothing for this option; that is, either

<!-- PDF page 54 -->

au Of the patient s imtormation is inciuced OF if 1S ail EXCiuceG. issues [TO accress if Mis
model include the following:

¢ Who will collect the necessary information for patients to opt out?

¢ How will the opt-out information be communicated to the HIO and to other
providers?

e What processes can be implemented to handle cases where a patient changes their
mind? (Gray 2011)

The third opt-out with exceptions model makes the patient's information available in
the exchange, but “enables the patient to selectively exclude data from an HIE, limit
information to specific providers, or limit exchange of information to exchange for
specific purposes” (Gray 2011). Although this option is understandably attractive to
patients, it is not yet clear how to implement this model from a technical standpoint: that
is, it is very resource intensive. As well as raising questions about the completeness of the
data, since this option is basically the same with the regular opt-out model, this option
inherits all challenges from the opt-out model (Gray 2011).

The fourth opt-in model requires patients to specifically affirm their desire to have
their data made available for exchange within an HIO. This option provides up-front
control for patients because their data cannot be included unless they have agreed.
Disadvantages of the opt-in model are primarily the administrative complexity of
implementing such an approach. Issues the HIO must address include the following:

¢ Who will obtain the consent?

« Will one consent suffice for participation in the system as a whole or must each
provider obtain consent for his or her own patients?

© What process will be used to communicate the patient’s consent?

e What happens if a patient wants to withdraw consent? Can that patient’s data be
removed from the HIO or will the withdrawal of consent only be effective for data
developed after the withdrawal of consent was given? (Gray 2011)

Finally, the opt-in with restrictions model allows patients to restrict how much data
and what data are available. They may enable access for certain doctors or only for
certain data elements or specific usage (Gray 2011). For example, a pregnant patient can
configure so only ob-gyns can access their maternity data but only for the purpose of
providing warning if they have a concern on the pregnancy progress.

As of this writing there is no single mandated consent option for HIE implementation.
It is imperative that HIOs choose wisely in accordance with the need of information
exchange and the level of awareness of HIOs’ stakeholders toward the importance of HIE
as the ease of provider implementation, as well as consumer confidence in the HIO, may
be impacted by the option chosen.

Adoption
The adoption of HIEs is a part of the national initiatives to help healthcare adopt twenty-
first-century information technology. Specifically, the HITECH legislation provided
funding for the State Health Information Exchange Cooperative Agreement Program
(ONC, DHHS 2013). This section explores levels of adoption of HIEs, how HIEs are
used, as well as costs, benefits, and evaluation, concluding with the expected interaction
between the states and the federal HIE.

Research reveals increasing trend of HIE adoption in US. In 2021, HIE adoption has
grown towards 50 percent across all US hospitals (Apathy et al. 2021). This number has

<!-- PDF page 55 -->

grown irom aroune sv percent aGoption Curing the carer introcuction Of tile meaninerus
use program in 2014 (McCann 2014). Medicaid’s shift to managed and accountable care
payment systems is predicted to create a need for the type of coordinate care that is
facilitated by HIOs. Lack of standards, lack of interoperability, and poorly designed and
documented methods to connect with health information technologies in other healthcare
entities continue to be barriers (McCann 2014). Rural hospitals are lagging in adoption of
HIE due to cost constraints and staffing shortfalls (Kim et al. 2016). These and other
surveys of operational HIEs reveal a continued concern regarding sustainability and
financial viability, with questions about clinical benefits remaining.

Overall, HIEs at the federal and state levels focus on a public-private collaborative
structure. Although the National Health Information Network was established and
supported by the ONC, management of national HIE efforts was transferred to
Healtheway. Inc. on October 10, 2012. Healtheway, Inc. states it “is a community of
public and private exchange partners who share information based upon a shared set of
‘rules of the road’ and a trust agreement, called the Data Use and Reciprocal Support
Agreement (DURSA)” (Healtheway. Inc. 2012). State HIEs were invited to become
members of Healtheway, Inc.. which established and supported a portfolio of nationwide
health information network standards. services, and policies (Healtheway, Inc. 2012). In
2015, Healtheway was rebranded to become eHealth Exchange, which continues as the
largest healthcare information network in the US, currently active in all 50 states.

The fact that HIEs and interoperability have been mandated as a significant part of
meaningful use and are supported by funding does not provide one with any information
regarding usage of the HIE and resulting financial or clinical benefits. Usage refers to the
manner in which providers utilize HIE. It is important to understand how HIEs are used
within clinician workflow to continue to improve functionality and value. The most
common type of HIE use is based on encounters between providers and patients (Vest
et al. 2012). Studies have shown HIEs are often queried for information when patients are
seen in clinics and report a history of other clinical care such as a physician visit or
hospital stay (Frisse et al. 2012: Vest et al. 2012: Apathy et al. 2021). These studies
reported unanticipated impacts on workflow. For example, the Frisse research team found
clinicians reporting additional work when sorting through their clinical data, the data
from the HIE, and any paper forms (Frisse et al. 2012). Organizational factors rather than
the HIE technology may affect use. For example. if the emergency department is not fully
staffed, the personnel might not take the time to query the HIE. Study also found that
usage varied by user and workplace setting. Physicians and others under significant time
pressures used the system less than nurses, public health, and other workers (Vest and
Jasperson 2012). As with other new technologies, effective incorporation of HIE data and
the processes for health information exchange into the delivery of high-quality healthcare
will need to develop over time.

Evaluation of the use and utility of HIEs is imperative as the country continues to
implement them. One researcher who performed a meta-analysis summarized his findings
with the statement, “The extent of clinical HIE benefits to date is dependent upon the
context of the HIE~ (Joshi 2011). For example, a community such as Baltimore, MD
might reap significant benefits by tracking patient usage of ERs via HIE, leading the
physicians in the ER to actually see an increase in their work or, at the least, experience a
potential delay in the timing of care delivery. Likewise, the benefit of the surveillance of
epidemic or outbreaks is related to the size of the exchange system (Joshi 2011). The use
of HIEs become prominent during the COVID-19 pandemic in providing information on
vaccination and COVID testing availability, exchanging information on public health
immunization, and supporting agencies and healthcare entities via a public health
surveillance dashboard that can be generated in real time to detect local community

<!-- PDF page 56 -->

ouroreaks (/1IX0n 2VLi). Tiins Can be Used [oO Improve patient Care OF, adversely, Mey Can
have little impact on it. Implementation and context make a difference.

These evaluations on HIE use might help justify the implementation of HIE because
justifying HIE through analyzing the relationship between cost savings and utilization of
HIE is difficult. Many cost savings from HIE systems do not always come back to the
payers. One study did quantify an annual savings of $1.07 million in an emergency
department utilizing HIE (Frisse et al. 2012). This is particularly noteworthy because a
related study also points out that the perverse incentives in the US healthcare industry
payment models have providers paying for HIT implementation and health information
exchange efforts. while patients and payers reap the efficiency (financial) and quality
benefits (Pevnick et al. 2012). This situation shows that while the society benefits from
HIE, healthcare entities themselves do not see the financial benefit from HIE.
Development and evolution of HIEs is likely to continue for the foreseeable future. The
final structures, technical and organizational, along with ultimate clinical and financial
benefits, remain to be determined by the stakeholders of HIE.

Stakeholder Perceptions

The ultimate success or failure of HIOs is dependent on two important factors:
(1) providers or users accessing the HIO and using the data and information; and (2)
patients or consumers allowing their data and information to be transmitted across the
HIO. This section explores these factors.

Providers or Users

HIOs do not operate in a vacuum and must be supported by the healthcare organizations
in a geographic region for success. Aside from the national mandate, HIEs will be more
successful if the organizations believe they can bring value to themselves and their
constituents. The value might be in the form of financial benefits, such as reduced
duplicative laboratory testing. or by enhanced organizational reputation for technology
use that contributes to the quality of patient care. Conversely, the organization may have
concerns such as legal liability (for example, situation where the information shared leads
to a malpractice) or loss of competitive advantage as health data are considered to be
valuable (sharing of information diminish the perceived value of the information).

Within each organization participating in an HIO. users must access HIE for the
benefits to be achieved. As described previously, HIE can be implemented as a central
data repository of existing patient data or an index linked to historical patient data. Thus,
any provider wishing to access data would be burdened with a process to request the data
from HIE. It is important to understand how users, physicians. and nurses who use HIE in
their day-to-day work, feel about the burden of requesting data from HIE to ensure
adoption on top of their already busy activities.

Clinicians have reported perception of significant positive value from HIEs. In
particular, clinicians noted benefits in using information gained through accessing HIE.
including better decision making, improved treatment planning, enhanced medication
tracking, and an enriched physician/patient relationship (Hincapie et al. 2011). Given that
the process of HIE and HIOs are still evolving. many do not transmit or share complete
EHR data, due primarily to interoperability or inability to use the data by the receiver of
the information. A consistent clinician request from multiple sources was for a more
comprehensive information about patient (Gadd et al. 2011; Hincapie et al. 2011,
Chandrasekaran 2021). One study focused on analyzing usage to evaluate HIE utility. As
might be expected with most systems. usage ranged from minimal to intensive.
sometimes depending upon the setting and other times depending upon the type of user

<!-- PDF page 57 -->

(vest ane Jasperson <Vi-c). ime main take-away 1s Uldat fiins afte similiar tO Other Health
information technology. such as EHR and CPOE and will require human factors analysis
and studies of usability to maximize utility.

The perceptions of benefit by organizational and provider participants in HIOs are
important and will play a vital role in their adoption of HIE. The potential benefits in
terms of patient health management are expected to accrue to society or geographic
regions. More research to show evidence of benefits from information exchange are
needed to show the true extent of HIE use as most studies focus on implementation of
HIE and have not yet investigated the quality of HIE and its impacts.

Consumer Perceptions

Consumers and patients must agree to participate and have their data included in HIEs in
order for them to be successful. In some ways it seems odd that this might even be a
concern. After all, many consumers use social media, such as Facebook, to share intimate
personal information. Similarly, the use of mobile banking and online shopping, as well
as use other advanced technologies, put personal data out on the Internet. HHS ONC
guidance states that the consumer may request the method of provider communicates
using a variety of methods such unencrypted e-mail or texting. However, health data and
information are sensitive, especially if they are related to conditions, such as substance
abuse, addiction, or sexually transmitted diseases. That said, easing access to health
information or moving it across cities, regions, and countries could be of significant
benefit to patients.

To help determining what data should or should not be moved with the patient, a data
segmentation process can be used to tag patient information so that selected portions of
the record can be shared (CMS 2015d). Sensitive data like substance abuse treatments can
be held private while other data such as allergy is shared. Patients can receive alerts if
unauthorized providers try to access data tagged as having re-disclosure restrictions
(CMS 2015d). Patients may be more likely to seek treatment for AIDs, mental health. or
other socially sensitive health problems if they are confident that their data are protected
to keep their privacy. HITECH notes that the Health Information Technology Policy
Committee (HITPC) recommends data segmentation and suggests furthers studies to
assess this methodology (CMS 2015d). HL7 has international standards for segmentation
of sensitive health information (CMS 2015e).

As stated previously, the Stage 2 meaningful use standards have an increased emphasis
on engaging consumers in their healthcare, with criteria calling for providers to offer
patients the ability to view, download, and transmit their health information online by
using secure electronic messaging to communicate with patients on relevant health
information (CMS 2012). The most common implementation is to deploy a patient-facing
portal that allows patient to login to a secure website to access their information. These
requirements are consistent with findings that 51 percent of consumers trust their
physicians’ practice over a health plan, hospital, or the government to regulate the privacy
and security of their electronic health information (Dhopeshwarkar et al. 2012). In a
different study more than 75 percent indicated they might use PHR services to manage
their electronic information with more than 80 percent supporting the electronic sharing
of health information via an HIE (Patel et al. 2012). Between 78 and 80 percent of cancer
patients, who often require sustained continuing care, perceived patient information
access to their own records, as well as the sharing of information between providers, to be
important functionality for EHRs (Beckjord et al. 2011). The consistent, most important
concern for these various consumers was the privacy and security of their data and
information (Dhopeshwarkar et al. 2012: Beckjord et al. 2011; Dimitropoulos et al. 2011;

<!-- PDF page 58 -->

Pater et al. «Vic). ifese lincings GCemornstrate that Consumers Uncerstane the Oenelits anc
are willing to be involved if the tools are available.

Future Efforts

The ONC has focused on HIO efforts to increase system interoperability and add public
health measures. Many HIOs are not able to provide complete. accurate point-of-care data
due to practice such as information blocking or limited technical capacity of some EHR
to exchange health data. Consumer-mediated exchange. where consumers are empowered.
to manage their own personal health information, might seem easy to achieve in the
digital age, but in reality, hybrid records and lack of interoperability pose significant
challenges to consumers wishing to assume more control over their health data exchange.

There are several barriers to consumer engagement in HIOs that are being addressed
for future efforts. Historically, patients had been conditioned to see the physician as an
authority figure and might be intimidated about asking to control their own healthcare
data (ONC 2012). Many patients are not aware that physicians do not readily share
information among themselves for patient care. Conversely, physicians are concerned that
giving patients access to too much information could cause unnecessary concerns,
increase office phone calls, result in misunderstandings about chart entries, or even invite
litigation. Moreover, consumers who attempt to collect their data from the HIO and place
it in their PHR can face numerous technical challenges. such as having no customer-
facing tools to extract data directly from the exchange system and difficulty to
authenticate direct access to their own health data. Limitation in authentication is also the
reason why tethered PHRs connected to hospital portals only provide data from that
particular hospital's portal. Entering data into untethered PHRs may be a manual process,
as these systems typically do not accurately parse and import clinical data. Neither of
these PHRs will provide a seamless data exchange with other healthcare systems, such as
a physician's office EHR. It follows that consumers who are not tech savvy might feel
that the effort of managing their personal health information outweighs the perceived
benefits.

Another challenge for the future efforts lies in improving the consistency of data
coding that are being exchanged in HIE. ONC’s report indicated that 70 percent of all
medical decisions are affected by clinical lab results and thus consistent usage of coding
system can ensure appropriate information is used in decision making (ONC 2013b). The
report highlights three successful approaches to consistency of coding that are used by
these providers. The first approach is enforcing the use of the same coding system for
data exchange between the lab’s laboratory information system (LIS) and the provider's
electronic system. With this approach, lab results are electronically transmitted to the
providers’ system. For example, this approach is used for 98 percent of the Delaware
Health Information Network’s providers (ONC 2013b). The second approach is storing
lab results in a repository for later reporting. For example, during a typical 10-day period,
the Maryland Chesapeake Regional Information System for Our Patients receives lab
results from 32 to 46 acute care hospitals, which are then stored and harmonized for later
reporting (ONC 2016). The third approach comes from companies providing services to
HIEs for translating local lab codes to the universal standard LOINC codes and providing
outreach and training to providers. Future efforts may also see other service providers
conduct workshops and arrange outreach activities to introduce a standardized coding
system. This will, in theory, changes the practice to be closer to the first success story but
allowing new healthcare entity to easily join the exchange because of the standardized
coding system (instead of potentially proprietary coding system which is being used in
the first approach).

<!-- PDF page 59 -->

Witte the miler Act OF 2UU> proviced funding for mins if -Viv, tie ultimate goal
was to keep the HIOs sustainable financially while operating effectively (Khurshid et al.
2015). To justify adoption of HIE, healthcare entities usually need to be able to show that
they can recoup the funding and resources that they invested into the effort (in other
words, the effort generates either no loss or positive return of investment). Results on the
return on investment (ROD) of HIEs are mixed. Khurshid’s study reported that 66 percent
of the respondents indicated their HIEs had positive ROIs, and 33 percent did not report
positive ROIs (Khurshid et al. 2015). Unfortunately, only one-fourth of the respondents
indicated that they used metrics to calculate their HIEs’ investment return. The ROI
metrics used included savings in labor, reducing duplication of tests and procedures, and
improving communication, coordination, and health outcomes (Khurshid et al. 2015).
These findings shows that ROI calculation is not common across healthcare entities that
utilizes HIE. A related article from Adler-Milstein exploring the decline and the future of
HIE and HIOs’ efforts reported a total of 106 HIOs across the nation in 2016, down 11
percent from 119 in 2012 (Adler-Milstein et al. 2016). Among these HIOs, approximately
50 percent indicated they were sustainable, an increase from 24 percent reported in 2012.
and an additional 9 percent covered most of their costs (Adler-Milstein et al. 2016).
Unfortunately, this trend persists as these investigators’ updated findings from a study in
2021 identified a reduction of around 20 percent of operational HIOs (Adler-Milsten
2021). These financial concerns about sustainability raise the question of whether states
and individual communities can take on the burden of supporting the HIO’s multimillion
dollar operational costs. HIOs seeking funding would be advised to expand their business
model by offering paid services beyond data transmission, for example by providing big
data analytics and artificial intelligence/machine learning based decision support services
(Adler-Milstein et al. 2016; Adler-Milstein et al. 2021).

Check Your Understanding 3.2

Match the HIE consent terms with the appropriate descriptions.

a. No consent
b. Opt-in
c. Opt-in with exceptions
d. Opt-out
e. Opt-out with exceptions

1.___ Data are automatically included, though the patient can limit the data to specific

types.
2.___ Does not require any agreement on the part of the patient.

3.___ Data are automatically included unless the patient chooses not to participate at
all

4. Patient agrees up front but can limit the data included.

5.___ Patients choose to include their data in an HIO. It is an all-in or all-out choice.
Choose the correct answer.

6. Which of the following statement is true about meaningful use?
a. Stage 1 meaningful use focus on codification of patient information from a
digital format into a smart format
b. Stage 2 meaningful use focus on recording references from primary practices to
specialties
c. Stage 3 meaningful use characteristics include more focus on patient
engagement.

<!-- PDF page 60 -->

G. lage + Meaningrul Use LOCUS ON aCVaNnced algorithm Using arltilicial ilteiuigennce
to improve public health
e. Stage 5 meaningful use focus on ensuring privacy of personal health information
7. Which is not an issue commonly associated with HIE adoption?
a. Lack of consensus on standards
b. Poorly designed interfaces
c. Limited return-of-investment evidence
d. Information blocking practice
e. Built-in interoperability features in EHR
8. What is considered one benefit of HIE?
a. Providing new business model that provides better context of each patient for
advertisement purpose
b. Improving public health through development of registries for chronic conditions
and much better method to develop effective prevention and operational
capabilities for detecting and countering biological threats.
c. Protecting healthcare entities from liability
d. Limiting practice to only within a state border
e. Implementing strategies to increase retumn-of-investment via out-of-state service
fee
9. Who are not considered as stakeholder that can access HIE?
a. Doctors
b. Pharmacists
c. Nurses
d. Patients
e. Informal Caregivers

Interoperability

Interoperability is commonly known as the ability of different systems to connect and
communicate in a coordinated way. In health and healthcare. this ability allows data of
patient to flow between healthcare entities and follow the patient as they move
throughout the continuity of care across multiple healthcare entities. Interoperability
allows lab results, diagnoses, allergies, prescribed medications, and many vital health
information to be accessible by care providers without conducting more tests and
assessments. thus making healthcare more efficient and consistent. This concept is the
backbone behind HIE which enables the movement of health information between
providers that may benefit patients as they seek and receive care in a variety of settings.
Interoperability also allows health data to be moved to central locations, or in other
words, to be aggregated, for purposes beyond care, such as for public health monitoring
or development of evidence to support best practice in care. As we have discussed the use
of interoperability in our discussion of HIE in previous sections of this chapter, in this
section, we will discusses more about the use of interoperability concept for aggregation
of patient health data as well as information for public and population health.

Interoperability for Population Health

Before delving into interoperability for population health. let’s look at the definition of
population health itself. Population health can be defined as the level and distribution of
disease, functional status. and well-being of a defined group of people with specified

<!-- PDF page 61 -->

Characteristics (Priecman ane rarrish <VivV). ime specified Characteristics mugnt oO
treatment by a given physician organization or admission to a given hospital with a
defined time frame (Friedman and Parrish 2010). This differs from public health because
public health usually refers to all inhabitants of a given neighborhood, city, region, state,
or country. Population health is not usually charged with responsibility for vital statistics
but focuses instead on the overall well-being of a specified group of people.

Due to the aging population in US, population health initiatives are being pursued by
healthcare organizations to meet the goals of the Medicare Accountable Care
Organization regulations (HHS CMS 2011). Accountable Care Organization (ACO)
contracts issued under these regulations attempt to provide financial incentives for
reductions in unnecessary treatment, such as procedures and hospitalizations, while
ensuring improvement of outcomes related to quality of care (Gourevitch et al. 2012). In
a very simplified definition, ACO is groups healthcare providers who come together
voluntarily to give coordinated high-quality care to their Medicare patients. More in-
depth discussion on ACO is available in Chapter 16. Research shows that many diseases
result from a combination of individual behavioral factors, such as smoking and physical
activity; the environment. including pollution and access to healthy food: and social
factors such as housing and education (IOM 2001. Hardcastle et al. 2011, Bedson 2021).
Prevention strategies, such as smoking cessation and the promotion of physical activity,
within a given population can measurably improve its overall health, The ACO
regulations reward providers financially for helping their populations make healthy
choices while reducing the use of healthcare services (Gourevitch et al. 2012).

Healthcare providers’ value-based care initiatives, such as reducing the number of
emergency department visits and the number of readmissions, are goals of population
health management systems (Yeager 2016). Data from many sources, such as the
physicians’ quality reporting system, clinical EHRs, or insurance company databases, are
aggregated and analyzed to determine the best way to individualize preventive
interventions for reducing the number of hospital admissions and emergency department
visits (Yeager 2016). Benchmarks resulting from analyzing registries for diabetes or
Congestive Heart Failure (CHF) can provide guidance for population health goal setting
(Yeager 2016). Interfaces must be in place to facilitate data flow between disparate
systems. Patients should be surveyed to determine their healthy behaviors at home (for
example. diet, exercise, medication compliance). ROI calculations and monitoring care
outcomes against benchmarks are essential to demonstrating population health preventive
program success (Yeager 2016).

In 2017, the Merit-Based Incentive System (MIPS) for Medicare Part B was introduced
to be used by providers (HcPro 2016). MIPS consolidated three programs including the
Physician Quality Program Reporting System (PQRS) and the Value Based Modifier for
PQRS and Medicare into a single 0 to 100-point value-based performance scale with four
categories (HcPro 2016). MIPS replaced meaningful use for physicians with a merit-
based system focused on patient care using interrelated technologies. Medicare
reimbursement adjustments began under the MIPS system in 2019 (HcPro 2016). This
transformation was supported by the Promoting Interoperability Programs. announced in
2018 and started implementation in 2020 (CMS 2022).

Ambulatory care settings present a challenge in staffing and managing the
interdisciplinary care teams necessary to meet an ACO’s needs for providing
collaborative care and reporting on care outcomes (Haas 2016). In this setting, staffing
complexities arise because the documentation is encounter based, patients are seen for
care a few hours a week in a clinic, and healthcare providers direct the patient and the
patient’s family in the provisioning of care (Haas 2016). When providing ambulatory
care, the caregivers might need to become involved in helping patients secure

<!-- PDF page 62 -->

Tansportation to appomtments or get in for a visit sooner tO prevent a Hospital Visit.
Healthcare providers in ambulatory clinics might need to provide medication education
with scheduled follow-up phone calls to encourage compliance with medication
schedules. Poor health literacy, patient isolation, and physical limitations are also
challenges to providing effective care for the ambulatory population due to the patient's
perceiving their health conditions risk as low and would not impact their livelihood (Haas
2016).

To solve the challenges of ambulatory setting, community-based programs located
close to patients can assist in providing education and initial counseling efforts. For
example. community-based preventive interventions for cardiovascular disease and
cancer prevention focused on health education, counseling, and web navigation help were
determined to be a cost-effective method for promoting preventive healthcare in
vulnerable populations like the poor, elderly, children, and minorities (Kyounghae et al.
2016). Success was measured as lower blood pressure, glucose, and weight, increased
screening for cancers, and increased levels of exercise. Examples of specific interventions
were medication safety for the elderly, bilingual workshops on the importance of cancer
screening, and diabetes self-management weekly meetings (Kyounghae et al. 2016;
LaMonica et al. 2021).

Investigating these scenarios are important for health information management (HIM)
and health informatics (HI) profession because HIM and HI practitioners are likely to be
the one charged with ensuring that interoperability allows ACOs and value-based systems
to aggregate and use the healthcare data as needed. This might mean activities such as
establishing a centralized data warehouse or a virtual data locator service; ensuring that
all necessary data elements are standardized: protecting the privacy and security of the
aggregated patient data; assuring the quality of the data; and analyzing as well as
presenting the patient data to clinicians who provide care and make organizational
decisions. In short, aggregated patient information is vital to population health and the
success of the CMS ACOs.

Interoperability for Public Health

Public health exists at many different levels in healthcare. It is defined as the study of the
health of populations in large areas like states or countries (AHIMA 2017). As has been
discussed earlier in this chapter, internationally, WHO 1s responsible to coordinate the
development and introduce the ICD globally to track the causes of mortality and
morbidity across the world. This is not as straightforward as it might seem because each
year sees new strains of influenza emerge. for example, as well as other healthcare crises,
such as HIV and, more recently, COVID-19. Additionally, fast-paced travel, both local
and national, helps spread germs and infections across the globe in a very short time. For
example. Ebola hemorrhagic fever is a deadly disease, found primarily in Africa, that has
been spread to the US by people who were infected. Ebola is transmitted to humans from
wild animals. It then spreads among people through direct contact with the body fluids
(for example, blood or sweat) of the infected person (CDC 2015). In 2014. the first case
of Ebola in the US occurred in New York City when a medical aid worker who had
traveled to Guinea was diagnosed (CDC 2015). Healthcare providers are at risk of getting
Ebola especially when protective gloves and gowns are not wom, there is only a single
approved vaccine for a specific type of Ebola virus. and the recovery period can last
several years (CDC 2015). Another recent event is the spread of COVID-19, which was
first detected in Wuhan, China, in late 2019, and was confirmed in the US in January
2020 (CDC 2022a). From these scenarios, we saw the need to ensure that information

<!-- PDF page 63 -->

aoout fast-pacec Giseases Call Wave even faster tO erlsure every nation Nas tle awareness
and can set up the capacity to mitigate and protect their population.

Each country performs its own public health surveillance, which is usually required by
law. Individual countries, states, and other larger communities also have public health
systems, which might have separate requirements. Generally. the requirements include a
predefined list of notifiable diseases or treatments, such as immunizations, that healthcare
providers must report to healthcare authorities. A list of notifiable diseases, conditions,
treatments, or laboratory results required to be reported to the CDC are accessible on the
CDC website, specifically in the National Notifiable Diseases Surveillance System (CDC
2022b). Examples of the information in this database include diseases that require
immediate, extremely urgent notification, such as anthrax and smallpox. Then there are
those that require immediate (Ebola), urgent (diphtheria and measles), and standard
notification (botulism and hepatitis). For each condition, further guidance is provided by
CDC for the cases in these disease categories that require notification by indicating the
time frame of the condition with statements, such as confirmed and probable cause.
confirmed cause, all cases prior to classification, and so on. This reporting is essential to
maintaining the public health whether through outbreaks of diseases such as COVID-19.
HIN1 (avian) flu, or fungal meningitis contracted by patients across the country after
being treated with tainted medicine. Clear instructions of reporting mechanism would
allow information to be aggregated immediately and propagated as soon as indication of
fast-paced diseases are detected.

Historically, public health data reporting was done via entirely separate systems, such
as hospitals reporting data with one format using one system, while physicians reported
data using entirely separate methods (Shapiro et al. 2011). Eleven potential use cases
have been identified where HIE can be used to improve public health (Shapiro et al.
2011). Each type of use case 1s listed below, along with more explanation of the benefits
of HIE and HIOs.

1. Mandated reporting of laboratory diagnoses: The comerstone of public health
surveillance. this reporting is resource-intensive when performed manually.
Electronic reporting is difficult if local modifications require initial and ongoing
custom interfaces. An HIO could assist with transmission and standardizing message
formats.

2. Nonmandated reporting of laboratory data: Not all diseases that might have public
health significance are required to be reported, for example. influenza and
gastrointestinal illnesses. HIOs could be set up to cooperate with the appropriate
health authorities to support improved illness and prevention efficacy tracking.

3. Mandated reporting of physician-based diagnoses: As stated above, physician
reporting is separate from laboratory and hospital reporting. Further, compliance
ranges anywhere from 9 percent to 99 percent depending on the disease, provider
training, and provider perception of the benefits. Effective use of HIE could ease the
reporting burden on physicians while greatly increasing its reliability and validity.

4. Nonmandatory reporting of clinical data: HIO could assist with syndromic
surveillance monitoring of nonreportable. nondiagnostic data such as the chief
complaints from emergency departments or sales of over-the-counter medicines.
Combined with reportable data and analyzed using the latest software, public health
authorities could detect and address outbreaks earlier and more effectively.

5. Public health investigation: Public health authorities often become aware of cases
that require investigation. With the availability of HIE. these authorities could use
their legislated authority to perform these investigations.

<!-- PDF page 64 -->

0. Uimical Care in puolic feaith Cimics. if some juriscictions pudolic Nealin authorities
are required to provide healthcare. Having access to an HIE would enable these
providers to access patient data needed for clinical care purposes.

7. Population-level quality monitoring: A regional HIO that included all of the
providers of a region (not an ACO) could measure the quality of care delivered to
members of the community, as well as the relevant outcomes.

8. Mass-casualty events: If the HIE were designed to receive ongoing admission,
discharge, and transfer messages from registration systems, local disaster authorities
could be empowered to allow designated centers to query information via HIE in
response to requests from families and loved ones of persons who are missing.

9. Disaster medical response: The VHA was one of a handful of large healthcare
providers with internal HIE that was utilized to make their patients’ data available
soon after Hurricane Katrina destroyed the physical infrastructure of New Orleans.
Obviously, exchanging the data and having it exist in multiple locations results in
redundancies that can be very beneficial in an emergency.

10. Public health alerting at the patient level: The use of HIE could make it easier for the
public health authorities to track and ensure patients with designated conditions, such
as tuberculosis or antibiotic-resistant organism infections, are tracked and treated
appropriately when presenting for healthcare by new providers.

11. Public health alerting at the population level: HIOs could assist with provider alerts
related to outbreak trends or necessary preventive services. If patients were also
allowed access to a health portal powered by HIE, they could receive the same alerts
and information for their given areas. This might help control the outbreak, spread. or
prevention of selected diseases and conditions. (Shapiro et al. 2011)

The following researchers have documented the real benefits associated with HIOs.
One set of researchers determined that information exchange facilitated by HIE between
public health and clinical practice could improve decision-making and public health for
infants with pertussis (Fine et al. 2010). Researchers in Louisiana sought to address the
incidence of HIV/AIDS by using a bidirectional public HIE to facilitate the identification
of patients with HIV/AIDS who had been lost to follow-up. When the patients reported to
any ambulatory or inpatient facility, the clinicians were alerted to attempt to reengage the
patients in clinical care. It was successful for 82 percent of the patients that have been lost
to follow-up (Herwehe et al. 2012).

The studies just reviewed demonstrate that the theory of HIE use in public health can
become a reality. With regulations and careful controls to prevent abuses of patient-level
information, the use of HIE holds the promise of improved health and higher quality care
for all citizens.

A 50-year-old man with a history of substance abuse suffered a gunshot
wound resulting in paraplegia. He presented in the emergency department
(ED) at Hospital B in the evening with pain and fever after having been
previously seen at four hospitals, including Hospital A where he left against
medical advice. Medical records obtained from Hospital A by the ED staff at
Hospital B where he had gone for treatment indicated that he previously had
antibiotic treatment for sepsis.

Subsequently, the ED staff diagnosed the patient with sepsis resulting from

<!-- PDF page 65 -->

UMECUVILES UILOIS, HE Wao Stall Ull GIL IV, YIVEIT VAHCUIIYOI! aii PIVOrQaUNiit
and admitted to Hospital B. The next day he became unresponsive,
underwent a code blue, and was transferred to ICU in a coma. The diagnosis
was massive rupture of red blood cells due to a reaction to the antibiotics,
specifically vancomycin and piperacillin. The result was brain injury and an
unresponsive state necessitating discharge to a long-term care facility. The
ICU eventually received records from the other hospitals that documented a
previous cardiac arrest cause by an allergic reaction to the same antibiotics.
When the ED staff asked the patient about allergic reactions, he reported
that he had a blood transfusion reaction. However, this was transcribed as a
statement indicating the patient had no allergies. (Adapted from Reider
2015)
Consider now these questions:

What would better system interoperability between hospital A and B
change in this situation?
Can the ED staff improve the situation without interoperability? How?

Data need to follow an individual across continuity of care to ensure that the most
appropriate care can be given in the appropriate place and time. In health and healthcare,
HIEs are being used as a platform to allow health information to flow from one
healthcare entity to another, which would benefit patients in variety of care settings by
ensuring the most comprehensive and up-to-date data are available to assist healthcare
providers in making decisions related to the patient’s care. These very data can also be
aggregated to guide policies and coordination of care for both specific communities and
public. HIEs are available at many levels, from directly connecting healthcare entities
within the same operational regions up to the federal level. Therefore. it is important that
each healthcare entity adopts a standardized coding system to ensure that data exchanged
are easily understood, accurate, and usable in care.

Chapter 3 Review Exercises

Answer the following questions.

1. Which version of ICD was published on January 1*, 2022?
a. ICD version 9
b. ICD version 10
c. ICD version 11
d_ ICD version 12
e. None of the above
2. Which of the following is not a potential public health benefit of HIE?
a. Financial payment reform
b. Disaster medical response
c. Public health alerting
d. Nonmandated reporting of laboratory data

Match the population or public health use of data to the correct example.
a. The Accountable Care Organization monitors whether smokers are receiving
counseling.
b. The system ensures patients receive critical medications after a tornado.

<!-- PDF page 66 -->

c. Vontinmesc Cases OF fiiy must be reported to the iepartiment Of meaith.
d. The schools are being notified that there is an influenza outbreak in the state.
a.___ Mandatory laboratory result reporting
b.___ Population health monitoring
c.___ Disaster medical response
4.___ Public health alerts

Discussion.

7. Describe the history of health information exchange (HIE) in the United States.
8. List and define the different types of HIE/HIO structures.
9. Explain the advantages and disadvantages of the different types of HIE consent
models.
10. Analyze the issues and challenges encountered when securing provider and
consumer acceptance of HIE.
11. Describe the difference between population and public health.

=<=3—____

Adler-Milstein, J., A. Garg, W. Zhao, and V. Patel. 2021. A survey of health information
exchange organizations in advance of a nationwide connectivity framework. Health
Affairs 40(5):736—744. https://doi.org/10.1377/hithaff 2020.01497.

Adler-Milstein, J., S.C. Lin, and A. K. Jha. 2016. The number of health information
exchange efforts is declining. leaving the viability of broad clinical data exchange
uncertain. Health Affairs 35(7):1278-1285. doi:10.1377/hithaff 2015.1439.

American Health Information Management Association (AHIMA). 2017. Pocket
Glossary for Health Information Management and Technology. 5th ed. AHIMA
Press.

Amatayakul, M. 2016. Health IT and EHRs. Chicago: AHIMA Press.

American Recovery and Reinvestment Act of 2009. Public Law 111-115.

Apathy, N. C.. J. R. Vest, J. Adler-Milstein, J. Blackbum, B. E. Dixon, and C. A. Harle.
2021. Practice and market factors associated with provider volume of health
information exchange. Journal of the American Medical Informatics Association
28(7):1451-1460. https://doi.org/10.1093/jamia/ocab024.

Banda, J. M.. L. Evans, R. S. Vanguri, N. P. Tatonetti, P. B. Ryan, and N. H. Shah. 2016.
Data descriptor: A curated and standardized adverse drug event resource to accelerate
drug safety research. Science Data 3. doi:10.1186/s13326-016-0048-2.

Beckjord, E., R. Rechis, $. Nutt, L. Shulman, and B. Hesse. 2011. What do people
affected by cancer think about electronic health information exchange? Results from
the 2010 LIVESTRONG Electronic Health Information Exchange Survey and the
2008 Health Information National Trends Survey. Journal of Oncology Practice

7(4):237-241. doi:10.1200/JOP.2011.000324.

Blobel, B., W. Goossen, and M. Brochhausen. 2014. Clinical modeling—A critical
analysis. International Journal of Medical Informatics 83(1):57—69. doi: 10.1016/
j.ijmedinf.2013.09.003.

<!-- PDF page 67 -->

Dlovel. b.. &. Vemig. F. Kuotsalainen. and 1). Wl. Lopez. -Vez. iransformation of health
and social care systems—An interdisciplinary approach toward a foundational
architecture. Frontiers in Medicine 9:802487. doi:10.3389/fmed.2022.802487.

Bowman, S.. R. Butler. K. Giannangelo, N. Leon-Chisen, and R. Schichilone. 2016.
Putting the ICD-10-CM/PCS GEMs into practice (updated). Journal of AHIMA
87(1):48-53.

Centers for Disease Control and Prevention (CDC). 2015. “Ebola (Ebola virus).” https://
www.cde. gov/vhf/ebola’pdf/ebola-factsheet.pdf.

Centers for Disease Control and Prevention (CDC). 2022a. “COVID-19 timeline.” http
s://www.cdce. gov/museum ‘timeline/covid19 html.

Centers for Disease Control and Prevention (CDC). 2022b. “National Notifiable
Diseases Surveillance System.” https://www.cdc. gov/nndss/data-statistics/index html.

Centers for Medicare and Medicaid Services (CMS). 2012. Electronic Health Record
Incentive Program—Stage 2: Health Information Technology: Standards.
Implementation Specifications, and Certification Criteria for Electronic Health
Record Technology, 2014 ed.; Revisions to the Permanent Certification Program for
Health Information Technology; Final Rules. Code of Federal Regulations. http://ww
w.gpo.gov/fdsys/pkg/FR-2012-09-04/pdf/2012-21050.pdf.

Centers for Medicare and Medicaid Services (CMS). 2015a. “CMS fact sheet: EHR
incentive programs in 2015 and beyond.” https://www.cms.gov/Newsroom/MediaRel
easeDatabase/Fact-sheets/2015-Fact-sheets-items/2015 html.

Centers for Medicare and Medicaid Services (CMS). 2015b. “EHR incentive programs:
2015 to 2017 (modified Stage 2) overview.” https://www.cms.gov/Regulations-and-G
uidance/Legislation EHRIncentivePrograms/Downloads/2015_EHR2015_2017 pdf.

Centers for Medicare and Medicaid Services (CMS). 2015c. “EHR incentive programs
in 2015 through 2017: Health information exchange.” https://www.cms.gov/Regulatio
ns-and-Guidance/Legislation EHRIncentivePrograms/Downloads/2016 HealthInform
ationExchange.pdf.

Centers for Medicare and Medicaid Services (CMS). 2015d. “Data segmentation.” http
s.//www_ healthit. gow/providers-professionals/data-segmentation-overview.

Centers for Medicare and Medicaid Services (CMS). 2015e. “Enabling privacy: Data
segmentation.” https://www healthit. gov/providers-professionals/ds4p-initiative.

Centers for Medicare and Medicaid Services (CMS). 2022. “Promoting interoperability

vePrograms.

Dhopeshwarkar, R. V..L. M. Kern. H. C. O°Donnell, A. M. Edwards, and R. Kaushal.
2012. Health care consumers’ preferences around health information exchange.
Annals of Family Medicine 10(5):428-434.

Dimitropoulos, L., V. Patel, S. Scheffler, and S. Posnack. 2011. Public attitudes toward
health information exchange: Perceived benefits and concerns. American Journal of
Managed Care 17:SP 111-116.

Dixon, B. E., S. J. Grannis, C. McAndrews, A. A. Broyles, W. Mikels-Carrasco, A.
Wiensch, J. L. Williams, U. Tachinardi, and P. J. Embi. 2021. Leveraging data
visualization and a statewide health information exchange to support COVID-19
surveillance and response: Application of public health informatics, Journal of the

<!-- PDF page 68 -->

American Medical informatics Association 2£8\/ )-1505—15/5. Ditps.)/ GOLorg, 11>
3/jamia/ocab004.

Federal Register. 2018. “Medicare Program: Hospital inpatient prospective payment
systems for acute care hospitals and the long-term care hospital prospective payment
system and policy changes and Fiscal Year 2019 rates: Quality reporting requirements
for sspecific providers: Medicare and Medicaid Electronic Health Record (EHR)
incentive programs (promoting interoperability programs) requirements for eligible
hospitals, critical access hospitals, and eligible professionals; Medicare cost reporting
requirements: and physician certification and recertification of claims.” https://www.f
ederalregister. gow/citation’/83-FR-41635.

Federal Register. 2019. “Medicare and Medicaid Programs: Patient Protection and
Affordable Care Act: Interoperability and patient access for Medicare Advantage
organization and Medicaid managed care plans, state Medicaid agencies, CHIP
agencies and CHIP managed care entities, issuers of qualified health plans in
the federally-facilitated exchanges and health care providers.” https://www.federalregi
ster. gov/documents/2019/03/04/2019-02200/medicare-and-medicaid-programs-patien
t-protection-and-affordable-care-act-interoperability-and.

Fine, A. M., B. Y. Reis, L. E. Nigrovic, D. A. Goldmann, T. N. LaPorte, K. L. Olson, and
K. D. Mandl. 2010. Use of population health data to refine diagnostic decision-
making for pertussis. Journal of the American Medical Informatics Association
17(1):85—90. doi:10.1197/jamia.M3061.

Friedman, D. J., and R. G. Parrish. 2010. The population health record: Concepts,
definition, design, and implementation. Journal of the American Medical
Informatics Association 17(4):359-366. doi:10.1136/jamia.2009.001578.

Frisse, M. E., K. B. Johnson, H. Nian, C. L. Davison, C. S. Gadd, K. M. Unertl, PA.
Turn, and Q. Chen. 2012. The financial impact of health information exchange on
emergency department care. Journal of the American Medical Informatics
Association 19(3):328—333. doi:10.1136/amiajnl-2011-000394.

Gadd. C. S., ¥. X. Ho, C. M. Cala, D. Blakemore, Q. Chen, M. E. Frisse, and K. B.
Johnson. 2011. User perspectives on the usability of a regional health information
exchange. Journal of the American Medical Informatics Association 18(5):711—
716. doi:10.1136/amiajnl-2011-000281.

Giannangelo, K. 2015. Healthcare Code Sets, Clinical Terminologies, and
Classification Systems. 31d ed. Chicago: AHIMA.

Gourevitch, M. N., T. Cannell, J. I. Boufford, and C. Summers. 2012. The challenge of
attribution: Responsibility for population health in the context of accountable care.
American Journal of Public Health 102(Suppl. 3):S322-S324. doi:10.2105/AJPH.2
011.300642.

Gray, P. 2011. Consent Options for HIE in Texas. Houston: Texas Health Services
Authority. http://hietexas.org/resources/policy-guidance.

HL7.org. 2015. “FHIR overview.” https://www_hl7_org/fhir/overview html.

Haas, S. A. 2016. Developing staffing models to support population health management
and quality outcomes in ambulatory care settings. Nursing Economics 34(3):126—
133.

Hardcastle, L., K. Record, P. Jacobson, and L. Gostin. 2011. Improving the population’s
health: The Affordable Care Act and the importance of integration. Journal of Law,

<!-- PDF page 69 -->

Medicine and (ics 595 )-9 1/3 2/. GOL 11115) I 5- / LUA L011 UU0UL xX

HePro. 2016. Providers preparing for MIPS. Doctor’s Office 35(7):1-5.

Healtheway, Inc. 2012. http://healthewayinc.org/.

HealthIT. 2020. “HHS announces funding for health information exchanges to support
public health agencies—STAR HIE program funds five organizations to improve
interoperability of health data.” https://www.hhs. gov/about/news/2020/09/30/hhs-ann
ounces-funding-for-health-information-exchanges-to-support-public-health-agencies.
html.

Health Insurance Portability and Accountability Act of 1996. Public Law 104-191.

Herwehe. J., W. Wilbright. A. Abrams, S. Bergson, J. Foxhood, M. Kaiser, L. Smith, K.
Xiao, A. Zapata, and M. Magnus. 2012. Implementation of an innovative. integrated
electronic medical record (EMR) and public health information exchange for
HIV/AIDS. Journal of the American Medical Informatics Association 19(3):448—
452.

Hess, J. 2011. The brave, new world of HIEs. Healthcare Financial Management
65(2):44-48.

Hincapie, A. L., T. L. Warholak, A. C. Murcko, M. Slack, and D. C. Malone. 2011.
Physicians’ opinions of a health information exchange. Journal of the American
Medical Informatics Association 18(1):60—65. doi:10.1136/jamia.2010.006502.

ICare. 2016. Integrated care collaboration. http://icc-centex.org/.

International Health Terminology Standards Development Organization. 2013.
“SNOMED-CT user guide.” http://ihtsdo.org/fileadmin/user_upload/doc/.

Joshi, J. 2011. Clinical value-add for health information exchange (HIE). Internet
Journal of Medical Informatics 6(1):1.

Khurshid, A.. M. L. Diana, and R. Jain. 2015. Health information exchange readiness for
demonstrating return on investment and quality of care. Perspectives in Health
Information Management 12(Fall): 1-15.

Kim, J., R. L. Ohsfeldt, L. D. Gamm, T. A. Radcliff, and L. Jiane. 2016. Hospital
characteristics are associated with readiness. The Journal of Rural Health 9:1-9.
doi:10.1111/jrh.12193.

Kyounghae, K., J. S. Choi, C. Eunsuk, C. L. Nieman, J. Jin Hui, F. R. Lin, L. N. Gitlin,
and H. Hae-Ra. 2016. Effects ofcommunity-based health worker interventions to
improve chronic disease management and care among vulnerable populations: A
systematic review. American Journal of Public Health 106(4):e3—e28. doi:10.2105/
AJPH.2015.302987.

LaMonica, H M., T. A. Davenport, A. E. Roberts, and I. B. Hickie. 2021.
“Understanding technology preferences and requirements for health information
technologies designed to improve and maintain the mental health and well-being of
older adults: participatory design study.” JMIR aging 4, no. 1 (2021): e21461.

McCann, E. 2014. Landmark year ahead for HIE. Healthcare IT News. http://wwwheal
theareitnews.com/news/landmark-year-ahead-hie.

Moreno-Conde, A.. F. Jodar-Sanchez, and D. Kalra. 2015. Requirements for clinical
information modelling tools. International Journal of Medical Informatics
84(7):524-536. doi:10.1016/j.ijmedinf.2015.03.005.

Nandigam,. H. 2016. “Mapping Systematized Nomenclature of Medicine-Clinical Terms
(SNOMED CT) to Intemational Classification of Diseases, Tenth Revision, Clinical

<!-- PDF page 70 -->

Modification UU 1/-1U-Uivl): Lessons Learned trom “Applying the National Library or
Medicine’s Mappings.” Perspectives in Health Information Management (2016): 1

National Institute of Standards and Technology (NIST). 2016. “Standards and testing
FAQs.” http://healthcare nist. gov/use_testing/fag.html.

National Library of Medicine. National Institutes of Health (NLM). 2016. “SNOMED
CT to ICD-10-CM.” https://www.nlm_nih gov/research/umls/mapping_projects/sno
medct_to_icd10cm.html.

Oachs, P.. and A. Watters. 2020. Health Information Management: Concepts,
Principles, and Practice, 6th ed., edited by P. Oachs and A. Watters. Chicago:
AHIMA.

Office of the National Coordinator, DHHS (ONC). 2012. “Consumer engagement in
health information exchange.” https://www healthit. gov/sites/default’files/consumer,
mediated_exchange.pdf.

Office of the National Coordinator, DHHS (ONC). 2013a. “Vocabulary Task Force.” htt
p://wwwhealthit. gov/policy-researchers-implementers/vocabulary-task-force.

Office of the National Coordinator, DHHS (ONC). 2013b. “HealthIT_hhs.gov: State
Health Information Exchange Program.” https://www-healthit. gow/policy-researchers-
implementers/state-health-information-exchange.

Office of the National Coordinator, DHHS (ONC). 2016. “HealthIT-hhs.gov: HIE bright
spots—Lab Exchange.” https://www_healthit. gow/sites/default’files/lab_exchange_bri
ght_spots_synthesis_final_09302013 pdf.

Office of the National Coordinator for Health Information Technology (ONC). n.d.
Health Information Technology Advisory Committee. https://www-healthit. gow/hitac/
committees/health-information-technology-advisory-committee-hitac.

Patel, V.,R. Dhopeshwarkar, A. Edwards, Y. Barron, J. Sparenborg, and R. Kaushal.
2012. Consumer support for health information exchange and personal health records:
Aregional health information organization survey. Journal of Medical Systems
36(3):1043—-1052. doi:10.1007/s10916-010-9566-0.

Pevnick, J., M. Claver, A. Dobalian, S. Asch, H. Stutman, A. Tomines, and P. Fu. 2012.
Provider stakeholders’ perceived benefit from a nascent health information exchange:
A qualitative analysis. Journal of Medical Systems 36(2):601—-613. doi:10.1007/s109
16-010-9524-x.

Rahurkar, S.. J. R. Vest, J. T. Finnell, and B. E. Dixon. 2021. Trends in user-initiated
health information exchange in the inpatient, outpatient, and emergency settings,
Journal of the American Medical Informatics Association 28(3): 622-627. https://d
o1.org/10.1093/jamia/ocaa226.

Reider, J. 2015. “Agency for healthcare research and quality. The risks of absent
interoperability: Medication-induced hemolysis in a patient with a known allergy.” htt
ps://psnet.ahrg. gov/webmm/case/359/the-risks-of-absent-interoperability-medication-

induced-hemolysis-in-a-patient-with-a-known-allergy.

Shapiro. J., F. Mostashari, G. Hripcsak, N. Soulakis. and G. Kuperman. 2011. Using
health information exchange to improve public health. American Journal of Public
Health 101(4):616—623. doi:10.2105/AJPH.2008.158980.

Tompkins. D. K. 2016. ICD-10 opens documentation gaps. Journal of AHIMA
87(3):54-55.

<!-- PDF page 71 -->

iSai, J.. and \ Kosenheck. 2Uiz. Use of the internet ana an online personal health
record system by US veterans: Comparison of Veterans Affairs mental health service
users and other veterans nationally. Journal of the American Medical Informatics
Association 19(6):1089-1094. doi:10.1136/amiajn1-2012-000971.

US Department of Health and Human Services (HHS). 2010. Health information
technology: Initial set of standards, implementation specification and certification
criteria for electronic health record technology. Code of Federal Regulations. http://e
docket.access. gpo.gov/2010/pdf/2010-17210.pdf.

US Department of Health and Human Services, Centers for Medicare and Medicaid
Services, Medicare Program (HHS CMS). 2011. “Medicare shared savings program:
Accountable Care Organizations. final rule.” http://www gpo gov/fdsys/pkg/FR-2011-
11-02/pdf/2011-27461 pdf.

Vest, J.R., and L. D. Gamm. 2010. Health information exchange: Persistent challenges
and new strategies. Journal of the American Medical Informatics Association
17(3):288-294. doi:10.1136/jamia.2010.003673.

Vest, J., L. Gamm, R. Ohsfeldt, H. Zhao, and J. Jasperson. 2012. Factors associated with
health information exchange system usage in a safety-net ambulatory care clinic
setting. Journal of Medical Systems 36(4):2455—2461. doi:10.1007/s10916-011-971
2:3.

Vest. J., and J. Jasperson. 2012. How are health professionals using health information
exchange systems? Measuring usage for evaluation and system improvement.
Journal of Medical Systems 36(5):3195—3204. doi:10.1007/s10916-011-9810-2.

Vest, J.R., and B. A. Kash. 2016. Differing strategies to meet information-sharing needs:
publicly supported community health information exchanges versus health systems”
enterprise health information exchanges. Milbank Q. 941:77-108.

World Health Organization (WHO). 2013a. International Classification of Diseases. htt
p.//www.who int/classifications/icd/en/.

World Health Organization (WHO). 2013b. International Classification of Diseases,
11th revision. www.who int/classifications/icd11/.

World Health Organization (WHO). 2022. Classifications. http://www.who int/classificat
ions/icd/en/.

Yeager, D. 2016. The challenges of population health management. For the Record
28(2):22-25.

ADDITIONAL RESOURCES

American Health Information Management Association (AHIMA). 2016a. “Three keys
to simplifying interoperability in healthcare.” http://journal.ahima org/2016/04/15/t
hree-keys-to-simplifying-interoperability-in-healthcare-sponsored/.

American Health Information Management Association (AHIMA). 2016b. Survey: ICD-
10-CM/PCS has reduced coding productivity. Journal of AHIMA 87(1):9.

American Medical Association (AMA). 2013. “Current procedural terminology.” https://
www.ama-assn.org/about-us/current-procedural-terminology-cpt-editorial-panel.

Averill, R. F., R. L. Mullin, B. A. Steinbeck, N. L. Goldfield, M. T. Grant, and R. R.
Butler. 2016. Development of the ICD-10 Procedure Coding System (ICD-10-

<!-- PDF page 72 -->

Pts).

Bielby, J. A. 2016. Continuing on the intriguing ICD-10 journey. Journal of AHIMA
87(5):50-52.

Bowman, S. 2008. Why ICD-10 is worth the trouble. Journal of AHIMA 79(3):24-29.

Centers for Disease Control and Prevention (CDC). 2013a. “ICD—ICD-9-CM—
Coordination and Maintenance Committee.” http://www.cdc.gov/nchs/icd/icd9cm
maintenance. htm.

Centers for Disease Control and Prevention (CDC). 2013b. International Classification
of Diseases, 10th rev, Clinical Modification (ICD-10-CM).
http://www.cde.gov/nchs/icd/icd10cm_htm.

Centers for Disease Control and Prevention (CDC). 2016. “Mortality data.” http://ww
w.cde. gow/nchs/nvss/deaths htm.

Centers for Medical and Medicaid Services (CMS). 2016. “ICD-10-PCS.” https://www.
cms. gov/Medicare/Coding/ICD10/downloads/pes_final_report2012.pdf.

Council of State and Territorial Epidemiologists. 2012. “List of nationally notifiable
conditions.” www.cste.org/resource/resmgr/PDFs/CSTENotifiableConditionListA.pd
f.

Department of Health and Human Services (HHS). 2012. Administrative simplification:
Adoption of a standard for a unique health plan identifier; Addition to the national
provider identifier requirements; and a change to the compliance date for the
International Classification of Diseases, 10th ed. Final rule. Federal Register. https://
www federalregister. gov/documents/2012/09/05/2012-21238/administrative-simplific
ation-adoption-of-a-standard-for-a-unique-health-plan-identifier-addition-to.

Frisse, M. E. 2010. Health information exchange in Memphis: Impact on the physician-
patient relationship. Journal of Law, Medicine and Ethics 38(1):50—S7. doi:10.111
1/5.1748-720X.2010.00465.x.

Logical Observation Identifiers Names and Codes (LOINC®). 2016. http://loinc.org/.

Mayo Clinic Informatics: CIMI. 2013. http://informatics. mayo.edu/CIMI/index.php/Mai
n_Page.

National Library of Medicine, National Institutes of Health (NLM). 2016. “RxNorm.” ht
tps://www.nlm nih gov/research/umls/rxnorm/.

Ramanathan, T., C. Schmidt, A. Menon, D. Pepin, and M. Penn. 2015. “Issue Brief:
Federal public health laws supporting data use and sharing.” https:/www.cdc.gov/phl
p/docs/datasharing-laws pdf.
